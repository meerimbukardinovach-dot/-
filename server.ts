import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import dotenv from 'dotenv';
import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import { DEFAULT_SITE_CONTENT } from './src/defaultContent.ts';
import type {
  BookingRequest,
  ContactInquiry,
  CustomerReview,
  Language,
  SiteContent,
} from './src/types.ts';

dotenv.config();

interface PersistedStore {
  content: SiteContent;
  bookings: BookingRequest[];
  inquiries: ContactInquiry[];
  ownerCredentialHash?: string;
}

const PORT = Number(process.env.PORT) || 3000;
// Vercel's filesystem is read-only except /tmp (which is per-instance and not persistent).
const DATA_DIR = process.env.VERCEL
  ? path.resolve('/tmp', 'data')
  : path.resolve(process.cwd(), 'data');
const STORE_FILE = path.resolve(DATA_DIR, 'site-store.json');
const SESSION_SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');
const TOKEN_TTL_MS = 12 * 60 * 60 * 1000;

function ensureStore(): PersistedStore {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(STORE_FILE)) {
    const initial: PersistedStore = {
      content: DEFAULT_SITE_CONTENT,
      bookings: [],
      inquiries: [],
    };
    fs.writeFileSync(STORE_FILE, JSON.stringify(initial, null, 2), 'utf8');
    return initial;
  }
  try {
    const raw = fs.readFileSync(STORE_FILE, 'utf8');
    const parsed = JSON.parse(raw) as Partial<PersistedStore>;
    return {
      content: parsed.content ?? DEFAULT_SITE_CONTENT,
      bookings: Array.isArray(parsed.bookings) ? parsed.bookings : [],
      inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
      ownerCredentialHash:
        typeof parsed.ownerCredentialHash === 'string' ? parsed.ownerCredentialHash : undefined,
    };
  } catch {
    return {
      content: DEFAULT_SITE_CONTENT,
      bookings: [],
      inquiries: [],
    };
  }
}

let store: PersistedStore = ensureStore();

function saveStore(nextStore: PersistedStore): void {
  store = nextStore;
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const tmpFile = path.resolve(DATA_DIR, `site-store.${process.pid}.tmp`);
  fs.writeFileSync(tmpFile, JSON.stringify(store, null, 2), 'utf8');
  fs.renameSync(tmpFile, STORE_FILE);
}

function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyScryptHash(password: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  if (!salt || !keyHex) return false;
  const expected = Buffer.from(keyHex, 'hex');
  const actual = crypto.scryptSync(password, salt, 64);
  if (expected.length !== actual.length) return false;
  return crypto.timingSafeEqual(expected, actual);
}

function verifyEnvPasscode(candidate: string, expectedPasscode: string): boolean {
  const a = crypto.createHash('sha256').update(candidate).digest();
  const b = crypto.createHash('sha256').update(expectedPasscode).digest();
  return crypto.timingSafeEqual(a, b);
}

function signToken(): string {
  const payload = Buffer.from(
    JSON.stringify({
      role: 'owner',
      exp: Date.now() + TOKEN_TTL_MS,
      nonce: crypto.randomBytes(8).toString('hex'),
    }),
    'utf8',
  ).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifyToken(token: string): boolean {
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  if (!payload || !sig) return false;
  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');
  const sigBuf = Buffer.from(sig, 'utf8');
  const expBuf = Buffer.from(expectedSig, 'utf8');
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return false;
  }
  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      role?: string;
      exp?: number;
    };
    return decoded.role === 'owner' && typeof decoded.exp === 'number' && decoded.exp > Date.now();
  } catch {
    return false;
  }
}

function requireOwnerAuth(req: Request, res: Response, next: NextFunction): void {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Owner authentication required.' });
    return;
  }
  const token = auth.slice(7).trim();
  if (!verifyToken(token)) {
    res.status(401).json({ error: 'Session expired or invalid. Please sign in again.' });
    return;
  }
  next();
}

function isValidSafeUrl(value: string): boolean {
  if (!value) return true;
  const trimmed = value.trim();
  if (trimmed.startsWith('/src/assets/')) return true;
  if (/^data:image\/(jpeg|jpg|png|webp);base64,[A-Za-z0-9+/=]+$/i.test(trimmed)) {
    return trimmed.length <= 2_500_000;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function sanitizeText(input: unknown, maxLen = 2000): string {
  if (typeof input !== 'string') return '';
  return input.trim().slice(0, maxLen);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

const STRIPE_DEPOSIT_USD = Number(process.env.STRIPE_DEPOSIT_USD) || 50;

function getStripeKey(): string | null {
  const key = process.env.STRIPE_SECRET_KEY?.trim();
  return key ? key : null;
}

async function stripeRequest(
  method: 'GET' | 'POST',
  endpoint: string,
  params?: Record<string, string>,
): Promise<Record<string, unknown>> {
  const key = getStripeKey();
  if (!key) throw new Error('Stripe is not configured.');
  const body = params ? new URLSearchParams(params).toString() : undefined;
  const response = await fetch(`https://api.stripe.com/v1/${endpoint}`, {
    method,
    headers: {
      Authorization: `Bearer ${key}`,
      ...(body ? { 'Content-Type': 'application/x-www-form-urlencoded' } : {}),
    },
    body,
  });
  const data = (await response.json()) as Record<string, unknown>;
  if (!response.ok) {
    const err = data.error as { message?: string } | undefined;
    throw new Error(err?.message || `Stripe request failed (${response.status}).`);
  }
  return data;
}

interface DepositCheckoutOptions {
  referenceId: string;
  lang: Language;
  productName: string;
  description: string;
  email?: string;
  /** Extra details stored on the Stripe session, used in the notification email. */
  details?: Record<string, string>;
}

async function createDepositCheckout(opts: DepositCheckoutOptions, baseUrl: string): Promise<string> {
  const langPrefix = `/${opts.lang}`;
  const params: Record<string, string> = {
    mode: 'payment',
    client_reference_id: opts.referenceId,
    'metadata[bookingId]': opts.referenceId,
    'payment_intent_data[metadata][bookingId]': opts.referenceId,
    'phone_number_collection[enabled]': 'true',
    'line_items[0][quantity]': '1',
    'line_items[0][price_data][currency]': 'usd',
    'line_items[0][price_data][unit_amount]': String(Math.round(STRIPE_DEPOSIT_USD * 100)),
    'line_items[0][price_data][product_data][name]': opts.productName.slice(0, 250),
    'line_items[0][price_data][product_data][description]': opts.description.slice(0, 500),
    success_url: `${baseUrl}${langPrefix}/book?payment=success&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${baseUrl}${langPrefix}/book?payment=cancelled&booking=${encodeURIComponent(opts.referenceId)}`,
  };
  if (opts.email) params.customer_email = opts.email;
  params['metadata[tour]'] = opts.productName.replace(/^Booking deposit: /, '').slice(0, 450);
  params['metadata[lang]'] = opts.lang;
  for (const [key, value] of Object.entries(opts.details ?? {})) {
    if (value) params[`metadata[${key}]`] = value.slice(0, 450);
  }
  const session = await stripeRequest('POST', 'checkout/sessions', params);
  if (typeof session.url !== 'string') throw new Error('Stripe did not return a checkout URL.');
  return session.url;
}

function bookingCheckoutOptions(booking: BookingRequest): DepositCheckoutOptions {
  return {
    referenceId: booking.id,
    lang: booking.websiteLanguage,
    email: booking.email,
    productName: `Booking deposit: ${booking.destination}`,
    description: `Booking ${booking.id}, ${booking.guestsCount} guest(s), ${booking.arrivalDate} to ${booking.departureDate}`,
    details: {
      fullName: booking.fullName,
      country: booking.country,
      whatsapp: booking.whatsappNumber,
      dates: `${booking.arrivalDate} – ${booking.departureDate}`,
      guests: String(booking.guestsCount),
      pickup: booking.pickupLocation,
      preferredLanguage: booking.preferredLanguage,
      message: booking.message,
    },
  };
}

const RESEND_FROM = process.env.RESEND_FROM?.trim() || 'DISCOVER ISSYK-KUL <onboarding@resend.dev>';

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string,
  );
}

async function sendResendEmail(to: string[], subject: string, html: string, replyTo?: string): Promise<void> {
  const key = process.env.RESEND_API_KEY?.trim();
  if (!key) throw new Error('RESEND_API_KEY is not configured.');
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: RESEND_FROM, to, subject, html, ...(replyTo ? { reply_to: replyTo } : {}) }),
  });
  if (!response.ok) {
    throw new Error(`Resend error ${response.status}: ${await response.text()}`);
  }
}

const CUSTOMER_EMAIL_TEXT: Record<Language, { subject: string; greeting: string; body: string; ref: string; amount: string }> = {
  en: {
    subject: 'Your booking deposit is received – DISCOVER ISSYK-KUL',
    greeting: 'Thank you!',
    body: 'We have received your booking deposit. Your guide will contact you on WhatsApp or by email to confirm the details of your trip.',
    ref: 'Booking reference',
    amount: 'Deposit paid',
  },
  ru: {
    subject: 'Депозит за бронирование получен – DISCOVER ISSYK-KUL',
    greeting: 'Спасибо!',
    body: 'Мы получили депозит за бронирование. Гид свяжется с вами в WhatsApp или по email, чтобы подтвердить детали поездки.',
    ref: 'Номер брони',
    amount: 'Оплачен депозит',
  },
  kg: {
    subject: 'Брондоо депозити алынды – DISCOVER ISSYK-KUL',
    greeting: 'Рахмат!',
    body: 'Брондоо депозитиңиз алынды. Гид саякаттын деталдарын тактоо үчүн WhatsApp же email аркылуу байланышат.',
    ref: 'Брондоо номери',
    amount: 'Төлөнгөн депозит',
  },
};

/**
 * Sends the "deposit paid" emails once per Stripe session. The session's metadata
 * (notified=true) is the de-duplication flag, since local storage is not shared
 * between serverless instances.
 */
async function notifyDepositPaid(session: Record<string, unknown>): Promise<void> {
  if (!process.env.RESEND_API_KEY?.trim()) return;
  const metadata = (session.metadata ?? {}) as Record<string, string>;
  if (metadata.notified === 'true') return;
  const sessionId = String(session.id);

  // Claim the notification first so page reloads don't send duplicates.
  await stripeRequest('POST', `checkout/sessions/${sessionId}`, { 'metadata[notified]': 'true' });

  const customer = (session.customer_details ?? {}) as { email?: string; name?: string; phone?: string };
  const customerEmail = customer.email || (session.customer_email as string) || '';
  const bookingId = metadata.bookingId || String(session.client_reference_id ?? '');
  const amount =
    typeof session.amount_total === 'number'
      ? `${(session.amount_total / 100).toFixed(2)} ${String(session.currency ?? '').toUpperCase()}`
      : '';
  const lang: Language = metadata.lang === 'ru' || metadata.lang === 'kg' ? metadata.lang : 'en';

  const rows: [string, string][] = [
    ['Booking', bookingId],
    ['Tour', metadata.tour || ''],
    ['Deposit', amount],
    ['Name', metadata.fullName || customer.name || ''],
    ['Email', customerEmail],
    ['Phone', customer.phone || ''],
    ['WhatsApp', metadata.whatsapp || ''],
    ['Country', metadata.country || ''],
    ['Dates', metadata.dates || ''],
    ['Guests', metadata.guests || ''],
    ['Pickup', metadata.pickup || ''],
    ['Guide language', metadata.preferredLanguage || ''],
    ['Message', metadata.message || ''],
    ['Stripe session', sessionId],
  ];
  const table = rows
    .filter(([, v]) => v)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:4px 12px 4px 0;color:#555;vertical-align:top">${escapeHtml(k)}</td><td style="padding:4px 0">${escapeHtml(v)}</td></tr>`,
    )
    .join('');

  const tasks: Promise<void>[] = [];
  const ownerEmails = (process.env.NOTIFY_EMAIL || '')
    .split(',')
    .map((e) => e.trim())
    .filter(isValidEmail);
  if (ownerEmails.length) {
    tasks.push(
      sendResendEmail(
        ownerEmails,
        `New paid booking ${bookingId}: ${amount}`,
        `<div style="font-family:sans-serif;font-size:14px"><h2>New deposit paid</h2><table>${table}</table></div>`,
        customerEmail || undefined,
      ),
    );
  }
  if (customerEmail && isValidEmail(customerEmail)) {
    const text = CUSTOMER_EMAIL_TEXT[lang];
    tasks.push(
      sendResendEmail(
        [customerEmail],
        text.subject,
        `<div style="font-family:sans-serif;font-size:15px;line-height:1.5"><h2>${text.greeting}</h2><p>${text.body}</p>` +
          `<p>${text.ref}: <b>${escapeHtml(bookingId)}</b><br>${text.amount}: <b>${escapeHtml(amount)}</b></p>` +
          (metadata.tour ? `<p>${escapeHtml(metadata.tour)}</p>` : '') +
          `<p>DISCOVER ISSYK-KUL</p></div>`,
        ownerEmails[0],
      ),
    );
  }
  const results = await Promise.allSettled(tasks);
  for (const r of results) {
    if (r.status === 'rejected') console.error('Notification email failed:', r.reason);
  }
}

function getBaseUrl(req: Request): string {
  const envUrl = process.env.APP_URL?.trim();
  if (envUrl && /^https?:\/\//i.test(envUrl)) {
    return envUrl.replace(/\/+$/, '');
  }
  const proto = (req.headers['x-forwarded-proto'] as string) || req.protocol || 'https';
  const host = (req.headers['x-forwarded-host'] as string) || req.get('host') || 'localhost:3000';
  return `${proto}://${host}`;
}

export function createApp(): express.Express {
  const app = express();
  app.set('trust proxy', true);
  app.use(express.json({ limit: '5mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.get('/api/content', (_req: Request, res: Response) => {
    res.json(store.content);
  });

  app.get('/api/owner/status', (_req: Request, res: Response) => {
    const envPasscode = process.env.OWNER_PASSCODE?.trim();
    const configured = Boolean(envPasscode) || Boolean(store.ownerCredentialHash);
    res.json({
      configured,
      mode: envPasscode ? 'env_passcode' : store.ownerCredentialHash ? 'claimed_password' : 'claim_required',
    });
  });

  app.post('/api/owner/claim', (req: Request, res: Response) => {
    const envPasscode = process.env.OWNER_PASSCODE?.trim();
    if (envPasscode || store.ownerCredentialHash) {
      res.status(409).json({ error: 'Owner password is already configured.' });
      return;
    }
    const password = sanitizeText(req.body?.password, 128);
    if (password.length < 8) {
      res.status(400).json({ error: 'Password must be at least 8 characters long.' });
      return;
    }
    const nextHash = hashPassword(password);
    saveStore({
      ...store,
      ownerCredentialHash: nextHash,
    });
    res.status(201).json({ token: signToken() });
  });

  app.post('/api/owner/login', (req: Request, res: Response) => {
    const password = sanitizeText(req.body?.password, 128);
    if (!password) {
      res.status(400).json({ error: 'Password is required.' });
      return;
    }
    const envPasscode = process.env.OWNER_PASSCODE?.trim();
    let valid = false;
    if (envPasscode) {
      valid = verifyEnvPasscode(password, envPasscode);
    } else if (store.ownerCredentialHash) {
      valid = verifyScryptHash(password, store.ownerCredentialHash);
    } else {
      res.status(409).json({ error: 'Owner password has not been set up yet.' });
      return;
    }
    if (!valid) {
      res.status(401).json({ error: 'Incorrect owner password.' });
      return;
    }
    res.json({ token: signToken() });
  });

  app.put('/api/content', requireOwnerAuth, (req: Request, res: Response) => {
    const incoming = req.body as Partial<SiteContent>;
    if (!incoming || !incoming.guide || !incoming.contact || !Array.isArray(incoming.destinations)) {
      res.status(400).json({ error: 'Invalid site content payload.' });
      return;
    }

    if (!isValidSafeUrl(incoming.guide.photoUrl || '')) {
      res.status(400).json({ error: 'Invalid guide photo URL.' });
      return;
    }
    for (const dest of incoming.destinations) {
      if (!isValidSafeUrl(dest.heroImage || '')) {
        res.status(400).json({ error: 'Invalid destination image URL.' });
        return;
      }
    }
    if (Array.isArray(incoming.tours)) {
      for (const tour of incoming.tours) {
        if (!isValidSafeUrl(tour.imageUrl || '')) {
          res.status(400).json({ error: 'Invalid tour image URL.' });
          return;
        }
      }
    }
    if (Array.isArray(incoming.gallery)) {
      for (const item of incoming.gallery) {
        if (!isValidSafeUrl(item.imageUrl || '')) {
          res.status(400).json({ error: 'Invalid gallery image URL.' });
          return;
        }
      }
    }

    const updatedContent: SiteContent = {
      ...store.content,
      ...incoming,
      reviews: store.content.reviews,
      updatedAt: new Date().toISOString(),
    };

    saveStore({
      ...store,
      content: updatedContent,
    });
    res.json(updatedContent);
  });

  app.post('/api/reviews', requireOwnerAuth, (req: Request, res: Response) => {
    const customerName = sanitizeText(req.body?.customerName, 120);
    const country = sanitizeText(req.body?.country, 120);
    const review = sanitizeText(req.body?.review, 1500);
    const photoUrl = sanitizeText(req.body?.photoUrl, 2_500_000);
    const ratingNum = Number(req.body?.rating);
    const authorized = Boolean(req.body?.authorized);

    if (!customerName || !country || !review) {
      res.status(400).json({ error: 'Customer name, country, and review text are required.' });
      return;
    }
    if (!Number.isInteger(ratingNum) || ratingNum < 1 || ratingNum > 5) {
      res.status(400).json({ error: 'Rating must be an integer between 1 and 5.' });
      return;
    }
    if (photoUrl && !authorized) {
      res.status(400).json({ error: 'Customer authorization is required before publishing a photograph.' });
      return;
    }
    if (photoUrl && !isValidSafeUrl(photoUrl)) {
      res.status(400).json({ error: 'Invalid review photograph URL.' });
      return;
    }

    const newReview: CustomerReview = {
      id: `rev-${crypto.randomUUID().slice(0, 8)}`,
      customerName,
      country,
      rating: ratingNum,
      review,
      photoUrl: photoUrl || undefined,
      authorized,
      createdAt: new Date().toISOString(),
    };

    const nextContent: SiteContent = {
      ...store.content,
      reviews: [newReview, ...store.content.reviews],
      updatedAt: new Date().toISOString(),
    };

    saveStore({
      ...store,
      content: nextContent,
    });
    res.status(201).json(newReview);
  });

  app.delete('/api/reviews/:id', requireOwnerAuth, (req: Request, res: Response) => {
    const id = sanitizeText(req.params.id, 64);
    const nextReviews = store.content.reviews.filter((r) => r.id !== id);
    const nextContent: SiteContent = {
      ...store.content,
      reviews: nextReviews,
      updatedAt: new Date().toISOString(),
    };
    saveStore({
      ...store,
      content: nextContent,
    });
    res.json({ ok: true });
  });

  app.get('/api/bookings', requireOwnerAuth, (_req: Request, res: Response) => {
    res.json(store.bookings);
  });

  app.post('/api/bookings', async (req: Request, res: Response) => {
    const fullName = sanitizeText(req.body?.fullName, 140);
    const country = sanitizeText(req.body?.country, 120);
    const whatsappNumber = sanitizeText(req.body?.whatsappNumber, 40);
    const email = sanitizeText(req.body?.email, 160);
    const arrivalDate = sanitizeText(req.body?.arrivalDate, 30);
    const departureDate = sanitizeText(req.body?.departureDate, 30);
    const guestsCount = Number(req.body?.guestsCount);
    const pickupLocation = sanitizeText(req.body?.pickupLocation, 200);
    const destination = sanitizeText(req.body?.destination, 200);
    const accommodationNeeds = sanitizeText(req.body?.accommodationNeeds, 500);
    const transportationNeeds = sanitizeText(req.body?.transportationNeeds, 500);
    const preferredLanguage = sanitizeText(req.body?.preferredLanguage, 60);
    const message = sanitizeText(req.body?.message, 2000);
    const websiteLanguageRaw = sanitizeText(req.body?.websiteLanguage, 5);
    const websiteLanguage: Language =
      websiteLanguageRaw === 'ru' || websiteLanguageRaw === 'kg' ? websiteLanguageRaw : 'en';

    if (
      !fullName ||
      !country ||
      !whatsappNumber ||
      !email ||
      !arrivalDate ||
      !departureDate ||
      !pickupLocation ||
      !destination ||
      !preferredLanguage
    ) {
      res.status(400).json({ error: 'Please complete all required booking fields.' });
      return;
    }
    if (!isValidEmail(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }
    if (!Number.isInteger(guestsCount) || guestsCount < 1 || guestsCount > 50) {
      res.status(400).json({ error: 'Number of guests must be between 1 and 50.' });
      return;
    }
    if (departureDate < arrivalDate) {
      res.status(400).json({ error: 'Departure date cannot be earlier than arrival date.' });
      return;
    }

    const booking: BookingRequest = {
      id: `REQ-${Date.now().toString(36).toUpperCase()}`,
      fullName,
      country,
      whatsappNumber,
      email,
      arrivalDate,
      departureDate,
      guestsCount,
      pickupLocation,
      destination,
      accommodationNeeds,
      transportationNeeds,
      preferredLanguage,
      message,
      websiteLanguage,
      status: 'pending_guide_confirmation',
      paymentStatus: getStripeKey() ? 'unpaid' : undefined,
      createdAt: new Date().toISOString(),
    };

    saveStore({
      ...store,
      bookings: [booking, ...store.bookings].slice(0, 500),
    });

    let checkoutUrl: string | undefined;
    if (getStripeKey()) {
      try {
        checkoutUrl = await createDepositCheckout(bookingCheckoutOptions(booking), getBaseUrl(req));
      } catch (err) {
        console.error('Stripe checkout creation failed:', err);
      }
    }

    res.status(201).json({
      ok: true,
      bookingId: booking.id,
      status: booking.status,
      checkoutUrl,
      depositAmountUsd: checkoutUrl ? STRIPE_DEPOSIT_USD : undefined,
    });
  });

  // Direct "Book" from a tour card: Stripe Checkout for the deposit, no form needed.
  app.post('/api/checkout/tour', async (req: Request, res: Response) => {
    const tourId = sanitizeText(req.body?.tourId, 120);
    const langRaw = sanitizeText(req.body?.lang, 5);
    const lang: Language = langRaw === 'ru' || langRaw === 'kg' ? langRaw : 'en';
    const tour = store.content.tours.find((item) => item.id === tourId);
    if (!tour) {
      res.status(404).json({ error: 'Tour not found.' });
      return;
    }
    if (!getStripeKey()) {
      res.status(503).json({ error: 'Payments are not configured.' });
      return;
    }
    const title = tour.title[lang] || tour.title.en;
    const referenceId = `TOUR-${Date.now().toString(36).toUpperCase()}`;
    try {
      const checkoutUrl = await createDepositCheckout(
        {
          referenceId,
          lang,
          productName: `Booking deposit: ${title}`,
          description: `Tour booking ${referenceId}. The remaining price is agreed with your guide.`,
        },
        getBaseUrl(req),
      );
      res.json({ checkoutUrl, referenceId, depositAmountUsd: STRIPE_DEPOSIT_USD });
    } catch (err) {
      console.error('Stripe tour checkout failed:', err);
      res.status(502).json({ error: 'Could not start the payment.' });
    }
  });

  app.get('/api/payments/verify', async (req: Request, res: Response) => {
    const sessionId = sanitizeText(req.query.session_id, 200);
    if (!/^cs_(test|live)_[A-Za-z0-9]+$/.test(sessionId)) {
      res.status(400).json({ error: 'Invalid payment session.' });
      return;
    }
    if (!getStripeKey()) {
      res.status(503).json({ error: 'Payments are not configured.' });
      return;
    }
    try {
      const session = await stripeRequest('GET', `checkout/sessions/${sessionId}`);
      const metadata = (session.metadata ?? {}) as Record<string, string>;
      const bookingId = metadata.bookingId || (session.client_reference_id as string) || '';
      const paid = session.payment_status === 'paid';
      if (paid && bookingId) {
        const idx = store.bookings.findIndex((b) => b.id === bookingId);
        if (idx !== -1 && store.bookings[idx].paymentStatus !== 'deposit_paid') {
          const bookings = [...store.bookings];
          bookings[idx] = { ...bookings[idx], paymentStatus: 'deposit_paid' };
          saveStore({ ...store, bookings });
        }
      }
      if (paid) {
        try {
          await notifyDepositPaid(session);
        } catch (err) {
          console.error('Payment notification failed:', err);
        }
      }
      res.json({
        paid,
        bookingId,
        amount: typeof session.amount_total === 'number' ? session.amount_total / 100 : null,
        currency: typeof session.currency === 'string' ? session.currency.toUpperCase() : null,
      });
    } catch (err) {
      console.error('Stripe verification failed:', err);
      res.status(502).json({ error: 'Could not verify the payment.' });
    }
  });

  app.get('/api/inquiries', requireOwnerAuth, (_req: Request, res: Response) => {
    res.json(store.inquiries);
  });

  app.post('/api/contact', (req: Request, res: Response) => {
    const name = sanitizeText(req.body?.name, 140);
    const emailOrWhatsapp = sanitizeText(req.body?.emailOrWhatsapp, 160);
    const subject = sanitizeText(req.body?.subject, 200);
    const message = sanitizeText(req.body?.message, 2000);
    const websiteLanguageRaw = sanitizeText(req.body?.websiteLanguage, 5);
    const websiteLanguage: Language =
      websiteLanguageRaw === 'ru' || websiteLanguageRaw === 'kg' ? websiteLanguageRaw : 'en';

    if (!name || !emailOrWhatsapp || !message) {
      res.status(400).json({ error: 'Name, contact details, and message are required.' });
      return;
    }

    const inquiry: ContactInquiry = {
      id: `INQ-${Date.now().toString(36).toUpperCase()}`,
      name,
      emailOrWhatsapp,
      subject,
      message,
      websiteLanguage,
      createdAt: new Date().toISOString(),
    };

    saveStore({
      ...store,
      inquiries: [inquiry, ...store.inquiries].slice(0, 500),
    });

    res.status(201).json({
      ok: true,
      inquiryId: inquiry.id,
    });
  });

  app.post('/api/chat', async (req: Request, res: Response) => {
    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      res.status(503).json({
        error:
          'Chat assistant is currently unavailable because GEMINI_API_KEY is not configured. Please check Settings > Secrets or contact the guide directly on WhatsApp.',
      });
      return;
    }

    const rawMessages = Array.isArray(req.body?.messages) ? req.body.messages : [];
    const langRaw = sanitizeText(req.body?.lang, 5);
    const activeLang: Language = langRaw === 'ru' || langRaw === 'kg' ? langRaw : 'en';

    const sanitizedHistory = rawMessages
      .slice(-12)
      .map((m: unknown) => {
        const msg = m as { role?: unknown; text?: unknown };
        const role = msg?.role === 'model' ? 'model' : 'user';
        const text = sanitizeText(msg?.text, 1500);
        return { role, text };
      })
      .filter((m: { role: string; text: string }) => Boolean(m.text));

    if (sanitizedHistory.length === 0 || sanitizedHistory[sanitizedHistory.length - 1].role !== 'user') {
      res.status(400).json({ error: 'Please enter a message to send.' });
      return;
    }

    const { guide, contact, destinations, tours } = store.content;
    const destinationsSummary = destinations
      .map(
        (d) =>
          `- ${d.title[activeLang]} (slug: ${d.slug}): Duration ${d.duration[activeLang]}, Price: ${d.price[activeLang]}. ${d.description[activeLang]} Excursions: ${d.excursions[activeLang].join('; ')}. Transport: ${d.transportArrangement[activeLang]}`,
      )
      .join('\n');

    const toursSummary = tours
      .map(
        (tr) =>
          `- ${tr.title[activeLang]} (${tr.season[activeLang]}, ${tr.duration[activeLang]}, ${tr.price[activeLang]}): ${tr.summary[activeLang]}`,
      )
      .join('\n');

    const systemInstruction = [
      `You are the official multilingual travel assistant for "${contact.brandName}" (Discover Kyrgyzstan with a Local Guide).`,
      `Default website language is ${activeLang === 'kg' ? 'Kyrgyz' : activeLang === 'ru' ? 'Russian' : 'English'}, but always reply in the same language the visitor writes in (English, Russian, or Kyrgyz).`,
      `Keep replies concise, warm, accurate, and easy to read (short paragraphs, no unnecessary markdown clutter).`,
      `STRICT FACTUAL & HONESTY RULES:`,
      `1. Guide spoken languages: The guide personally speaks Kyrgyz and Russian (${guide.spokenLanguages[activeLang].join(', ')}). NEVER claim the guide speaks English in person. Explain warmly that international visitors can write in English on WhatsApp (messages are translated) or ask questions here.`,
      `2. Transportation: The guide does NOT own a private vehicle. Transportation (sedans, 4WD SUVs, minivans, airport pickup from Manas/Tamchy) is organized through trusted third-party drivers and transport providers.`,
      `3. Service area: ${contact.serviceArea[activeLang]}.`,
      `4. Direct contact: WhatsApp ${contact.whatsappNumber} (${contact.whatsappLink})${contact.email ? `, Email: ${contact.email}` : ''}${contact.instagramHandle ? `, Instagram: ${contact.instagramHandle}` : ''}.`,
      `5. No invented facts: Do NOT invent opening hours, ski lift ticket prices, resort facilities, or room availability. If a price says "Price upon request" / "Цена по запросу" / "Баасы суроо-талап боюнча", state that clearly and invite them to submit a request or message WhatsApp for a custom quote.`,
      `6. No fake confirmations: Never confirm a booking. Explain that the "Plan Your Trip" booking form or WhatsApp message sends a request, and the guide confirms availability personally via WhatsApp.`,
      `CURRENT GUIDE PROFILE: ${guide.fullName}. ${guide.experience[activeLang]}`,
      `CURRENT DESTINATIONS:\n${destinationsSummary}`,
      `CURRENT TOURS:\n${toursSummary}`,
    ].join('\n\n');

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const contents = sanitizedHistory.map((m: { role: string; text: string }) => ({
        role: m.role,
        parts: [{ text: m.text }],
      }));

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents,
        config: {
          systemInstruction,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

      const reply = response.text?.trim();
      if (!reply) {
        res.status(502).json({
          error: 'The assistant returned an empty response. Please try again or contact us on WhatsApp.',
        });
        return;
      }

      res.json({ reply });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      console.error('Gemini chat error:', msg);
      if (msg.includes('403') || msg.includes('PERMISSION_DENIED') || msg.includes('API_KEY_INVALID')) {
        res.status(403).json({
          error:
            'Unable to authenticate the assistant API key. Please check Settings > Secrets or contact the guide on WhatsApp.',
        });
        return;
      }
      if (msg.includes('429') || msg.includes('RESOURCE_EXHAUSTED')) {
        res.status(429).json({
          error: 'The assistant is temporarily busy. Please try again in a moment or message us on WhatsApp.',
        });
        return;
      }
      res.status(502).json({
        error: 'Unable to reach the travel assistant right now. You can message the guide directly on WhatsApp.',
      });
    }
  });

  app.get('/robots.txt', (req: Request, res: Response) => {
    const baseUrl = getBaseUrl(req);
    res.type('text/plain');
    res.send(`User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: ${baseUrl}/sitemap.xml\n`);
  });

  app.get('/sitemap.xml', (req: Request, res: Response) => {
    const baseUrl = getBaseUrl(req);
    const routes = [
      '',
      '/about',
      '/tours',
      '/destinations',
      '/destinations/karakol-ski-base',
      '/destinations/ala-too-resort',
      '/destinations/issyk-kul-nature-tours',
      '/accommodation',
      '/gallery',
      '/contact',
      '/book',
    ];
    const langs: Language[] = ['en', 'ru', 'kg'];
    const urlsXml = langs
      .flatMap((lang) =>
        routes.map((route) => {
          const loc = `${baseUrl}/${lang}${route}`;
          const alternates = langs
            .map(
              (altLang) =>
                `    <xhtml:link rel="alternate" hreflang="${altLang === 'kg' ? 'ky' : altLang}" href="${baseUrl}/${altLang}${route}" />`,
            )
            .join('\n');
          return `  <url>\n    <loc>${loc}</loc>\n${alternates}\n    <changefreq>weekly</changefreq>\n    <priority>${route === '' ? '1.0' : '0.8'}</priority>\n  </url>`;
        }),
      )
      .join('\n');

    res.type('application/xml');
    res.send(
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urlsXml}\n</urlset>`,
    );
  });

  return app;
}

async function startServer(): Promise<void> {
  const app = createApp();

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`DISCOVER ISSYK-KUL server running on http://0.0.0.0:${PORT}`);
  });
}

// On Vercel the app is served by api/index.ts as a serverless function.
if (!process.env.VERCEL) {
  startServer().catch((err) => {
    console.error('Failed to start server:', err);
    process.exit(1);
  });
}

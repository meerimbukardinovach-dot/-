import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { Check, Copy, CreditCard, Info, MessageCircle } from 'lucide-react';
import { TRANSLATIONS } from '../i18n/translations.ts';
import type { ContactSettings, Language } from '../types.ts';
import { buildWhatsappUrl, formatBookingWhatsappMessage } from '../utils/whatsapp.ts';

interface BookingPageProps {
  lang: Language;
  contact: ContactSettings;
  preselectedDestination?: string;
}

interface BookingResult {
  bookingId: string;
  whatsappMessage: string;
  whatsappUrl: string;
  checkoutUrl?: string;
  depositAmountUsd?: number;
}

type PaymentReturn =
  | { state: 'verifying' }
  | { state: 'paid'; bookingId: string; amount: number | null; currency: string | null }
  | { state: 'not_completed' }
  | { state: 'cancelled'; bookingId: string };

function readPaymentReturn(): PaymentReturn | null {
  if (typeof window === 'undefined') return null;
  const params = new URLSearchParams(window.location.search);
  const payment = params.get('payment');
  if (payment === 'success' && params.get('session_id')) return { state: 'verifying' };
  if (payment === 'cancelled') return { state: 'cancelled', bookingId: params.get('booking') || '' };
  return null;
}

export function BookingPage({ lang, contact, preselectedDestination }: BookingPageProps) {
  const t = TRANSLATIONS[lang];

  const [fullName, setFullName] = useState('');
  const [country, setCountry] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [email, setEmail] = useState('');
  const [arrivalDate, setArrivalDate] = useState('');
  const [departureDate, setDepartureDate] = useState('');
  const [guestsCount, setGuestsCount] = useState(2);
  const [pickupLocation, setPickupLocation] = useState(t.booking.pickupOptions[0]);
  const [destination, setDestination] = useState(
    preselectedDestination || t.booking.destinationOptions[0],
  );
  const [accommodationNeeds, setAccommodationNeeds] = useState('');
  const [transportationNeeds, setTransportationNeeds] = useState('');
  const [preferredLanguage, setPreferredLanguage] = useState(t.booking.languageOptions[0]);
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [result, setResult] = useState<BookingResult | null>(null);
  const [copied, setCopied] = useState(false);
  const [paymentReturn, setPaymentReturn] = useState<PaymentReturn | null>(readPaymentReturn);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sessionId = params.get('session_id');
    if (params.get('payment') !== 'success' || !sessionId) return;
    let cancelled = false;
    fetch(`/api/payments/verify?session_id=${encodeURIComponent(sessionId)}`)
      .then((r) => r.json())
      .then((data: { paid?: boolean; bookingId?: string; amount?: number | null; currency?: string | null }) => {
        if (cancelled) return;
        setPaymentReturn(
          data.paid
            ? { state: 'paid', bookingId: data.bookingId || '', amount: data.amount ?? null, currency: data.currency ?? null }
            : { state: 'not_completed' },
        );
      })
      .catch(() => !cancelled && setPaymentReturn({ state: 'not_completed' }));
    return () => {
      cancelled = true;
    };
  }, []);

  const closePaymentReturn = () => {
    setPaymentReturn(null);
    window.history.replaceState(null, '', window.location.pathname);
  };

  const formatAmount = (amount: number | undefined | null) => `$${amount ?? 50}`;

  const destinationChoices = preselectedDestination &&
    !t.booking.destinationOptions.includes(preselectedDestination)
    ? [preselectedDestination, ...t.booking.destinationOptions]
    : t.booking.destinationOptions;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const payNow = submitter?.value === 'pay';

    if (
      !fullName.trim() ||
      !country.trim() ||
      !whatsappNumber.trim() ||
      !email.trim() ||
      !arrivalDate ||
      !departureDate ||
      !pickupLocation.trim() ||
      !destination.trim() ||
      departureDate < arrivalDate
    ) {
      setErrorMsg(t.booking.validationError);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          country: country.trim(),
          whatsappNumber: whatsappNumber.trim(),
          email: email.trim(),
          arrivalDate,
          departureDate,
          guestsCount: Number(guestsCount),
          pickupLocation: pickupLocation.trim(),
          destination: destination.trim(),
          accommodationNeeds: accommodationNeeds.trim(),
          transportationNeeds: transportationNeeds.trim(),
          preferredLanguage,
          message: message.trim(),
          websiteLanguage: lang,
        }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        bookingId?: string;
        error?: string;
        checkoutUrl?: string;
        depositAmountUsd?: number;
      };

      if (!response.ok || !payload.bookingId) {
        setErrorMsg(payload.error || t.booking.validationError);
        return;
      }

      const whatsappMessage = formatBookingWhatsappMessage(lang, {
        bookingId: payload.bookingId,
        fullName: fullName.trim(),
        country: country.trim(),
        whatsappNumber: whatsappNumber.trim(),
        email: email.trim(),
        arrivalDate,
        departureDate,
        guestsCount: Number(guestsCount),
        pickupLocation: pickupLocation.trim(),
        destination: destination.trim(),
        accommodationNeeds: accommodationNeeds.trim(),
        transportationNeeds: transportationNeeds.trim(),
        preferredLanguage,
        message: message.trim(),
      });

      const whatsappUrl = buildWhatsappUrl(contact.whatsappLink, whatsappMessage);

      if (payNow) {
        if (payload.checkoutUrl) {
          window.location.href = payload.checkoutUrl;
          return;
        }
        setErrorMsg(t.booking.paymentUnavailable);
      }

      setResult({
        bookingId: payload.bookingId,
        whatsappMessage,
        whatsappUrl,
        checkoutUrl: payload.checkoutUrl,
        depositAmountUsd: payload.depositAmountUsd,
      });
    } catch {
      setErrorMsg(t.booking.validationError);
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopy = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.whatsappMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="py-14 sm:py-20 bg-[#FAF9F6]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <header className="max-w-3xl space-y-3">
          <p className="text-xs font-semibold text-[#0D7377] tracking-wide">{t.booking.eyebrow}</p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#0F2942]">
            {t.booking.title}
          </h1>
          <p className="text-base text-[#0F2942]/75 leading-relaxed">{t.booking.subtitle}</p>
        </header>

        {/* Transparent Policy Notices */}
        <div className="bg-[#F4F1EA] border border-[#0F2942]/10 rounded-2xl p-5 sm:p-6 space-y-2.5 text-sm text-[#0F2942]/80">
          <div className="flex items-start gap-2.5 font-semibold text-[#0F2942]">
            <Info className="w-4 h-4 text-[#0D7377] shrink-0 mt-0.5" />
            <span>{t.booking.confirmationNotice}</span>
          </div>
          <p className="pl-6.5 text-xs sm:text-sm text-[#0F2942]/75">
            {t.booking.transportReminder}
          </p>
          <p className="pl-6.5 text-xs sm:text-sm text-[#0F2942]/75">
            {t.booking.languageReminder}
          </p>
        </div>

        {paymentReturn ? (
          <div
            role="status"
            className="bg-white border border-[#0F2942]/15 rounded-2xl p-6 sm:p-10 space-y-5"
          >
            {paymentReturn.state === 'verifying' && (
              <p className="text-sm sm:text-base text-[#0F2942]/75">{t.booking.paymentVerifying}</p>
            )}
            {paymentReturn.state === 'paid' && (
              <>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F2942]">
                  {t.booking.paymentSuccessTitle}
                </h2>
                <p className="text-sm sm:text-base text-[#0F2942]/75 leading-relaxed">
                  {t.booking.paymentSuccessBody}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#FAF9F6] border border-[#0F2942]/10 rounded-xl p-4 text-sm">
                  <div>
                    <div className="text-xs text-[#0F2942]/60">{t.booking.referenceLabel}</div>
                    <div className="font-mono-tabular font-semibold text-[#0F2942]">
                      {paymentReturn.bookingId}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-[#0F2942]/60">{t.booking.statusLabel}</div>
                    <div className="font-semibold text-[#2D5A3C]">
                      {t.booking.paymentPaidLabel}
                      {paymentReturn.amount !== null &&
                        ` · ${paymentReturn.amount} ${paymentReturn.currency ?? ''}`}
                    </div>
                  </div>
                </div>
              </>
            )}
            {paymentReturn.state === 'not_completed' && (
              <p className="p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-800">
                {t.booking.paymentNotCompleted}
              </p>
            )}
            {paymentReturn.state === 'cancelled' && (
              <p className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-sm text-amber-900">
                {t.booking.paymentCancelled}
                {paymentReturn.bookingId && ` (${paymentReturn.bookingId})`}
              </p>
            )}
            {paymentReturn.state !== 'verifying' && (
              <button
                type="button"
                onClick={closePaymentReturn}
                className="px-4 py-3 text-xs font-semibold text-[#0F2942]/70 hover:text-[#0F2942] underline underline-offset-4 cursor-pointer"
              >
                {t.booking.backToBooking}
              </button>
            )}
          </div>
        ) : result ? (
          <div className="bg-white border border-[#0F2942]/15 rounded-2xl p-6 sm:p-10 space-y-6">
            <div className="space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F2942]">
                {t.booking.successTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#0F2942]/75 leading-relaxed">
                {t.booking.successBody}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#FAF9F6] border border-[#0F2942]/10 rounded-xl p-4 text-sm">
              <div>
                <div className="text-xs text-[#0F2942]/60">{t.booking.referenceLabel}</div>
                <div className="font-mono-tabular font-semibold text-[#0F2942]">
                  {result.bookingId}
                </div>
              </div>
              <div>
                <div className="text-xs text-[#0F2942]/60">{t.booking.statusLabel}</div>
                <div className="font-semibold text-[#B45309]">{t.booking.statusValue}</div>
              </div>
            </div>

            {errorMsg && (
              <div role="alert" className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-sm text-amber-900">
                {errorMsg}
              </div>
            )}

            {result.checkoutUrl && (
              <div className="border border-[#0D7377]/30 bg-[#0D7377]/5 rounded-xl p-5 space-y-3">
                <p className="text-sm text-[#0F2942]/80 leading-relaxed">
                  {t.booking.depositNote.replace('${amount}', formatAmount(result.depositAmountUsd))}
                </p>
                <a
                  href={result.checkoutUrl}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0D7377] hover:bg-[#0A5C60] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <CreditCard className="w-4 h-4" />
                  <span>{t.booking.depositButton.replace('${amount}', formatAmount(result.depositAmountUsd))}</span>
                </a>
              </div>
            )}

            <pre className="bg-[#0F2942] text-white/90 text-xs sm:text-sm rounded-xl p-5 whitespace-pre-wrap font-sans leading-relaxed">
              {result.whatsappMessage}
            </pre>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={result.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#1F6E43] hover:bg-[#185735] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.booking.openWhatsappButton}</span>
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#0F2942]/20 hover:border-[#0F2942] text-[#0F2942] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4 text-[#2D5A3C]" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? t.booking.copiedLabel : t.booking.copyMessageButton}</span>
              </button>

              <button
                type="button"
                onClick={() => setResult(null)}
                className="px-4 py-3 text-xs font-semibold text-[#0F2942]/70 hover:text-[#0F2942] underline underline-offset-4 cursor-pointer"
              >
                {t.booking.submitAnother}
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-white border border-[#0F2942]/10 rounded-2xl p-6 sm:p-10 space-y-6"
          >
            {errorMsg && (
              <div
                role="alert"
                className="p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-800"
              >
                {errorMsg}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-[#0F2942]">
                  {t.booking.fields.fullName}
                </span>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={t.booking.placeholders.fullName}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#0F2942]/20 bg-[#FAF9F6] text-sm focus:outline-none focus:border-[#0D7377]"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-[#0F2942]">
                  {t.booking.fields.country}
                </span>
                <input
                  type="text"
                  required
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  placeholder={t.booking.placeholders.country}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#0F2942]/20 bg-[#FAF9F6] text-sm focus:outline-none focus:border-[#0D7377]"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-[#0F2942]">
                  {t.booking.fields.whatsappNumber}
                </span>
                <input
                  type="tel"
                  required
                  value={whatsappNumber}
                  onChange={(e) => setWhatsappNumber(e.target.value)}
                  placeholder={t.booking.placeholders.whatsappNumber}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#0F2942]/20 bg-[#FAF9F6] text-sm font-mono-tabular focus:outline-none focus:border-[#0D7377]"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-[#0F2942]">
                  {t.booking.fields.email}
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.booking.placeholders.email}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#0F2942]/20 bg-[#FAF9F6] text-sm focus:outline-none focus:border-[#0D7377]"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-[#0F2942]">
                  {t.booking.fields.arrivalDate}
                </span>
                <input
                  type="date"
                  required
                  value={arrivalDate}
                  onChange={(e) => setArrivalDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#0F2942]/20 bg-[#FAF9F6] text-sm font-mono-tabular focus:outline-none focus:border-[#0D7377]"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-[#0F2942]">
                  {t.booking.fields.departureDate}
                </span>
                <input
                  type="date"
                  required
                  value={departureDate}
                  min={arrivalDate || undefined}
                  onChange={(e) => setDepartureDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#0F2942]/20 bg-[#FAF9F6] text-sm font-mono-tabular focus:outline-none focus:border-[#0D7377]"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-[#0F2942]">
                  {t.booking.fields.guestsCount}
                </span>
                <input
                  type="number"
                  required
                  min={1}
                  max={50}
                  value={guestsCount}
                  onChange={(e) => setGuestsCount(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#0F2942]/20 bg-[#FAF9F6] text-sm font-mono-tabular focus:outline-none focus:border-[#0D7377]"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-[#0F2942]">
                  {t.booking.fields.preferredLanguage}
                </span>
                <select
                  value={preferredLanguage}
                  onChange={(e) => setPreferredLanguage(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#0F2942]/20 bg-[#FAF9F6] text-sm focus:outline-none focus:border-[#0D7377]"
                >
                  {t.booking.languageOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-[#0F2942]">
                  {t.booking.fields.pickupLocation}
                </span>
                <select
                  value={pickupLocation}
                  onChange={(e) => setPickupLocation(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#0F2942]/20 bg-[#FAF9F6] text-sm focus:outline-none focus:border-[#0D7377]"
                >
                  {t.booking.pickupOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-[#0F2942]">
                  {t.booking.fields.destination}
                </span>
                <select
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#0F2942]/20 bg-[#FAF9F6] text-sm focus:outline-none focus:border-[#0D7377]"
                >
                  {destinationChoices.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block space-y-1.5 sm:col-span-2">
                <span className="text-xs font-semibold text-[#0F2942]">
                  {t.booking.fields.accommodationNeeds}
                </span>
                <input
                  type="text"
                  value={accommodationNeeds}
                  onChange={(e) => setAccommodationNeeds(e.target.value)}
                  placeholder={t.booking.placeholders.accommodationNeeds}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#0F2942]/20 bg-[#FAF9F6] text-sm focus:outline-none focus:border-[#0D7377]"
                />
              </label>

              <label className="block space-y-1.5 sm:col-span-2">
                <span className="text-xs font-semibold text-[#0F2942]">
                  {t.booking.fields.transportationNeeds}
                </span>
                <input
                  type="text"
                  value={transportationNeeds}
                  onChange={(e) => setTransportationNeeds(e.target.value)}
                  placeholder={t.booking.placeholders.transportationNeeds}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#0F2942]/20 bg-[#FAF9F6] text-sm focus:outline-none focus:border-[#0D7377]"
                />
              </label>

              <label className="block space-y-1.5 sm:col-span-2">
                <span className="text-xs font-semibold text-[#0F2942]">
                  {t.booking.fields.message}
                </span>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.booking.placeholders.message}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#0F2942]/20 bg-[#FAF9F6] text-sm focus:outline-none focus:border-[#0D7377]"
                />
              </label>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                type="submit"
                value="pay"
                disabled={submitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-[#0F2942] hover:bg-[#1A3A5C] disabled:opacity-60 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <CreditCard className="w-4 h-4" />
                <span>{t.booking.depositButton.replace('${amount}', formatAmount(undefined))}</span>
              </button>
              <button
                type="submit"
                value="request"
                disabled={submitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-[#0D7377] hover:bg-[#0A5C60] disabled:opacity-60 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{submitting ? t.booking.submitting : t.booking.submitButton}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

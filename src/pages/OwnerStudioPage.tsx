import { useEffect, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { CheckCircle2, Lock, LogOut, Plus, Save, Trash2, Upload } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage.tsx';
import type {
  BookingRequest,
  ContactInquiry,
  GalleryItem,
  Language,
  SiteContent,
  TourPackage,
} from '../types.ts';

interface OwnerStudioPageProps {
  lang: Language;
  content: SiteContent;
  onContentUpdated: (nextContent: SiteContent) => void;
}

type StudioTab = 'guide' | 'destinations' | 'tours' | 'gallery' | 'reviews' | 'requests';

async function fileToResizedDataUrl(file: File, maxWidth = 1200): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas unavailable'));
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.85));
      };
      img.onerror = () => reject(new Error('Invalid image file'));
      img.src = String(reader.result);
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}

export function OwnerStudioPage({ lang, content, onContentUpdated }: OwnerStudioPageProps) {
  const [authStatus, setAuthStatus] = useState<'loading' | 'claim_required' | 'login_required' | 'authenticated'>('loading');
  const [token, setToken] = useState<string>('');
  const [passwordInput, setPasswordInput] = useState('');
  const [confirmPasswordInput, setConfirmPasswordInput] = useState('');
  const [authError, setAuthError] = useState('');

  const [activeTab, setActiveTab] = useState<StudioTab>('guide');
  const [editLang, setEditLang] = useState<Language>(lang);
  const [draft, setDraft] = useState<SiteContent>(content);
  const [saving, setSaving] = useState(false);
  const [saveNotice, setSaveNotice] = useState('');
  const [saveError, setSaveError] = useState('');

  const [bookings, setBookings] = useState<BookingRequest[]>([]);
  const [inquiries, setInquiries] = useState<ContactInquiry[]>([]);

  // Review form state
  const [revName, setRevName] = useState('');
  const [revCountry, setRevCountry] = useState('');
  const [revRating, setRevRating] = useState(5);
  const [revText, setRevText] = useState('');
  const [revPhoto, setRevPhoto] = useState('');
  const [revAuthorized, setRevAuthorized] = useState(false);

  // New Gallery item state
  const [newGalUrl, setNewGalUrl] = useState('');
  const [newGalCat, setNewGalCat] = useState<GalleryItem['category']>('lake');
  const [newGalCapEn, setNewGalCapEn] = useState('');
  const [newGalCapRu, setNewGalCapRu] = useState('');
  const [newGalCapKg, setNewGalCapKg] = useState('');
  const [newGalLocEn, setNewGalLocEn] = useState('');

  useEffect(() => {
    setDraft(content);
  }, [content]);

  useEffect(() => {
    let active = true;
    fetch('/api/owner/status')
      .then((res) => res.json())
      .then((data: { configured?: boolean }) => {
        if (!active) return;
        setAuthStatus(data.configured ? 'login_required' : 'claim_required');
      })
      .catch(() => {
        if (active) setAuthStatus('login_required');
      });
    return () => {
      active = false;
    };
  }, []);

  const loadProtectedInbox = async (bearerToken: string) => {
    try {
      const [bRes, iRes] = await Promise.all([
        fetch('/api/bookings', { headers: { Authorization: `Bearer ${bearerToken}` } }),
        fetch('/api/inquiries', { headers: { Authorization: `Bearer ${bearerToken}` } }),
      ]);
      if (bRes.ok) {
        setBookings((await bRes.json()) as BookingRequest[]);
      }
      if (iRes.ok) {
        setInquiries((await iRes.json()) as ContactInquiry[]);
      }
    } catch {
      // ignore transient error
    }
  };

  const handleClaim = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (passwordInput.length < 8) {
      setAuthError('Password must be at least 8 characters.');
      return;
    }
    if (passwordInput !== confirmPasswordInput) {
      setAuthError('Passwords do not match.');
      return;
    }
    try {
      const res = await fetch('/api/owner/claim', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: passwordInput }),
      });
      const data = (await res.json()) as { token?: string; error?: string };
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Could not set owner password.');
        return;
      }
      setToken(data.token);
      setAuthStatus('authenticated');
      setPasswordInput('');
      setConfirmPasswordInput('');
      await loadProtectedInbox(data.token);
    } catch {
      setAuthError('Network error while claiming owner access.');
    }
  };

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError('');
    try {
      const res = await fetch('/api/owner/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: passwordInput }),
      });
      const data = (await res.json()) as { token?: string; error?: string };
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Incorrect password.');
        return;
      }
      setToken(data.token);
      setAuthStatus('authenticated');
      setPasswordInput('');
      await loadProtectedInbox(data.token);
    } catch {
      setAuthError('Network error while signing in.');
    }
  };

  const handleSaveContent = async (overrideContent?: SiteContent) => {
    setSaving(true);
    setSaveNotice('');
    setSaveError('');
    const payload = overrideContent ?? draft;
    try {
      const res = await fetch('/api/content', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as SiteContent & { error?: string };
      if (!res.ok) {
        setSaveError(data.error || 'Failed to save changes.');
        return;
      }
      onContentUpdated(data);
      setDraft(data);
      setSaveNotice('Changes saved and published live.');
      setTimeout(() => setSaveNotice(''), 3000);
    } catch {
      setSaveError('Network error while saving changes.');
    } finally {
      setSaving(false);
    }
  };

  const handlePhotoUpload = async (
    e: ChangeEvent<HTMLInputElement>,
    onDone: (dataUrl: string) => void,
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await fileToResizedDataUrl(file);
      onDone(dataUrl);
    } catch {
      setSaveError('Could not process selected image file.');
    }
  };

  const handleAddReview = async (e: FormEvent) => {
    e.preventDefault();
    setSaveError('');
    setSaveNotice('');
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          customerName: revName,
          country: revCountry,
          rating: revRating,
          review: revText,
          photoUrl: revPhoto || undefined,
          authorized: revAuthorized,
        }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setSaveError(data.error || 'Could not publish review.');
        return;
      }
      const refreshed = (await (await fetch('/api/content')).json()) as SiteContent;
      onContentUpdated(refreshed);
      setDraft(refreshed);
      setRevName('');
      setRevCountry('');
      setRevRating(5);
      setRevText('');
      setRevPhoto('');
      setRevAuthorized(false);
      setSaveNotice('Authorized review published.');
    } catch {
      setSaveError('Failed to add review.');
    }
  };

  const handleDeleteReview = async (id: string) => {
    try {
      const res = await fetch(`/api/reviews/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const refreshed = (await (await fetch('/api/content')).json()) as SiteContent;
        onContentUpdated(refreshed);
        setDraft(refreshed);
      }
    } catch {
      setSaveError('Could not delete review.');
    }
  };

  const handleAddGalleryItem = async () => {
    if (!newGalUrl.trim() || !newGalCapEn.trim()) {
      setSaveError('Please provide an image URL/upload and a caption.');
      return;
    }
    const item: GalleryItem = {
      id: `gal-${Date.now()}`,
      imageUrl: newGalUrl.trim(),
      category: newGalCat,
      caption: {
        en: newGalCapEn.trim(),
        ru: newGalCapRu.trim() || newGalCapEn.trim(),
        kg: newGalCapKg.trim() || newGalCapEn.trim(),
      },
      location: {
        en: newGalLocEn.trim() || 'Issyk-Kul, Kyrgyzstan',
        ru: newGalLocEn.trim() || 'Иссык-Куль, Кыргызстан',
        kg: newGalLocEn.trim() || 'Ысык-Көл, Кыргызстан',
      },
    };
    const nextContent: SiteContent = {
      ...draft,
      gallery: [item, ...draft.gallery],
    };
    setDraft(nextContent);
    setNewGalUrl('');
    setNewGalCapEn('');
    setNewGalCapRu('');
    setNewGalCapKg('');
    setNewGalLocEn('');
    await handleSaveContent(nextContent);
  };

  const handleAddTour = () => {
    const newTour: TourPackage = {
      id: `tour-${Date.now()}`,
      destinationSlug: 'issyk-kul-nature-tours',
      title: { en: 'New Custom Tour', ru: 'Новый маршрут', kg: 'Жаңы тур' },
      summary: {
        en: 'Describe your itinerary highlights.',
        ru: 'Опишите особенности маршрута.',
        kg: 'Сапардын өзгөчөлүктөрүн жазыңыз.',
      },
      duration: { en: '1–2 Days', ru: '1–2 дня', kg: '1–2 күн' },
      price: { en: 'Price upon request', ru: 'Цена по запросу', kg: 'Баасы суроо-талап боюнча' },
      imageUrl: draft.destinations[2]?.heroImage || '',
      season: { en: 'All Seasons', ru: 'Круглый год', kg: 'Жыл бою' },
      includedServices: {
        en: ['Personal local guide', 'Third-party transport coordination'],
        ru: ['Личное сопровождение гида', 'Координация транспорта через партнёров'],
        kg: ['Жеке гид коштоосу', 'Өнөктөш транспорт уюштуруу'],
      },
      transportDisclosure: {
        en: 'Transport is arranged through third-party partner drivers.',
        ru: 'Транспорт организуется через водителей-партнёров.',
        kg: 'Транспорт өнөктөш айдоочулар аркылуу уюштурулат.',
      },
    };
    setDraft({ ...draft, tours: [...draft.tours, newTour] });
  };

  if (authStatus === 'loading') {
    return (
      <div className="py-24 text-center text-sm text-[#0F2942]/70">
        Loading Owner Studio...
      </div>
    );
  }

  if (authStatus === 'claim_required' || authStatus === 'login_required') {
    const isClaim = authStatus === 'claim_required';
    return (
      <div className="py-16 sm:py-24 bg-[#FAF9F6]">
        <div className="max-w-md mx-auto px-4">
          <div className="bg-white border border-[#0F2942]/10 rounded-2xl p-8 space-y-6">
            <div className="flex items-center gap-3 text-[#0D7377]">
              <Lock className="w-5 h-5" />
              <h1 className="font-display text-2xl font-semibold text-[#0F2942]">
                {isClaim ? 'Claim Owner Studio Access' : 'Owner Studio Sign In'}
              </h1>
            </div>
            <p className="text-sm text-[#0F2942]/75 leading-relaxed">
              {isClaim
                ? 'Set an owner password (8+ characters) to edit prices, photographs, tour descriptions, contact info, and publish authorized customer reviews.'
                : 'Enter your owner password to manage website content, pricing, photos, and traveler reviews.'}
            </p>

            {authError && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800">
                {authError}
              </div>
            )}

            <form onSubmit={isClaim ? handleClaim : handleLogin} className="space-y-4">
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-[#0F2942]">Owner Password</span>
                <input
                  type="password"
                  required
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#0F2942]/20 bg-[#FAF9F6] text-sm focus:outline-none focus:border-[#0D7377]"
                />
              </label>

              {isClaim && (
                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-[#0F2942]">Confirm Password</span>
                  <input
                    type="password"
                    required
                    value={confirmPasswordInput}
                    onChange={(e) => setConfirmPasswordInput(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#0F2942]/20 bg-[#FAF9F6] text-sm focus:outline-none focus:border-[#0D7377]"
                  />
                </label>
              )}

              <button
                type="submit"
                className="w-full py-3 rounded-lg bg-[#0F2942] hover:bg-[#193B5E] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                {isClaim ? 'Set Password & Open Studio' : 'Sign In'}
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 sm:py-16 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#0F2942]/10">
          <div>
            <p className="text-xs font-semibold text-[#0D7377]">DISCOVER ISSYK-KUL</p>
            <h1 className="font-display text-3xl font-semibold text-[#0F2942]">
              Owner Content & Reviews Studio
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center p-1 rounded-lg bg-[#EDE8DD]">
              {(['en', 'ru', 'kg'] as Language[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setEditLang(code)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer ${
                    editLang === code ? 'bg-[#0F2942] text-white' : 'text-[#0F2942]/75'
                  }`}
                >
                  Edit {code.toUpperCase()}
                </button>
              ))}
            </div>

            <button
              type="button"
              disabled={saving}
              onClick={() => handleSaveContent()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0D7377] hover:bg-[#0A5C60] text-white text-xs font-semibold cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? 'Saving...' : 'Save Changes'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setToken('');
                setAuthStatus('login_required');
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-[#0F2942]/20 text-xs font-semibold text-[#0F2942] cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {saveNotice && (
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center gap-2 text-sm text-emerald-900">
            <CheckCircle2 className="w-4 h-4 text-emerald-700" />
            <span>{saveNotice}</span>
          </div>
        )}
        {saveError && (
          <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-800">
            {saveError}
          </div>
        )}

        {/* Studio Tabs */}
        <div className="flex flex-wrap gap-1.5 p-1.5 bg-[#EDE8DD] rounded-xl w-fit">
          {(
            [
              ['guide', 'Guide & Contact'],
              ['destinations', 'Destinations & Prices'],
              ['tours', 'Tours'],
              ['gallery', 'Gallery'],
              ['reviews', `Reviews (${draft.reviews.length})`],
              ['requests', `Requests (${bookings.length + inquiries.length})`],
            ] as [StudioTab, string][]
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setActiveTab(key)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === key
                  ? 'bg-[#0F2942] text-white'
                  : 'text-[#0F2942]/75 hover:text-[#0F2942]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Tab: Guide & Contact */}
        {activeTab === 'guide' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white border border-[#0F2942]/10 rounded-2xl p-6 space-y-4">
              <h2 className="font-display text-xl font-semibold text-[#0F2942]">
                Guide Profile ({editLang.toUpperCase()})
              </h2>

              <label className="block space-y-1">
                <span className="text-xs font-semibold">Guide Full Name</span>
                <input
                  type="text"
                  value={draft.guide.fullName}
                  onChange={(e) =>
                    setDraft({ ...draft, guide: { ...draft.guide, fullName: e.target.value } })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-[#0F2942]/20 text-sm"
                />
              </label>

              <div className="space-y-2">
                <span className="text-xs font-semibold block">Personal Photograph</span>
                <div className="flex items-center gap-4">
                  <ResilientImage
                    src={draft.guide.photoUrl}
                    alt={draft.guide.fullName}
                    className="w-16 h-16 rounded-xl object-cover border border-[#0F2942]/10"
                  />
                  <div className="flex-1 space-y-2">
                    <input
                      type="text"
                      value={draft.guide.photoUrl}
                      onChange={(e) =>
                        setDraft({ ...draft, guide: { ...draft.guide, photoUrl: e.target.value } })
                      }
                      placeholder="https://... or upload below"
                      className="w-full px-3 py-2 rounded-lg border border-[#0F2942]/20 text-xs"
                    />
                    <label className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[#0F2942]/20 text-xs font-semibold cursor-pointer hover:bg-[#FAF9F6]">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Upload Photo</span>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        className="hidden"
                        onChange={(e) =>
                          handlePhotoUpload(e, (url) =>
                            setDraft({ ...draft, guide: { ...draft.guide, photoUrl: url } }),
                          )
                        }
                      />
                    </label>
                  </div>
                </div>
              </div>

              <label className="block space-y-1">
                <span className="text-xs font-semibold">Headline ({editLang.toUpperCase()})</span>
                <input
                  type="text"
                  value={draft.guide.headline[editLang]}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      guide: {
                        ...draft.guide,
                        headline: { ...draft.guide.headline, [editLang]: e.target.value },
                      },
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-[#0F2942]/20 text-sm"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-semibold">Biography ({editLang.toUpperCase()})</span>
                <textarea
                  rows={6}
                  value={draft.guide.bio[editLang]}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      guide: {
                        ...draft.guide,
                        bio: { ...draft.guide.bio, [editLang]: e.target.value },
                      },
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-[#0F2942]/20 text-sm"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-semibold">Experience ({editLang.toUpperCase()})</span>
                <textarea
                  rows={2}
                  value={draft.guide.experience[editLang]}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      guide: {
                        ...draft.guide,
                        experience: { ...draft.guide.experience, [editLang]: e.target.value },
                      },
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-[#0F2942]/20 text-sm"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-semibold">
                  Spoken Languages ({editLang.toUpperCase()}, one per line — Kyrgyz & Russian)
                </span>
                <textarea
                  rows={2}
                  value={draft.guide.spokenLanguages[editLang].join('\n')}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      guide: {
                        ...draft.guide,
                        spokenLanguages: {
                          ...draft.guide.spokenLanguages,
                          [editLang]: e.target.value.split('\n').filter(Boolean),
                        },
                      },
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-[#0F2942]/20 text-sm"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-semibold">
                  Areas of Expertise ({editLang.toUpperCase()}, one per line)
                </span>
                <textarea
                  rows={4}
                  value={draft.guide.expertise[editLang].join('\n')}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      guide: {
                        ...draft.guide,
                        expertise: {
                          ...draft.guide.expertise,
                          [editLang]: e.target.value.split('\n').filter(Boolean),
                        },
                      },
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-[#0F2942]/20 text-sm"
                />
              </label>
            </div>

            <div className="bg-white border border-[#0F2942]/10 rounded-2xl p-6 space-y-4 h-fit">
              <h2 className="font-display text-xl font-semibold text-[#0F2942]">
                Contact & Social Details
              </h2>

              <label className="block space-y-1">
                <span className="text-xs font-semibold">WhatsApp Number</span>
                <input
                  type="text"
                  value={draft.contact.whatsappNumber}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      contact: { ...draft.contact, whatsappNumber: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-[#0F2942]/20 text-sm font-mono-tabular"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-semibold">WhatsApp Direct Link</span>
                <input
                  type="url"
                  value={draft.contact.whatsappLink}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      contact: { ...draft.contact, whatsappLink: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-[#0F2942]/20 text-sm"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-semibold">Email Address</span>
                <input
                  type="email"
                  value={draft.contact.email}
                  onChange={(e) =>
                    setDraft({ ...draft, contact: { ...draft.contact, email: e.target.value } })
                  }
                  placeholder="info@example.com"
                  className="w-full px-3 py-2 rounded-lg border border-[#0F2942]/20 text-sm"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-semibold">Instagram Handle</span>
                <input
                  type="text"
                  value={draft.contact.instagramHandle}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      contact: { ...draft.contact, instagramHandle: e.target.value },
                    })
                  }
                  placeholder="@discover.issykkul"
                  className="w-full px-3 py-2 rounded-lg border border-[#0F2942]/20 text-sm"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-semibold">Instagram Profile URL</span>
                <input
                  type="url"
                  value={draft.contact.instagramUrl}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      contact: { ...draft.contact, instagramUrl: e.target.value },
                    })
                  }
                  placeholder="https://instagram.com/..."
                  className="w-full px-3 py-2 rounded-lg border border-[#0F2942]/20 text-sm"
                />
              </label>
            </div>
          </div>
        )}

        {/* Tab: Destinations */}
        {activeTab === 'destinations' && (
          <div className="space-y-6">
            {draft.destinations.map((dest, idx) => (
              <div
                key={dest.id}
                className="bg-white border border-[#0F2942]/10 rounded-2xl p-6 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <h2 className="font-display text-xl font-semibold text-[#0F2942]">
                    {dest.title[editLang]} ({editLang.toUpperCase()})
                  </h2>
                  <span className="text-xs font-mono-tabular text-[#0F2942]/60">{dest.slug}</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <label className="block space-y-1">
                    <span className="text-xs font-semibold">Title ({editLang.toUpperCase()})</span>
                    <input
                      type="text"
                      value={dest.title[editLang]}
                      onChange={(e) => {
                        const next = [...draft.destinations];
                        next[idx] = {
                          ...dest,
                          title: { ...dest.title, [editLang]: e.target.value },
                        };
                        setDraft({ ...draft, destinations: next });
                      }}
                      className="w-full px-3 py-2 rounded-lg border border-[#0F2942]/20 text-sm"
                    />
                  </label>

                  <label className="block space-y-1">
                    <span className="text-xs font-semibold">Price ({editLang.toUpperCase()})</span>
                    <input
                      type="text"
                      value={dest.price[editLang]}
                      onChange={(e) => {
                        const next = [...draft.destinations];
                        next[idx] = {
                          ...dest,
                          price: { ...dest.price, [editLang]: e.target.value },
                        };
                        setDraft({ ...draft, destinations: next });
                      }}
                      className="w-full px-3 py-2 rounded-lg border border-[#0F2942]/20 text-sm font-mono-tabular"
                    />
                  </label>

                  <label className="block space-y-1">
                    <span className="text-xs font-semibold">
                      Duration ({editLang.toUpperCase()})
                    </span>
                    <input
                      type="text"
                      value={dest.duration[editLang]}
                      onChange={(e) => {
                        const next = [...draft.destinations];
                        next[idx] = {
                          ...dest,
                          duration: { ...dest.duration, [editLang]: e.target.value },
                        };
                        setDraft({ ...draft, destinations: next });
                      }}
                      className="w-full px-3 py-2 rounded-lg border border-[#0F2942]/20 text-sm"
                    />
                  </label>

                  <label className="block space-y-1">
                    <span className="text-xs font-semibold">Hero Image URL</span>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={dest.heroImage}
                        onChange={(e) => {
                          const next = [...draft.destinations];
                          next[idx] = { ...dest, heroImage: e.target.value };
                          setDraft({ ...draft, destinations: next });
                        }}
                        className="flex-1 px-3 py-2 rounded-lg border border-[#0F2942]/20 text-xs"
                      />
                      <label className="inline-flex items-center px-3 py-2 rounded-lg border border-[#0F2942]/20 text-xs font-semibold cursor-pointer">
                        <Upload className="w-3.5 h-3.5" />
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          className="hidden"
                          onChange={(e) =>
                            handlePhotoUpload(e, (url) => {
                              const next = [...draft.destinations];
                              next[idx] = { ...dest, heroImage: url };
                              setDraft({ ...draft, destinations: next });
                            })
                          }
                        />
                      </label>
                    </div>
                  </label>

                  <label className="block space-y-1 md:col-span-2">
                    <span className="text-xs font-semibold">
                      Description ({editLang.toUpperCase()})
                    </span>
                    <textarea
                      rows={3}
                      value={dest.description[editLang]}
                      onChange={(e) => {
                        const next = [...draft.destinations];
                        next[idx] = {
                          ...dest,
                          description: { ...dest.description, [editLang]: e.target.value },
                        };
                        setDraft({ ...draft, destinations: next });
                      }}
                      className="w-full px-3 py-2 rounded-lg border border-[#0F2942]/20 text-sm"
                    />
                  </label>

                  <label className="block space-y-1 md:col-span-2">
                    <span className="text-xs font-semibold">
                      Available Excursions ({editLang.toUpperCase()}, one per line)
                    </span>
                    <textarea
                      rows={3}
                      value={dest.excursions[editLang].join('\n')}
                      onChange={(e) => {
                        const next = [...draft.destinations];
                        next[idx] = {
                          ...dest,
                          excursions: {
                            ...dest.excursions,
                            [editLang]: e.target.value.split('\n').filter(Boolean),
                          },
                        };
                        setDraft({ ...draft, destinations: next });
                      }}
                      className="w-full px-3 py-2 rounded-lg border border-[#0F2942]/20 text-sm"
                    />
                  </label>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab: Tours */}
        {activeTab === 'tours' && (
          <div className="space-y-6">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleAddTour}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0F2942] text-white text-xs font-semibold cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Tour Package</span>
              </button>
            </div>

            {draft.tours.map((tour, idx) => (
              <div
                key={tour.id}
                className="bg-white border border-[#0F2942]/10 rounded-2xl p-6 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-xl font-semibold text-[#0F2942]">
                    {tour.title[editLang]}
                  </h2>
                  <button
                    type="button"
                    onClick={() =>
                      setDraft({
                        ...draft,
                        tours: draft.tours.filter((tItem) => tItem.id !== tour.id),
                      })
                    }
                    className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 hover:text-red-900 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Remove</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <label className="block space-y-1">
                    <span className="text-xs font-semibold">Title ({editLang.toUpperCase()})</span>
                    <input
                      type="text"
                      value={tour.title[editLang]}
                      onChange={(e) => {
                        const next = [...draft.tours];
                        next[idx] = {
                          ...tour,
                          title: { ...tour.title, [editLang]: e.target.value },
                        };
                        setDraft({ ...draft, tours: next });
                      }}
                      className="w-full px-3 py-2 rounded-lg border border-[#0F2942]/20 text-sm"
                    />
                  </label>

                  <label className="block space-y-1">
                    <span className="text-xs font-semibold">Price ({editLang.toUpperCase()})</span>
                    <input
                      type="text"
                      value={tour.price[editLang]}
                      onChange={(e) => {
                        const next = [...draft.tours];
                        next[idx] = {
                          ...tour,
                          price: { ...tour.price, [editLang]: e.target.value },
                        };
                        setDraft({ ...draft, tours: next });
                      }}
                      className="w-full px-3 py-2 rounded-lg border border-[#0F2942]/20 text-sm font-mono-tabular"
                    />
                  </label>

                  <label className="block space-y-1">
                    <span className="text-xs font-semibold">
                      Duration ({editLang.toUpperCase()})
                    </span>
                    <input
                      type="text"
                      value={tour.duration[editLang]}
                      onChange={(e) => {
                        const next = [...draft.tours];
                        next[idx] = {
                          ...tour,
                          duration: { ...tour.duration, [editLang]: e.target.value },
                        };
                        setDraft({ ...draft, tours: next });
                      }}
                      className="w-full px-3 py-2 rounded-lg border border-[#0F2942]/20 text-sm"
                    />
                  </label>

                  <label className="block space-y-1">
                    <span className="text-xs font-semibold">Photo URL</span>
                    <input
                      type="text"
                      value={tour.imageUrl}
                      onChange={(e) => {
                        const next = [...draft.tours];
                        next[idx] = { ...tour, imageUrl: e.target.value };
                        setDraft({ ...draft, tours: next });
                      }}
                      className="w-full px-3 py-2 rounded-lg border border-[#0F2942]/20 text-xs"
                    />
                  </label>

                  <label className="block space-y-1 md:col-span-2">
                    <span className="text-xs font-semibold">
                      Summary ({editLang.toUpperCase()})
                    </span>
                    <textarea
                      rows={2}
                      value={tour.summary[editLang]}
                      onChange={(e) => {
                        const next = [...draft.tours];
                        next[idx] = {
                          ...tour,
                          summary: { ...tour.summary, [editLang]: e.target.value },
                        };
                        setDraft({ ...draft, tours: next });
                      }}
                      className="w-full px-3 py-2 rounded-lg border border-[#0F2942]/20 text-sm"
                    />
                  </label>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab: Gallery */}
        {activeTab === 'gallery' && (
          <div className="space-y-8">
            <div className="bg-white border border-[#0F2942]/10 rounded-2xl p-6 space-y-4">
              <h2 className="font-display text-xl font-semibold text-[#0F2942]">
                Add New Gallery Photograph
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label className="block space-y-1">
                  <span className="text-xs font-semibold">Image URL or Upload</span>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newGalUrl}
                      onChange={(e) => setNewGalUrl(e.target.value)}
                      placeholder="https://... or upload"
                      className="flex-1 px-3 py-2 rounded-lg border border-[#0F2942]/20 text-xs"
                    />
                    <label className="inline-flex items-center px-3 py-2 rounded-lg border border-[#0F2942]/20 text-xs font-semibold cursor-pointer">
                      <Upload className="w-3.5 h-3.5" />
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        className="hidden"
                        onChange={(e) => handlePhotoUpload(e, setNewGalUrl)}
                      />
                    </label>
                  </div>
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-semibold">Category</span>
                  <select
                    value={newGalCat}
                    onChange={(e) => setNewGalCat(e.target.value as GalleryItem['category'])}
                    className="w-full px-3 py-2 rounded-lg border border-[#0F2942]/20 text-sm"
                  >
                    <option value="lake">Issyk-Kul Lake</option>
                    <option value="mountains">Mountains & Valleys</option>
                    <option value="resorts">Resorts</option>
                    <option value="culture">Kyrgyz Culture</option>
                    <option value="winter">Winter Tourism</option>
                    <option value="summer">Summer & Beaches</option>
                  </select>
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-semibold">Location</span>
                  <input
                    type="text"
                    value={newGalLocEn}
                    onChange={(e) => setNewGalLocEn(e.target.value)}
                    placeholder="e.g., Cholpon-Ata"
                    className="w-full px-3 py-2 rounded-lg border border-[#0F2942]/20 text-sm"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-semibold">Caption (English) *</span>
                  <input
                    type="text"
                    value={newGalCapEn}
                    onChange={(e) => setNewGalCapEn(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-[#0F2942]/20 text-sm"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-semibold">Caption (Russian)</span>
                  <input
                    type="text"
                    value={newGalCapRu}
                    onChange={(e) => setNewGalCapRu(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-[#0F2942]/20 text-sm"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-semibold">Caption (Kyrgyz)</span>
                  <input
                    type="text"
                    value={newGalCapKg}
                    onChange={(e) => setNewGalCapKg(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-[#0F2942]/20 text-sm"
                  />
                </label>
              </div>
              <button
                type="button"
                onClick={handleAddGalleryItem}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0D7377] text-white text-xs font-semibold cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add & Save to Gallery</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {draft.gallery.map((item) => (
                <div
                  key={item.id}
                  className="bg-white border border-[#0F2942]/10 rounded-xl overflow-hidden flex flex-col justify-between"
                >
                  <div className="aspect-[4/3]">
                    <ResilientImage
                      src={item.imageUrl}
                      alt={item.caption[editLang]}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4 flex items-start justify-between gap-3">
                    <div className="text-xs text-[#0F2942]/80">{item.caption[editLang]}</div>
                    <button
                      type="button"
                      onClick={() =>
                        setDraft({
                          ...draft,
                          gallery: draft.gallery.filter((g) => g.id !== item.id),
                        })
                      }
                      aria-label="Remove photo"
                      className="text-red-700 hover:text-red-900 cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab: Customer Reviews */}
        {activeTab === 'reviews' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 bg-white border border-[#0F2942]/10 rounded-2xl p-6 space-y-4 h-fit">
              <h2 className="font-display text-xl font-semibold text-[#0F2942]">
                Add Authorized Customer Review
              </h2>
              <form onSubmit={handleAddReview} className="space-y-4">
                <label className="block space-y-1">
                  <span className="text-xs font-semibold">Customer Name *</span>
                  <input
                    type="text"
                    required
                    value={revName}
                    onChange={(e) => setRevName(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-[#0F2942]/20 text-sm"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-semibold">Country *</span>
                  <input
                    type="text"
                    required
                    value={revCountry}
                    onChange={(e) => setRevCountry(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-[#0F2942]/20 text-sm"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-semibold">Rating (1–5) *</span>
                  <select
                    value={revRating}
                    onChange={(e) => setRevRating(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-lg border border-[#0F2942]/20 text-sm"
                  >
                    {[5, 4, 3, 2, 1].map((n) => (
                      <option key={n} value={n}>
                        {n} / 5
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-semibold">Review Text *</span>
                  <textarea
                    rows={4}
                    required
                    value={revText}
                    onChange={(e) => setRevText(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-[#0F2942]/20 text-sm"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-semibold">Customer Photograph (Optional)</span>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={revPhoto}
                      onChange={(e) => setRevPhoto(e.target.value)}
                      placeholder="https://... or upload"
                      className="flex-1 px-3 py-2 rounded-lg border border-[#0F2942]/20 text-xs"
                    />
                    <label className="inline-flex items-center px-3 py-2 rounded-lg border border-[#0F2942]/20 text-xs font-semibold cursor-pointer">
                      <Upload className="w-3.5 h-3.5" />
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        className="hidden"
                        onChange={(e) => handlePhotoUpload(e, setRevPhoto)}
                      />
                    </label>
                  </div>
                </label>

                <label className="flex items-start gap-2.5 text-xs text-[#0F2942]/80 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={revAuthorized}
                    onChange={(e) => setRevAuthorized(e.target.checked)}
                    className="mt-0.5"
                  />
                  <span>
                    I confirm this review is authentic and the customer authorized publishing their
                    name and photo (if provided).
                  </span>
                </label>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-lg bg-[#0D7377] hover:bg-[#0A5C60] text-white text-xs font-semibold cursor-pointer"
                >
                  Publish Verified Review
                </button>
              </form>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {draft.reviews.length === 0 ? (
                <div className="bg-white border border-[#0F2942]/10 rounded-2xl p-8 text-sm text-[#0F2942]/70">
                  No reviews published yet. Add verified customer reviews on the left.
                </div>
              ) : (
                draft.reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="bg-white border border-[#0F2942]/10 rounded-2xl p-5 flex items-start justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="text-sm font-semibold text-[#0F2942]">
                        {rev.customerName} · {rev.country} · {rev.rating}/5
                      </div>
                      <p className="text-sm text-[#0F2942]/80">{rev.review}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteReview(rev.id)}
                      className="text-red-700 hover:text-red-900 cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Tab: Booking Requests & Inquiries */}
        {activeTab === 'requests' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h2 className="font-display text-xl font-semibold text-[#0F2942]">
                Booking Requests ({bookings.length})
              </h2>
              {bookings.length === 0 ? (
                <div className="bg-white border border-[#0F2942]/10 rounded-xl p-6 text-sm text-[#0F2942]/65">
                  No booking requests recorded yet.
                </div>
              ) : (
                bookings.map((b) => (
                  <div
                    key={b.id}
                    className="bg-white border border-[#0F2942]/10 rounded-xl p-5 space-y-2 text-xs"
                  >
                    <div className="flex items-center justify-between font-semibold text-sm text-[#0F2942]">
                      <span>
                        {b.fullName} ({b.country})
                      </span>
                      <span className="font-mono-tabular text-xs text-[#0D7377]">{b.id}</span>
                    </div>
                    <div className="text-[#0F2942]/75">
                      {b.arrivalDate} → {b.departureDate} · {b.guestsCount} guests · {b.destination}
                    </div>
                    <div className="text-[#0F2942]/75">
                      Pickup: {b.pickupLocation} · WhatsApp: {b.whatsappNumber}
                    </div>
                    {b.message && <p className="text-[#0F2942]/80 pt-1">{b.message}</p>}
                  </div>
                ))
              )}
            </div>

            <div className="space-y-4">
              <h2 className="font-display text-xl font-semibold text-[#0F2942]">
                Contact Inquiries ({inquiries.length})
              </h2>
              {inquiries.length === 0 ? (
                <div className="bg-white border border-[#0F2942]/10 rounded-xl p-6 text-sm text-[#0F2942]/65">
                  No contact inquiries recorded yet.
                </div>
              ) : (
                inquiries.map((inq) => (
                  <div
                    key={inq.id}
                    className="bg-white border border-[#0F2942]/10 rounded-xl p-5 space-y-2 text-xs"
                  >
                    <div className="flex items-center justify-between font-semibold text-sm text-[#0F2942]">
                      <span>{inq.name}</span>
                      <span className="font-mono-tabular text-xs text-[#0D7377]">{inq.id}</span>
                    </div>
                    <div className="text-[#0F2942]/75">{inq.emailOrWhatsapp}</div>
                    {inq.subject && <div className="font-semibold">{inq.subject}</div>}
                    <p className="text-[#0F2942]/80">{inq.message}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

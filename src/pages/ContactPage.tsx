import { useState } from 'react';
import type { FormEvent } from 'react';
import { CheckCircle2, Instagram, Languages, Mail, MapPin, MessageCircle } from 'lucide-react';
import { TRANSLATIONS } from '../i18n/translations.ts';
import type { Language, SiteContent } from '../types.ts';
import { buildWhatsappUrl } from '../utils/whatsapp.ts';

interface ContactPageProps {
  lang: Language;
  content: SiteContent;
}

export function ContactPage({ lang, content }: ContactPageProps) {
  const t = TRANSLATIONS[lang];
  const { contact } = content;
  const whatsappHref = buildWhatsappUrl(contact.whatsappLink, t.whatsapp.prefilledMessage);

  const [name, setName] = useState('');
  const [emailOrWhatsapp, setEmailOrWhatsapp] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!name.trim() || !emailOrWhatsapp.trim() || !message.trim()) {
      setErrorMsg(t.booking.validationError);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          emailOrWhatsapp: emailOrWhatsapp.trim(),
          subject: subject.trim(),
          message: message.trim(),
          websiteLanguage: lang,
        }),
      });
      if (!response.ok) {
        const err = (await response.json()) as { error?: string };
        setErrorMsg(err.error || t.booking.validationError);
        return;
      }
      setSent(true);
      setName('');
      setEmailOrWhatsapp('');
      setSubject('');
      setMessage('');
    } catch {
      setErrorMsg(t.booking.validationError);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="py-14 sm:py-20 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <header className="max-w-3xl space-y-3">
          <p className="text-xs font-semibold text-[#0D7377] tracking-wide">{t.contact.eyebrow}</p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#0F2942]">
            {t.contact.title}
          </h1>
          <p className="text-base text-[#0F2942]/75 leading-relaxed">{t.contact.subtitle}</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#0F2942]/10 rounded-2xl p-6 sm:p-8 space-y-5">
              <div>
                <div className="text-xs text-[#0F2942]/60 mb-1">{t.contact.brandLabel}</div>
                <div className="font-display text-2xl font-semibold text-[#0F2942]">
                  {contact.brandName}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#0D7377] shrink-0 mt-1" />
                <div>
                  <div className="text-xs text-[#0F2942]/60">{t.contact.serviceAreaLabel}</div>
                  <div className="text-sm font-semibold text-[#0F2942]">
                    {contact.serviceArea[lang]}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MessageCircle className="w-4 h-4 text-[#1F6E43] shrink-0 mt-1" />
                <div>
                  <div className="text-xs text-[#0F2942]/60">{t.contact.whatsappLabel}</div>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono-tabular text-sm font-semibold text-[#0D7377] hover:underline"
                  >
                    {contact.whatsappNumber}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Languages className="w-4 h-4 text-[#0D7377] shrink-0 mt-1" />
                <div>
                  <div className="text-xs text-[#0F2942]/60">{t.contact.spokenLanguagesLabel}</div>
                  <div className="text-sm text-[#0F2942]">{t.contact.spokenLanguagesValue}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#0D7377] shrink-0 mt-1" />
                <div>
                  <div className="text-xs text-[#0F2942]/60">{t.contact.emailLabel}</div>
                  {contact.email ? (
                    <a
                      href={`mailto:${contact.email}`}
                      className="text-sm font-medium text-[#0F2942] hover:text-[#0D7377]"
                    >
                      {contact.email}
                    </a>
                  ) : (
                    <span className="text-sm text-[#0F2942]/60">{t.contact.notProvidedYet}</span>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Instagram className="w-4 h-4 text-[#0D7377] shrink-0 mt-1" />
                <div>
                  <div className="text-xs text-[#0F2942]/60">{t.contact.instagramLabel}</div>
                  {contact.instagramHandle ? (
                    contact.instagramUrl ? (
                      <a
                        href={contact.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-[#0F2942] hover:text-[#0D7377]"
                      >
                        {contact.instagramHandle}
                      </a>
                    ) : (
                      <span className="text-sm font-medium text-[#0F2942]">
                        {contact.instagramHandle}
                      </span>
                    )
                  ) : (
                    <span className="text-sm text-[#0F2942]/60">{t.contact.notProvidedYet}</span>
                  )}
                </div>
              </div>

              <div className="pt-3 border-t border-[#0F2942]/10">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#1F6E43] hover:bg-[#185735] text-white text-sm font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t.contact.directWhatsappCta}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-[#0F2942]/10 rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="space-y-1">
                <h2 className="font-display text-2xl font-semibold text-[#0F2942]">
                  {t.contact.formTitle}
                </h2>
                <p className="text-sm text-[#0F2942]/75">{t.contact.formSubtitle}</p>
              </div>

              {sent && (
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-3 text-sm text-emerald-900">
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                  <span>{t.contact.sentSuccess}</span>
                </div>
              )}

              {errorMsg && (
                <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-800">
                  {errorMsg}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-[#0F2942]">
                    {t.contact.nameLabel}
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#0F2942]/20 bg-[#FAF9F6] text-sm focus:outline-none focus:border-[#0D7377]"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-[#0F2942]">
                    {t.contact.contactDetailLabel}
                  </span>
                  <input
                    type="text"
                    required
                    value={emailOrWhatsapp}
                    onChange={(e) => setEmailOrWhatsapp(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#0F2942]/20 bg-[#FAF9F6] text-sm focus:outline-none focus:border-[#0D7377]"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-[#0F2942]">
                    {t.contact.subjectLabel}
                  </span>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#0F2942]/20 bg-[#FAF9F6] text-sm focus:outline-none focus:border-[#0D7377]"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-[#0F2942]">
                    {t.contact.messageLabel}
                  </span>
                  <textarea
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#0F2942]/20 bg-[#FAF9F6] text-sm focus:outline-none focus:border-[#0D7377]"
                  />
                </label>

                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-3 rounded-lg bg-[#0F2942] hover:bg-[#193B5E] disabled:opacity-60 text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  {submitting ? t.contact.sending : t.contact.sendButton}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { ArrowRight, MapPin, MessageCircle } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage.tsx';
import { ALA_TOO_IMAGE_PATH } from '../defaultContent.ts';
import { TRANSLATIONS } from '../i18n/translations.ts';
import type { Language, SiteContent } from '../types.ts';
import { buildWhatsappUrl } from '../utils/whatsapp.ts';

interface AccommodationPageProps {
  lang: Language;
  content: SiteContent;
  onNavigate: (subPath: string) => void;
}

export function AccommodationPage({ lang, content, onNavigate }: AccommodationPageProps) {
  const t = TRANSLATIONS[lang];
  const whatsappHref = buildWhatsappUrl(content.contact.whatsappLink, t.whatsapp.prefilledMessage);

  return (
    <div className="py-14 sm:py-20 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
            <p className="text-xs font-semibold text-[#0D7377] tracking-wide">
              {t.accommodation.eyebrow}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#0F2942]">
              {t.accommodation.title}
            </h1>
            <p className="text-base text-[#0F2942]/75 leading-relaxed">
              {t.accommodation.subtitle}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('/book')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0D7377] hover:bg-[#0A5C60] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{t.accommodation.ctaButton}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#0F2942]/20 hover:border-[#0F2942] text-[#0F2942] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.hero.contactWhatsapp}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[320px] rounded-2xl overflow-hidden border border-[#0F2942]/10">
              <ResilientImage
                src={ALA_TOO_IMAGE_PATH}
                alt="Mountain accommodation in Kyrgyzstan"
                className="w-full h-full object-cover"
                fallbackTitle={t.accommodation.title}
              />
            </div>
          </div>
        </div>

        {/* How We Help */}
        <section className="space-y-8">
          <h2 className="font-display text-3xl font-semibold text-[#0F2942]">
            {t.accommodation.howWeHelpTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.accommodation.steps.map((step) => (
              <div
                key={step.num}
                className="bg-white border border-[#0F2942]/10 rounded-2xl p-6 sm:p-7 space-y-3"
              >
                <span className="font-mono-tabular text-xs font-semibold text-[#0D7377]">
                  {step.num}.
                </span>
                <h3 className="font-display text-xl font-semibold text-[#0F2942]">{step.title}</h3>
                <p className="text-sm text-[#0F2942]/75 leading-relaxed">{step.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Key Accommodation Areas */}
        <section className="space-y-8">
          <h2 className="font-display text-3xl font-semibold text-[#0F2942]">
            {t.accommodation.regionsTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.accommodation.regions.map((region) => (
              <div
                key={region.name}
                className="bg-[#F4F1EA] border border-[#0F2942]/10 rounded-2xl p-6 sm:p-7 space-y-2.5"
              >
                <div className="flex items-center gap-2 text-xs font-semibold text-[#0D7377]">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{region.options}</span>
                </div>
                <h3 className="font-display text-xl font-semibold text-[#0F2942]">{region.name}</h3>
                <p className="text-sm text-[#0F2942]/75 leading-relaxed">{region.note}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="bg-[#0F2942] text-white rounded-2xl p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold">
              {t.accommodation.ctaTitle}
            </h2>
            <p className="text-sm text-white/80 leading-relaxed">{t.accommodation.ctaBody}</p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/book')}
            className="px-6 py-3 rounded-lg bg-white text-[#0F2942] hover:bg-[#EDE8DD] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.accommodation.ctaButton}
          </button>
        </section>
      </div>
    </div>
  );
}

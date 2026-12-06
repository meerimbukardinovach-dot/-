import { CheckCircle2, Languages, MessageCircle, ShieldCheck } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage.tsx';
import { TRANSLATIONS } from '../i18n/translations.ts';
import type { Language, SiteContent } from '../types.ts';
import { buildWhatsappUrl } from '../utils/whatsapp.ts';

interface AboutPageProps {
  lang: Language;
  content: SiteContent;
  onNavigate: (subPath: string) => void;
}

export function AboutPage({ lang, content, onNavigate }: AboutPageProps) {
  const t = TRANSLATIONS[lang];
  const { guide, contact } = content;
  const whatsappHref = buildWhatsappUrl(contact.whatsappLink, t.whatsapp.prefilledMessage);

  return (
    <div className="py-14 sm:py-20 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-5">
            <div className="h-full min-h-[380px] rounded-2xl overflow-hidden border border-[#0F2942]/10 bg-white">
              <ResilientImage
                src={guide.photoUrl}
                alt={guide.fullName}
                className="w-full h-full object-cover"
                fallbackTitle={guide.fullName}
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#0D7377] tracking-wide">
                {t.about.eyebrow}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#0F2942]">
                {guide.headline[lang]}
              </h1>
              <p className="text-base font-semibold text-[#0F2942]/80">
                {guide.fullName}
                <span aria-hidden="true"> · </span>
                <span className="font-normal text-[#0F2942]/70">{contact.serviceArea[lang]}</span>
              </p>
            </div>

            <div className="text-base text-[#0F2942]/80 leading-relaxed whitespace-pre-line">
              {guide.bio[lang]}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('/book')}
                className="px-6 py-3 rounded-lg bg-[#0D7377] hover:bg-[#0A5C60] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.about.planWithGuide}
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
        </div>

        {/* Languages, Experience, Expertise, Transport Clarity */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-[#0F2942]/10 rounded-2xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5 text-[#0D7377]">
              <Languages className="w-5 h-5" />
              <h2 className="font-display text-2xl font-semibold text-[#0F2942]">
                {t.about.spokenLanguagesTitle}
              </h2>
            </div>
            <ul className="space-y-2 text-sm font-semibold text-[#0F2942]">
              {guide.spokenLanguages[lang].map((langItem, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2D5A3C] shrink-0" />
                  <span>{langItem}</span>
                </li>
              ))}
            </ul>
            <div className="pt-3 border-t border-[#0F2942]/10 space-y-1">
              <h3 className="text-xs font-semibold text-[#0F2942]/70">
                {t.about.languageTransparencyTitle}
              </h3>
              <p className="text-sm text-[#0F2942]/75 leading-relaxed">
                {t.about.languageTransparencyBody}
              </p>
            </div>
          </div>

          <div className="bg-white border border-[#0F2942]/10 rounded-2xl p-6 sm:p-8 space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#0F2942]">
              {t.about.expertiseTitle}
            </h2>
            <ul className="space-y-2.5 text-sm text-[#0F2942]/80">
              {guide.expertise[lang].map((exp, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="font-mono-tabular text-xs font-semibold text-[#0D7377] pt-0.5">
                    0{idx + 1}.
                  </span>
                  <span>{exp}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#F4F1EA] border border-[#0F2942]/10 rounded-2xl p-6 sm:p-8 space-y-2">
            <h2 className="font-display text-xl font-semibold text-[#0F2942]">
              {t.about.experienceTitle}
            </h2>
            <p className="text-sm text-[#0F2942]/80 leading-relaxed">{guide.experience[lang]}</p>
          </div>

          <div className="bg-[#F4F1EA] border border-[#0F2942]/10 rounded-2xl p-6 sm:p-8 space-y-2">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#0D7377]" />
              <h2 className="font-display text-xl font-semibold text-[#0F2942]">
                {t.about.transportPolicyTitle}
              </h2>
            </div>
            <p className="text-sm text-[#0F2942]/80 leading-relaxed">
              {t.about.transportPolicyBody}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

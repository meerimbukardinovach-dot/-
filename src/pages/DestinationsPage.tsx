import { ArrowRight } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage.tsx';
import { TRANSLATIONS } from '../i18n/translations.ts';
import type { Language, SiteContent } from '../types.ts';

interface DestinationsPageProps {
  lang: Language;
  content: SiteContent;
  onNavigate: (subPath: string) => void;
  onBookDestination: (destinationName: string) => void;
}

export function DestinationsPage({
  lang,
  content,
  onNavigate,
  onBookDestination,
}: DestinationsPageProps) {
  const t = TRANSLATIONS[lang];

  return (
    <div className="py-14 sm:py-20 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <header className="max-w-3xl space-y-3">
          <p className="text-xs font-semibold text-[#0D7377] tracking-wide">
            {t.destinations.eyebrow}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#0F2942]">
            {t.destinations.title}
          </h1>
          <p className="text-base text-[#0F2942]/75 leading-relaxed">
            {t.destinations.subtitle}
          </p>
        </header>

        <div className="space-y-10">
          {content.destinations.map((dest, idx) => (
            <article
              key={dest.id}
              className="bg-white border border-[#0F2942]/10 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
            >
              <div
                className={`lg:col-span-6 aspect-[4/3] lg:aspect-auto ${
                  idx % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <ResilientImage
                  src={dest.heroImage}
                  alt={dest.title[lang]}
                  className="w-full h-full object-cover"
                  fallbackTitle={dest.title[lang]}
                />
              </div>

              <div
                className={`lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between gap-6 ${
                  idx % 2 === 1 ? 'lg:order-1' : ''
                }`}
              >
                <div className="space-y-4">
                  <div className="text-xs font-semibold text-[#0D7377]">
                    {dest.seasonTag[lang]}
                  </div>
                  <h2 className="font-display text-3xl font-semibold text-[#0F2942]">
                    {dest.title[lang]}
                  </h2>
                  <p className="text-sm font-medium text-[#0F2942]/70">{dest.subtitle[lang]}</p>
                  <p className="text-sm text-[#0F2942]/80 leading-relaxed">
                    {dest.description[lang]}
                  </p>

                  <div className="pt-2 space-y-1.5">
                    <div className="text-xs font-semibold text-[#0F2942]/60">
                      {t.destinations.excursionsTitle}
                    </div>
                    <ul className="space-y-1 text-sm text-[#0F2942]/80 list-disc list-inside">
                      {dest.excursions[lang].slice(0, 3).map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-5 border-t border-[#0F2942]/10 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-4 text-xs">
                    <div>
                      <span className="text-[#0F2942]/60">{t.destinations.durationLabel}: </span>
                      <span className="font-semibold text-[#0F2942]">{dest.duration[lang]}</span>
                    </div>
                    <div className="font-mono-tabular font-semibold text-[#0D7377]">
                      {dest.price[lang]}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={`/${lang}/destinations/${dest.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/destinations/${dest.slug}`);
                      }}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0F2942] hover:bg-[#193B5E] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>{t.destinations.viewDestination}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => onBookDestination(dest.title[lang])}
                      className="px-5 py-2.5 rounded-lg border border-[#0F2942]/20 hover:border-[#0D7377] text-[#0F2942] hover:text-[#0D7377] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {t.destinations.bookDestination}
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

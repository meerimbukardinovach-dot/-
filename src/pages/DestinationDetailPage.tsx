import { ArrowLeft, Car, Home, MapPin, MessageCircle } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage.tsx';
import { TRANSLATIONS } from '../i18n/translations.ts';
import type { DestinationItem, Language, SiteContent } from '../types.ts';
import { buildWhatsappUrl } from '../utils/whatsapp.ts';

interface DestinationDetailPageProps {
  lang: Language;
  content: SiteContent;
  destination: DestinationItem;
  onNavigate: (subPath: string) => void;
  onBookDestination: (destinationName: string) => void;
}

export function DestinationDetailPage({
  lang,
  content,
  destination,
  onNavigate,
  onBookDestination,
}: DestinationDetailPageProps) {
  const t = TRANSLATIONS[lang];
  const whatsappText = `${t.whatsapp.prefilledMessage} (${destination.title[lang]})`;
  const whatsappHref = buildWhatsappUrl(content.contact.whatsappLink, whatsappText);

  return (
    <div className="bg-[#FAF9F6]">
      {/* Destination Hero */}
      <section className="relative bg-[#0F2942] text-white">
        <div className="absolute inset-0">
          <ResilientImage
            src={destination.heroImage}
            alt={`${destination.title[lang]} — ${destination.subtitle[lang]}`}
            className="w-full h-full object-cover"
            fallbackTitle={destination.title[lang]}
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0F2942]/90 via-[#0F2942]/55 to-[#0F2942]/30"
            aria-hidden="true"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-6">
          <a
            href={`/${lang}/destinations`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/destinations');
            }}
            className="inline-flex items-center gap-2 text-xs font-semibold text-white/80 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.destinations.backToDestinations}</span>
          </a>

          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-semibold text-[#67E8F9] tracking-wide">
              {destination.seasonTag[lang]}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-white">
              {destination.title[lang]}
            </h1>
            <p className="text-base sm:text-lg text-white/85 leading-relaxed">
              {destination.subtitle[lang]}
            </p>
          </div>
        </div>
      </section>

      {/* Key Info Bar */}
      <section className="bg-white border-b border-[#0F2942]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div>
            <div className="text-xs text-[#0F2942]/60 mb-1">{t.destinations.durationLabel}</div>
            <div className="text-sm font-semibold text-[#0F2942]">{destination.duration[lang]}</div>
          </div>
          <div>
            <div className="text-xs text-[#0F2942]/60 mb-1">{t.destinations.priceLabel}</div>
            <div className="font-mono-tabular text-sm font-semibold text-[#0D7377]">
              {destination.price[lang]}
            </div>
          </div>
          <div className="flex flex-wrap items-center sm:justify-end gap-3">
            <button
              type="button"
              onClick={() => onBookDestination(destination.title[lang])}
              className="px-5 py-2.5 rounded-lg bg-[#0D7377] hover:bg-[#0A5C60] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.destinations.bookDestination}
            </button>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#0F2942]/20 hover:border-[#0F2942] text-xs font-semibold text-[#0F2942] transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>{t.destinations.askWhatsapp}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-10">
            <div className="space-y-4">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F2942]">
                {destination.title[lang]}
              </h2>
              <p className="text-base text-[#0F2942]/80 leading-relaxed">
                {destination.description[lang]}
              </p>
            </div>

            <div className="bg-white border border-[#0F2942]/10 rounded-2xl p-6 sm:p-8 space-y-4">
              <h3 className="font-display text-xl font-semibold text-[#0F2942]">
                {t.destinations.excursionsTitle}
              </h3>
              <ul className="space-y-3 text-sm sm:text-base text-[#0F2942]/80">
                {destination.excursions[lang].map((exc, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="font-mono-tabular text-xs font-semibold text-[#0D7377] pt-1">
                      0{i + 1}.
                    </span>
                    <span>{exc}</span>
                  </li>
                ))}
              </ul>
            </div>

            {destination.slug === 'issyk-kul-nature-tours' && (
              <div className="space-y-5">
                <h3 className="font-display text-2xl font-semibold text-[#0F2942]">
                  {t.destinations.issykKulTownsTitle}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {t.destinations.issykKulTowns.map((town) => (
                    <div
                      key={town.name}
                      className="bg-white border border-[#0F2942]/10 rounded-xl p-5 space-y-1.5"
                    >
                      <div className="flex items-center gap-2 text-xs font-medium text-[#0D7377]">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>{town.role}</span>
                      </div>
                      <h4 className="font-display text-lg font-semibold text-[#0F2942]">
                        {town.name}
                      </h4>
                      <p className="text-sm text-[#0F2942]/75 leading-relaxed">{town.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-4">
              <h3 className="font-display text-xl font-semibold text-[#0F2942]">
                {t.destinations.highlightsTitle}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {destination.highlights.map((hl) => (
                  <div
                    key={hl.id}
                    className="bg-[#F4F1EA] border border-[#0F2942]/10 rounded-xl p-5 space-y-1.5"
                  >
                    <h4 className="text-sm font-semibold text-[#0F2942]">{hl.name[lang]}</h4>
                    <p className="text-sm text-[#0F2942]/75 leading-relaxed">{hl.summary[lang]}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sidebar Details */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-[#0F2942]/10 rounded-2xl p-6 space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#0F2942]">
                <Car className="w-4 h-4 text-[#0D7377]" />
                <h3>{t.destinations.transportTitle}</h3>
              </div>
              <p className="text-sm text-[#0F2942]/75 leading-relaxed">
                {destination.transportArrangement[lang]}
              </p>
            </div>

            <div className="bg-white border border-[#0F2942]/10 rounded-2xl p-6 space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#0F2942]">
                <Home className="w-4 h-4 text-[#2D5A3C]" />
                <h3>{t.destinations.accommodationTitle}</h3>
              </div>
              <p className="text-sm text-[#0F2942]/75 leading-relaxed">
                {destination.accommodationNote[lang]}
              </p>
            </div>

            <div className="bg-[#F4F1EA] border border-[#0F2942]/10 rounded-2xl p-6 space-y-3">
              <h3 className="text-sm font-semibold text-[#0F2942]">
                {t.destinations.resortInfoTitle}
              </h3>
              <p className="text-sm text-[#0F2942]/75 leading-relaxed">
                {destination.resortOrRegionInfo[lang]}
              </p>
              <p className="text-xs text-[#0F2942]/60 pt-2 border-t border-[#0F2942]/10 leading-relaxed">
                {t.destinations.noFakeHoursNote}
              </p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

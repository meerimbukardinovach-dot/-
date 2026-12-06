import { useState } from 'react';
import { Check, MessageCircle } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage.tsx';
import { TRANSLATIONS } from '../i18n/translations.ts';
import type { Language, SiteContent } from '../types.ts';
import { buildWhatsappUrl } from '../utils/whatsapp.ts';

interface ToursPageProps {
  lang: Language;
  content: SiteContent;
  onBookTour: (destinationOrTour: string) => void;
}

export function ToursPage({ lang, content, onBookTour }: ToursPageProps) {
  const t = TRANSLATIONS[lang];
  const [filterSlug, setFilterSlug] = useState<string>('all');
  const [payingTourId, setPayingTourId] = useState<string | null>(null);

  // "Book" goes straight to the Stripe deposit checkout; falls back to the booking form.
  const handleBook = async (tourId: string, tourTitle: string) => {
    setPayingTourId(tourId);
    try {
      const response = await fetch('/api/checkout/tour', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tourId, lang }),
      });
      const data = (await response.json()) as { checkoutUrl?: string };
      if (response.ok && data.checkoutUrl) {
        window.location.href = data.checkoutUrl;
        return;
      }
    } catch {
      // fall through to the booking form
    }
    setPayingTourId(null);
    onBookTour(tourTitle);
  };

  const filteredTours =
    filterSlug === 'all'
      ? content.tours
      : content.tours.filter((tour) => tour.destinationSlug === filterSlug);

  return (
    <div className="py-14 sm:py-20 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <header className="max-w-3xl space-y-3">
          <p className="text-xs font-semibold text-[#0D7377] tracking-wide">{t.tours.eyebrow}</p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#0F2942]">
            {t.tours.title}
          </h1>
          <p className="text-base text-[#0F2942]/75 leading-relaxed">{t.tours.subtitle}</p>
        </header>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center gap-2 p-1.5 bg-[#EDE8DD] rounded-xl w-fit">
          <button
            type="button"
            onClick={() => setFilterSlug('all')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              filterSlug === 'all'
                ? 'bg-[#0F2942] text-white'
                : 'text-[#0F2942]/75 hover:text-[#0F2942]'
            }`}
          >
            {t.tours.filterAll}
          </button>
          {content.destinations.map((dest) => (
            <button
              key={dest.slug}
              type="button"
              onClick={() => setFilterSlug(dest.slug)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filterSlug === dest.slug
                  ? 'bg-[#0F2942] text-white'
                  : 'text-[#0F2942]/75 hover:text-[#0F2942]'
              }`}
            >
              {dest.title[lang]}
            </button>
          ))}
        </div>

        {/* Tour Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredTours.map((tour) => {
            const waHref = buildWhatsappUrl(
              content.contact.whatsappLink,
              `${t.whatsapp.prefilledMessage} (${tour.title[lang]})`,
            );
            return (
              <article
                key={tour.id}
                className="bg-white border border-[#0F2942]/10 rounded-2xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden">
                    <ResilientImage
                      src={tour.imageUrl}
                      alt={tour.title[lang]}
                      className="w-full h-full object-cover"
                      fallbackTitle={tour.title[lang]}
                    />
                  </div>
                  <div className="p-6 sm:p-8 space-y-4">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#0D7377] font-medium">
                      <span>{tour.season[lang]}</span>
                      <span className="font-mono-tabular text-[#0F2942]/70">
                        {tour.duration[lang]}
                      </span>
                    </div>

                    <h2 className="font-display text-2xl font-semibold text-[#0F2942]">
                      {tour.title[lang]}
                    </h2>
                    <p className="text-sm text-[#0F2942]/75 leading-relaxed">
                      {tour.summary[lang]}
                    </p>

                    <div className="pt-2 space-y-2">
                      <div className="text-xs font-semibold text-[#0F2942]/60">
                        {t.tours.includedTitle}
                      </div>
                      <ul className="space-y-1.5">
                        {tour.includedServices[lang].map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-[#0F2942]/80">
                            <Check className="w-4 h-4 text-[#2D5A3C] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <p className="text-xs text-[#0F2942]/65 bg-[#FAF9F6] border border-[#0F2942]/10 rounded-lg p-3">
                      {tour.transportDisclosure[lang]}
                    </p>
                  </div>
                </div>

                <div className="px-6 sm:px-8 py-5 bg-[#F4F1EA]/60 border-t border-[#0F2942]/10 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="text-xs text-[#0F2942]/60">{t.tours.priceLabel}</div>
                    <div className="font-mono-tabular text-sm font-semibold text-[#0F2942]">
                      {tour.price[lang]}
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleBook(tour.id, tour.title[lang])}
                      disabled={payingTourId !== null}
                      className="px-4 py-2 rounded-lg bg-[#0D7377] hover:bg-[#0A5C60] disabled:opacity-60 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {payingTourId === tour.id ? '…' : t.tours.requestTour}
                    </button>
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t.hero.contactWhatsapp}
                      className="p-2 rounded-lg border border-[#0F2942]/15 bg-white hover:border-[#0D7377] text-[#0F2942] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}

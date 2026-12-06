import { MessageCircle, Star } from 'lucide-react';
import { TRANSLATIONS } from '../i18n/translations.ts';
import type { ContactSettings, CustomerReview, Language } from '../types.ts';
import { buildWhatsappUrl } from '../utils/whatsapp.ts';
import { ResilientImage } from './ResilientImage.tsx';

interface ReviewsSectionProps {
  lang: Language;
  reviews: CustomerReview[];
  contact: ContactSettings;
}

export function ReviewsSection({ lang, reviews, contact }: ReviewsSectionProps) {
  const t = TRANSLATIONS[lang];
  const whatsappHref = buildWhatsappUrl(contact.whatsappLink, t.whatsapp.prefilledMessage);

  return (
    <section className="py-16 sm:py-20 bg-[#F4F1EA] border-t border-[#0F2942]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold text-[#0D7377] tracking-wide mb-2">
            {t.reviews.eyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F2942] mb-3">
            {t.reviews.title}
          </h2>
          <p className="text-sm sm:text-base text-[#0F2942]/75 leading-relaxed">
            {t.reviews.subtitle}
          </p>
        </div>

        {reviews.length === 0 ? (
          <div className="bg-white border border-[#0F2942]/10 rounded-2xl p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <h3 className="font-display text-xl font-semibold text-[#0F2942]">
                {t.reviews.emptyTitle}
              </h3>
              <p className="text-sm text-[#0F2942]/75 leading-relaxed">{t.reviews.emptyBody}</p>
            </div>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0D7377] hover:bg-[#0A5C60] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{t.reviews.emptyCta}</span>
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((rev) => (
              <article
                key={rev.id}
                className="bg-white border border-[#0F2942]/10 rounded-2xl p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1" aria-label={`${rev.rating} out of 5 stars`}>
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          className={`w-4 h-4 ${
                            idx < rev.rating
                              ? 'fill-[#D97706] text-[#D97706]'
                              : 'text-[#0F2942]/20'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="font-mono-tabular text-xs text-[#0F2942]/55">
                      {rev.rating}.0 / 5.0
                    </span>
                  </div>
                  <p className="text-sm text-[#0F2942]/85 leading-relaxed">“{rev.review}”</p>
                </div>

                <div className="pt-4 border-t border-[#0F2942]/10 flex items-center gap-3">
                  {rev.authorized && rev.photoUrl && (
                    <ResilientImage
                      src={rev.photoUrl}
                      alt={rev.customerName}
                      className="w-11 h-11 rounded-full object-cover shrink-0 border border-[#0F2942]/10"
                    />
                  )}
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[#0F2942] truncate">
                      {rev.customerName}
                    </div>
                    <div className="text-xs text-[#0F2942]/65 flex items-center gap-1.5">
                      <span>{rev.country}</span>
                      <span aria-hidden="true">·</span>
                      <span>{t.reviews.verifiedLabel}</span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

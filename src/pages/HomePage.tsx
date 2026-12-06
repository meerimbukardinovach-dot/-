import { ArrowRight, CheckCircle2, MessageCircle, ShieldCheck } from 'lucide-react';
import { ReviewsSection } from '../components/ReviewsSection.tsx';
import { ResilientImage } from '../components/ResilientImage.tsx';
import { HERO_IMAGE_PATH } from '../defaultContent.ts';
import { TRANSLATIONS } from '../i18n/translations.ts';
import type { Language, SiteContent } from '../types.ts';
import { buildWhatsappUrl } from '../utils/whatsapp.ts';

interface HomePageProps {
  lang: Language;
  content: SiteContent;
  onNavigate: (subPath: string) => void;
  onBookDestination: (destinationName: string) => void;
}

export function HomePage({ lang, content, onNavigate, onBookDestination }: HomePageProps) {
  const t = TRANSLATIONS[lang];
  const whatsappHref = buildWhatsappUrl(content.contact.whatsappLink, t.whatsapp.prefilledMessage);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-[#0F2942] text-white overflow-hidden">
        <div className="absolute inset-0">
          <ResilientImage
            src={HERO_IMAGE_PATH}
            alt="Panoramic view of Lake Issyk-Kul surrounded by the Tian Shan mountains in Kyrgyzstan"
            className="w-full h-full object-cover object-center"
            fallbackTitle="DISCOVER ISSYK-KUL"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0F2942]/90 via-[#0F2942]/65 to-[#0F2942]/30"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0F2942]/80 via-transparent to-transparent"
            aria-hidden="true"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
          <div className="max-w-3xl space-y-6">
            <p className="text-xs sm:text-sm font-semibold text-[#67E8F9] tracking-wide">
              {t.hero.locationNote}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.08] tracking-tight text-white">
              {t.hero.headline}
            </h1>
            <p className="text-base sm:text-lg text-white/90 leading-relaxed max-w-2xl">
              {t.hero.subtitle}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('/tours')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0D7377] hover:bg-[#0A5C60] text-white text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{t.hero.exploreTours}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('/book')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white text-[#0F2942] hover:bg-[#EDE8DD] text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{t.hero.planTrip}</span>
              </button>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-white/35 bg-white/10 hover:bg-white/20 text-white text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.hero.contactWhatsapp}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Column Trust & Clarity Strip directly below Hero */}
      <section className="bg-[#FAF9F6] border-b border-[#0F2942]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="space-y-1">
              <div className="text-xs font-medium text-[#0F2942]/60">
                {t.hero.trustLanguagesLabel}
              </div>
              <div className="text-sm font-semibold text-[#0F2942]">
                {t.hero.trustLanguagesValue}
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-xs font-medium text-[#0F2942]/60">
                {t.hero.trustTransportLabel}
              </div>
              <div className="text-sm font-semibold text-[#0F2942]">
                {t.hero.trustTransportValue}
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-xs font-medium text-[#0F2942]/60">
                {t.hero.trustAreaLabel}
              </div>
              <div className="text-sm font-semibold text-[#0F2942]">
                {t.hero.trustAreaValue}
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-xs font-medium text-[#0F2942]/60">
                {t.hero.trustBookingLabel}
              </div>
              <div className="text-sm font-semibold text-[#0D7377]">
                {t.hero.trustBookingValue}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curated Destinations Showcase */}
      <section className="py-16 sm:py-24 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold text-[#0D7377] tracking-wide">
                {t.destinations.eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F2942]">
                {t.destinations.title}
              </h2>
              <p className="text-sm sm:text-base text-[#0F2942]/75 leading-relaxed">
                {t.destinations.subtitle}
              </p>
            </div>
            <a
              href={`/${lang}/destinations`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/destinations');
              }}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0D7377] hover:text-[#0F2942] transition-colors whitespace-nowrap shrink-0"
            >
              <span>{t.destinations.allDestinations}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {content.destinations.map((dest, idx) => {
              const isPrimary = idx === 2;
              return (
                <article
                  key={dest.id}
                  className={`${
                    isPrimary ? 'lg:col-span-12' : 'lg:col-span-6'
                  } bg-white border border-[#0F2942]/10 rounded-2xl overflow-hidden flex flex-col ${
                    isPrimary ? 'lg:grid lg:grid-cols-12' : ''
                  }`}
                >
                  <div className={`${isPrimary ? 'lg:col-span-7' : ''} aspect-[4/3] overflow-hidden`}>
                    <ResilientImage
                      src={dest.heroImage}
                      alt={`${dest.title[lang]} — ${dest.subtitle[lang]}`}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                      fallbackTitle={dest.title[lang]}
                    />
                  </div>
                  <div
                    className={`${
                      isPrimary ? 'lg:col-span-5' : ''
                    } p-6 sm:p-8 flex flex-col justify-between gap-6`}
                  >
                    <div className="space-y-3">
                      <div className="text-xs font-medium text-[#0D7377]">
                        {dest.seasonTag[lang]}
                      </div>
                      <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F2942]">
                        {dest.title[lang]}
                      </h3>
                      <p className="text-sm text-[#0F2942]/75 leading-relaxed">
                        {dest.description[lang]}
                      </p>
                    </div>

                    <div className="space-y-4 pt-4 border-t border-[#0F2942]/10">
                      <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#0F2942]/70">
                        <span>
                          {t.destinations.durationLabel}:{' '}
                          <strong className="text-[#0F2942] font-semibold">
                            {dest.duration[lang]}
                          </strong>
                        </span>
                        <span className="font-mono-tabular font-semibold text-[#0F2942]">
                          {dest.price[lang]}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <a
                          href={`/${lang}/destinations/${dest.slug}`}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(`/destinations/${dest.slug}`);
                          }}
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0F2942] hover:bg-[#193B5E] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                        >
                          <span>{t.destinations.viewDestination}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </a>
                        <button
                          type="button"
                          onClick={() => onBookDestination(dest.title[lang])}
                          className="px-4 py-2 rounded-lg border border-[#0F2942]/20 hover:border-[#0D7377] text-[#0F2942] hover:text-[#0D7377] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          {t.destinations.bookDestination}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 sm:py-24 bg-[#F4F1EA] border-t border-[#0F2942]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 space-y-5">
              <p className="text-xs font-semibold text-[#0D7377] tracking-wide">
                {t.services.eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F2942]">
                {t.services.title}
              </h2>
              <p className="text-sm sm:text-base text-[#0F2942]/75 leading-relaxed">
                {t.services.intro}
              </p>

              <div className="pt-2 space-y-2 text-xs text-[#0F2942]/80">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2D5A3C] shrink-0" />
                  <span>{t.services.legendPersonal}</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#0D7377] shrink-0" />
                  <span>{t.services.legendPartner}</span>
                </div>
              </div>

              <div className="bg-white border border-[#0F2942]/10 rounded-xl p-5 space-y-2">
                <h3 className="text-sm font-semibold text-[#0F2942]">
                  {t.services.transportNoticeTitle}
                </h3>
                <p className="text-xs text-[#0F2942]/75 leading-relaxed">
                  {t.services.transportNoticeBody}
                </p>
              </div>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#0F2942]/10 bg-white border border-[#0F2942]/10 rounded-2xl">
              {t.services.items.map((service) => (
                <div
                  key={service.number}
                  className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                >
                  <div className="flex items-start gap-4 max-w-xl">
                    <span className="font-mono-tabular text-xs font-semibold text-[#0D7377] pt-1 shrink-0">
                      {service.number}.
                    </span>
                    <div className="space-y-1.5">
                      <h3 className="text-base sm:text-lg font-semibold text-[#0F2942]">
                        {service.title}
                      </h3>
                      <p className="text-sm text-[#0F2942]/75 leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>
                  <div className="text-xs font-medium text-[#0F2942]/70 sm:text-right shrink-0">
                    {service.deliveryLabel}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About the Guide Preview */}
      <section className="py-16 sm:py-24 bg-[#FAF9F6] border-t border-[#0F2942]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-5">
              <div className="h-full min-h-[340px] rounded-2xl overflow-hidden border border-[#0F2942]/10">
                <ResilientImage
                  src={content.guide.photoUrl}
                  alt={content.guide.fullName}
                  className="w-full h-full object-cover"
                  fallbackTitle={content.guide.fullName}
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#0D7377] tracking-wide">
                  {t.about.eyebrow}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F2942]">
                  {content.guide.headline[lang]}
                </h2>
                <p className="text-sm font-medium text-[#0F2942]/65">
                  {content.guide.fullName}
                  <span aria-hidden="true"> · </span>
                  {content.contact.serviceArea[lang]}
                </p>
              </div>

              <div className="space-y-3 text-sm sm:text-base text-[#0F2942]/80 leading-relaxed whitespace-pre-line">
                {content.guide.bio[lang]}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#0F2942]/10">
                <div>
                  <div className="text-xs font-semibold text-[#0F2942]/60 mb-1">
                    {t.about.spokenLanguagesTitle}
                  </div>
                  <div className="text-sm font-semibold text-[#0F2942]">
                    {content.guide.spokenLanguages[lang].join(' · ')}
                  </div>
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#0F2942]/60 mb-1">
                    {t.about.transportPolicyTitle}
                  </div>
                  <div className="text-xs text-[#0F2942]/75 leading-relaxed">
                    {t.about.transportPolicyBody}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={`/${lang}/about`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/about');
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0F2942] hover:bg-[#193B5E] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{t.nav.about}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('/book')}
                  className="px-5 py-2.5 rounded-lg bg-[#0D7377] hover:bg-[#0A5C60] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {t.hero.planTrip}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <ReviewsSection lang={lang} reviews={content.reviews} contact={content.contact} />

      {/* Bottom Conversion Banner */}
      <section className="py-16 bg-[#0F2942] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
              {t.booking.title}
            </h2>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed">
              {t.booking.confirmationNotice}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('/book')}
              className="px-6 py-3 rounded-lg bg-white text-[#0F2942] hover:bg-[#EDE8DD] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.hero.planTrip}
            </button>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0D7377] hover:bg-[#0A5C60] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{t.hero.contactWhatsapp}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

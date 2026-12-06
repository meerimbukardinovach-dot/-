import { useState } from 'react';
import type { ReactNode } from 'react';
import { Menu, MessageCircle, MessageSquare, X } from 'lucide-react';
import { TRANSLATIONS } from '../i18n/translations.ts';
import type { ContactSettings, Language } from '../types.ts';
import { buildWhatsappUrl } from '../utils/whatsapp.ts';
import { TravelChatbot } from './TravelChatbot.tsx';

interface LayoutProps {
  lang: Language;
  currentPath: string;
  contact: ContactSettings;
  onNavigate: (subPath: string) => void;
  onSwitchLanguage: (nextLang: Language) => void;
  children: ReactNode;
}

export function Layout({
  lang,
  currentPath,
  contact,
  onNavigate,
  onSwitchLanguage,
  children,
}: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const t = TRANSLATIONS[lang];
  const whatsappHref = buildWhatsappUrl(contact.whatsappLink, t.whatsapp.prefilledMessage);

  const navItems = [
    { label: t.nav.home, path: '' },
    { label: t.nav.about, path: '/about' },
    { label: t.nav.tours, path: '/tours' },
    { label: t.nav.destinations, path: '/destinations' },
    { label: t.nav.accommodation, path: '/accommodation' },
    { label: t.nav.gallery, path: '/gallery' },
    { label: t.nav.contact, path: '/contact' },
  ];

  const isActive = (itemPath: string) => {
    if (itemPath === '') return currentPath === '' || currentPath === '/';
    return currentPath === itemPath || currentPath.startsWith(`${itemPath}/`);
  };

  const handleLinkClick = (path: string) => {
    setMobileMenuOpen(false);
    onNavigate(path);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#0F2942]">
      <header className="sticky top-0 z-40 h-16 bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#0F2942]/10">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 xl:gap-8">
          <a
            href={`/${lang}`}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('');
            }}
            className="font-display text-base sm:text-lg xl:text-xl font-semibold tracking-tight text-[#0F2942] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D7377]"
          >
            {contact.brandName}
          </a>

          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-4 xl:gap-6">
            {navItems.map((item) => {
              const active = isActive(item.path);
              return (
                <a
                  key={item.path || 'home'}
                  href={`/${lang}${item.path}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.path);
                  }}
                  className={`text-[13px] xl:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b-2 ${
                    active
                      ? 'text-[#0D7377] border-[#0D7377]'
                      : 'text-[#0F2942]/75 border-transparent hover:text-[#0F2942] hover:border-[#0F2942]/25'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <div
              role="group"
              aria-label="Language switcher"
              className="hidden sm:flex items-center p-0.5 rounded-lg bg-[#EDE8DD] border border-[#0F2942]/10"
            >
              {(['en', 'ru', 'kg'] as Language[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onSwitchLanguage(code)}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    lang === code
                      ? 'bg-[#0F2942] text-white'
                      : 'text-[#0F2942]/75 hover:text-[#0F2942]'
                  }`}
                >
                  {code.toUpperCase()}
                </button>
              ))}
            </div>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0D7377] hover:bg-[#0A5C60] text-white text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D7377]"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>{t.nav.bookNow}</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? t.nav.close : t.nav.menu}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#0F2942]/15 text-[#0F2942] hover:bg-[#EDE8DD]/60 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-16 z-30 bg-[#FAF9F6] border-b border-[#0F2942]/15 shadow-lg px-4 py-5 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#0F2942]/10">
            <div className="flex items-center gap-1 p-1 rounded-lg bg-[#EDE8DD]">
              {(['en', 'ru', 'kg'] as Language[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => {
                    onSwitchLanguage(code);
                    setMobileMenuOpen(false);
                  }}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                    lang === code ? 'bg-[#0F2942] text-white' : 'text-[#0F2942]/80'
                  }`}
                >
                  {code.toUpperCase()}
                </button>
              ))}
            </div>
            <a
              href={`/${lang}/book`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/book');
              }}
              className="px-4 py-2 rounded-lg bg-[#0D7377] text-white text-xs font-semibold whitespace-nowrap shrink-0"
            >
              {t.hero.planTrip}
            </a>
          </div>

          <nav className="grid grid-cols-2 gap-2">
            {navItems.map((item) => (
              <a
                key={item.path || 'home-m'}
                href={`/${lang}${item.path}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.path);
                }}
                className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive(item.path)
                    ? 'bg-[#0D7377]/10 text-[#0D7377] font-semibold'
                    : 'text-[#0F2942]/85 hover:bg-[#EDE8DD]/50'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}

      <main className="flex-1">{children}</main>

      <footer className="bg-[#0F2942] text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
            <div className="md:col-span-5 space-y-4">
              <div className="font-display text-2xl font-semibold tracking-tight text-white">
                {contact.brandName}
              </div>
              <p className="text-sm text-white/80 leading-relaxed max-w-md">{t.brandTagline}</p>
              <p className="text-xs text-white/70 leading-relaxed max-w-md">
                {t.footer.transportDisclosure}
              </p>
              <p className="text-xs text-white/70 leading-relaxed max-w-md">
                {t.footer.languageDisclosure}
              </p>
            </div>

            <div className="md:col-span-2 space-y-3">
              <h3 className="text-xs font-semibold tracking-wide text-white/60">
                {t.footer.navigationTitle}
              </h3>
              <ul className="space-y-2 text-sm">
                {navItems.map((item) => (
                  <li key={`f-${item.path || 'home'}`}>
                    <a
                      href={`/${lang}${item.path}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(item.path);
                      }}
                      className="text-white/80 hover:text-white transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-2 space-y-3">
              <h3 className="text-xs font-semibold tracking-wide text-white/60">
                {t.footer.destinationsTitle}
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href={`/${lang}/destinations/karakol-ski-base`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick('/destinations/karakol-ski-base');
                    }}
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    Karakol Ski Base
                  </a>
                </li>
                <li>
                  <a
                    href={`/${lang}/destinations/ala-too-resort`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick('/destinations/ala-too-resort');
                    }}
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    Ala-Too Resort
                  </a>
                </li>
                <li>
                  <a
                    href={`/${lang}/destinations/issyk-kul-nature-tours`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick('/destinations/issyk-kul-nature-tours');
                    }}
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    Issyk-Kul Nature Tours
                  </a>
                </li>
                <li>
                  <a
                    href={`/${lang}/book`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick('/book');
                    }}
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    {t.hero.planTrip}
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h3 className="text-xs font-semibold tracking-wide text-white/60">
                {t.footer.contactTitle}
              </h3>
              <div className="space-y-2 text-sm text-white/80">
                <p>{contact.serviceArea[lang]}</p>
                <p>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono-tabular text-[#67E8F9] hover:text-white transition-colors"
                  >
                    WhatsApp: {contact.whatsappNumber}
                  </a>
                </p>
                {contact.email && (
                  <p>
                    <a href={`mailto:${contact.email}`} className="hover:text-white transition-colors">
                      {contact.email}
                    </a>
                  </p>
                )}
                {contact.instagramHandle && (
                  <p>
                    {contact.instagramUrl ? (
                      <a
                        href={contact.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-white transition-colors"
                      >
                        {contact.instagramHandle}
                      </a>
                    ) : (
                      <span>{contact.instagramHandle}</span>
                    )}
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/60">
            <p>
              © {new Date().getFullYear()} {contact.brandName}. {t.footer.copyright}
            </p>
            <a
              href={`/${lang}/owner`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/owner');
              }}
              className="text-white/70 hover:text-white underline underline-offset-4 transition-colors"
            >
              {t.footer.ownerStudioLink}
            </a>
          </div>
        </div>
      </footer>

      <TravelChatbot
        lang={lang}
        contact={contact}
        isOpen={chatOpen}
        onClose={() => setChatOpen(false)}
        onNavigate={onNavigate}
      />

      <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setChatOpen((v) => !v)}
          aria-expanded={chatOpen}
          aria-label={t.chatbot.title}
          className="inline-flex items-center gap-2 h-11 px-4 rounded-full bg-[#0F2942] hover:bg-[#193B5E] text-white shadow-lg border border-white/15 text-xs font-semibold transition-transform duration-150 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D7377] cursor-pointer"
        >
          <MessageSquare className="w-4 h-4 shrink-0 text-[#67E8F9]" />
          <span className="whitespace-nowrap">{t.chatbot.launcherLabel}</span>
        </button>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.hero.contactWhatsapp}
          className="inline-flex items-center gap-2 h-11 px-4 rounded-full bg-[#1F6E43] hover:bg-[#185735] text-white shadow-lg border border-white/15 text-xs font-semibold transition-transform duration-150 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D7377]"
        >
          <MessageCircle className="w-4 h-4 shrink-0" />
          <span className="whitespace-nowrap">{t.whatsapp.floatingLabel}</span>
        </a>
      </div>
    </div>
  );
}

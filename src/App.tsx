import { useCallback, useEffect, useState } from 'react';
import { Layout } from './components/Layout.tsx';
import { SeoHead } from './components/SeoHead.tsx';
import { DEFAULT_SITE_CONTENT } from './defaultContent.ts';
import { TRANSLATIONS } from './i18n/translations.ts';
import { AboutPage } from './pages/AboutPage.tsx';
import { AccommodationPage } from './pages/AccommodationPage.tsx';
import { BookingPage } from './pages/BookingPage.tsx';
import { ContactPage } from './pages/ContactPage.tsx';
import { DestinationDetailPage } from './pages/DestinationDetailPage.tsx';
import { DestinationsPage } from './pages/DestinationsPage.tsx';
import { GalleryPage } from './pages/GalleryPage.tsx';
import { HomePage } from './pages/HomePage.tsx';
import { OwnerStudioPage } from './pages/OwnerStudioPage.tsx';
import { ToursPage } from './pages/ToursPage.tsx';
import type { Language, SiteContent } from './types.ts';

function parseLocationPath(pathname: string): { lang: Language; subPath: string } {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const match = /^\/(en|ru|kg)(\/.*)?$/i.exec(clean);
  if (match) {
    const lang = match[1].toLowerCase() as Language;
    const sub = match[2] || '';
    return { lang, subPath: sub };
  }
  return { lang: 'en', subPath: clean === '/' ? '' : clean };
}

export default function App() {
  const initial = parseLocationPath(window.location.pathname);
  const [lang, setLang] = useState<Language>(initial.lang);
  const [subPath, setSubPath] = useState<string>(initial.subPath);
  const [content, setContent] = useState<SiteContent>(DEFAULT_SITE_CONTENT);
  const [preselectedDestination, setPreselectedDestination] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (window.location.pathname === '/') {
      window.history.replaceState({}, '', '/en');
    }

    const onPopState = () => {
      const parsed = parseLocationPath(window.location.pathname);
      setLang(parsed.lang);
      setSubPath(parsed.subPath);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    fetch('/api/content')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: SiteContent | null) => {
        if (data && data.guide && data.contact) {
          setContent(data);
        }
      })
      .catch(() => {
        // fallback to DEFAULT_SITE_CONTENT
      });
  }, []);

  const navigate = useCallback(
    (nextSubPath: string, nextLang: Language = lang) => {
      const normalizedSub = nextSubPath === '/' ? '' : nextSubPath;
      const targetUrl = `/${nextLang}${normalizedSub}`;
      if (window.location.pathname !== targetUrl) {
        window.history.pushState({}, '', targetUrl);
      }
      setLang(nextLang);
      setSubPath(normalizedSub);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [lang],
  );

  const switchLanguage = useCallback(
    (nextLang: Language) => {
      navigate(subPath, nextLang);
    },
    [navigate, subPath],
  );

  const handleBookDestination = useCallback(
    (destinationName: string) => {
      setPreselectedDestination(destinationName);
      navigate('/book');
    },
    [navigate],
  );

  const t = TRANSLATIONS[lang];

  const resolveSeoKey = (): string => {
    if (subPath === '' || subPath === '/') return 'home';
    if (subPath === '/about') return 'about';
    if (subPath === '/tours') return 'tours';
    if (subPath === '/destinations') return 'destinations';
    if (subPath === '/destinations/karakol-ski-base') return 'karakol';
    if (subPath === '/destinations/ala-too-resort') return 'alatoo';
    if (subPath === '/destinations/issyk-kul-nature-tours') return 'issykkul';
    if (subPath === '/accommodation') return 'accommodation';
    if (subPath === '/gallery') return 'gallery';
    if (subPath === '/contact') return 'contact';
    if (subPath === '/book') return 'book';
    return 'home';
  };

  const seoMeta = t.seo[resolveSeoKey()] || t.seo.home;

  const renderPage = () => {
    if (subPath === '' || subPath === '/') {
      return (
        <HomePage
          lang={lang}
          content={content}
          onNavigate={(p) => navigate(p)}
          onBookDestination={handleBookDestination}
        />
      );
    }
    if (subPath === '/about') {
      return <AboutPage lang={lang} content={content} onNavigate={(p) => navigate(p)} />;
    }
    if (subPath === '/tours') {
      return <ToursPage lang={lang} content={content} onBookTour={handleBookDestination} />;
    }
    if (subPath === '/destinations') {
      return (
        <DestinationsPage
          lang={lang}
          content={content}
          onNavigate={(p) => navigate(p)}
          onBookDestination={handleBookDestination}
        />
      );
    }
    if (subPath.startsWith('/destinations/')) {
      const slug = subPath.replace('/destinations/', '');
      const dest = content.destinations.find((d) => d.slug === slug);
      if (dest) {
        return (
          <DestinationDetailPage
            lang={lang}
            content={content}
            destination={dest}
            onNavigate={(p) => navigate(p)}
            onBookDestination={handleBookDestination}
          />
        );
      }
      return (
        <DestinationsPage
          lang={lang}
          content={content}
          onNavigate={(p) => navigate(p)}
          onBookDestination={handleBookDestination}
        />
      );
    }
    if (subPath === '/accommodation') {
      return <AccommodationPage lang={lang} content={content} onNavigate={(p) => navigate(p)} />;
    }
    if (subPath === '/gallery') {
      return <GalleryPage lang={lang} content={content} />;
    }
    if (subPath === '/contact') {
      return <ContactPage lang={lang} content={content} />;
    }
    if (subPath === '/book') {
      return (
        <BookingPage
          lang={lang}
          contact={content.contact}
          preselectedDestination={preselectedDestination}
        />
      );
    }
    if (subPath === '/owner') {
      return (
        <OwnerStudioPage
          lang={lang}
          content={content}
          onContentUpdated={(nextContent) => setContent(nextContent)}
        />
      );
    }
    return (
      <HomePage
        lang={lang}
        content={content}
        onNavigate={(p) => navigate(p)}
        onBookDestination={handleBookDestination}
      />
    );
  };

  return (
    <>
      <SeoHead
        lang={lang}
        title={seoMeta.title}
        description={seoMeta.description}
        routePath={subPath}
      />
      <Layout
        lang={lang}
        currentPath={subPath}
        contact={content.contact}
        onNavigate={(p) => navigate(p)}
        onSwitchLanguage={switchLanguage}
      >
        {renderPage()}
      </Layout>
    </>
  );
}

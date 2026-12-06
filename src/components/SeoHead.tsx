import { useEffect } from 'react';
import type { Language } from '../types.ts';

interface SeoHeadProps {
  lang: Language;
  title: string;
  description: string;
  routePath: string;
}

function upsertMeta(selector: string, attrName: 'name' | 'property', attrValue: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string, hreflang?: string) {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.head.querySelector<HTMLLinkElement>(selector);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (hreflang) {
      el.setAttribute('hreflang', hreflang);
    }
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function SeoHead({ lang, title, description, routePath }: SeoHeadProps) {
  useEffect(() => {
    document.title = title;
    document.documentElement.lang = lang === 'kg' ? 'ky' : lang;

    upsertMeta('meta[name="description"]', 'name', 'description', description);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    const origin = window.location.origin;
    const cleanSubpath = routePath === '/' ? '' : routePath;
    const canonical = `${origin}/${lang}${cleanSubpath}`;
    upsertLink('canonical', canonical);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonical);

    upsertLink('alternate', `${origin}/en${cleanSubpath}`, 'en');
    upsertLink('alternate', `${origin}/ru${cleanSubpath}`, 'ru');
    upsertLink('alternate', `${origin}/kg${cleanSubpath}`, 'ky');
    upsertLink('alternate', `${origin}/en${cleanSubpath}`, 'x-default');
  }, [lang, title, description, routePath]);

  return null;
}

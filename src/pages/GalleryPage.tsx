import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage.tsx';
import { TRANSLATIONS } from '../i18n/translations.ts';
import type { GalleryItem, Language, SiteContent } from '../types.ts';

interface GalleryPageProps {
  lang: Language;
  content: SiteContent;
}

type CategoryFilter = 'all' | GalleryItem['category'];

export function GalleryPage({ lang, content }: GalleryPageProps) {
  const t = TRANSLATIONS[lang];
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedItem(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const categories: { key: CategoryFilter; label: string }[] = [
    { key: 'all', label: t.gallery.categories.all },
    { key: 'lake', label: t.gallery.categories.lake },
    { key: 'mountains', label: t.gallery.categories.mountains },
    { key: 'resorts', label: t.gallery.categories.resorts },
    { key: 'culture', label: t.gallery.categories.culture },
    { key: 'winter', label: t.gallery.categories.winter },
    { key: 'summer', label: t.gallery.categories.summer },
  ];

  const items =
    activeCategory === 'all'
      ? content.gallery
      : content.gallery.filter((item) => item.category === activeCategory);

  return (
    <div className="py-14 sm:py-20 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <header className="max-w-3xl space-y-3">
          <p className="text-xs font-semibold text-[#0D7377] tracking-wide">{t.gallery.eyebrow}</p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#0F2942]">
            {t.gallery.title}
          </h1>
          <p className="text-base text-[#0F2942]/75 leading-relaxed">{t.gallery.subtitle}</p>
        </header>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#EDE8DD] rounded-xl w-fit">
          {categories.map((cat) => (
            <button
              key={cat.key}
              type="button"
              onClick={() => setActiveCategory(cat.key)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeCategory === cat.key
                  ? 'bg-[#0F2942] text-white'
                  : 'text-[#0F2942]/75 hover:text-[#0F2942]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Responsive Masonry/Bento Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedItem(item)}
              className={`group text-left bg-white border border-[#0F2942]/10 rounded-2xl overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer ${
                idx === 0 && activeCategory === 'all' ? 'sm:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div
                className={`${
                  idx === 0 && activeCategory === 'all' ? 'aspect-[16/9]' : 'aspect-[4/3]'
                } overflow-hidden`}
              >
                <ResilientImage
                  src={item.imageUrl}
                  alt={item.caption[lang]}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  fallbackTitle={item.location[lang]}
                />
              </div>
              <div className="p-5 space-y-1">
                <div className="text-xs font-medium text-[#0D7377]">{item.location[lang]}</div>
                <div className="text-sm font-medium text-[#0F2942] leading-snug">
                  {item.caption[lang]}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.caption[lang]}
          className="fixed inset-0 z-50 bg-[#0F2942]/95 flex items-center justify-center p-4 sm:p-8"
          onClick={() => setSelectedItem(null)}
        >
          <button
            type="button"
            onClick={() => setSelectedItem(null)}
            aria-label={t.gallery.closeLightbox}
            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div
            className="max-w-5xl w-full space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="rounded-xl overflow-hidden bg-black/30 max-h-[78vh] flex items-center justify-center">
              <ResilientImage
                src={selectedItem.imageUrl}
                alt={selectedItem.caption[lang]}
                className="max-h-[78vh] w-auto object-contain"
                fallbackTitle={selectedItem.location[lang]}
              />
            </div>
            <div className="text-white space-y-1">
              <div className="text-xs font-semibold text-[#67E8F9]">
                {selectedItem.location[lang]}
              </div>
              <p className="text-sm sm:text-base text-white/90">{selectedItem.caption[lang]}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

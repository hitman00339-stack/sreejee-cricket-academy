'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, PlayCircle, X } from 'lucide-react';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import type { GalleryItem } from '@/lib/types';

type CategoryFilter = 'all' | 'training' | 'match' | 'event' | 'hostel';

export default function GalleryClient({ items }: { items: GalleryItem[] }) {
  const { lang, t } = useLanguage();
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const filtered = filter === 'all' ? items : items.filter((item) => item.category === filter);

  // Sync mobile bottom dock visibility when bottom-sheet lightbox opens/closes
  useEffect(() => {
    if (activeIndex !== null) {
      document.body.dataset.sheetOpen = 'true';
    } else if (document.body.dataset.sheetOpen === 'true') {
      delete document.body.dataset.sheetOpen;
    }
    return () => {
      if (document.body.dataset.sheetOpen === 'true') delete document.body.dataset.sheetOpen;
    };
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') setActiveIndex((i) => (i === null ? null : (i + 1) % filtered.length));
      if (e.key === 'ArrowLeft')
        setActiveIndex((i) => (i === null ? null : (i - 1 + filtered.length) % filtered.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, filtered.length]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
    touchStartY.current = e.touches[0]?.clientY ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null || activeIndex === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const endY = e.changedTouches[0]?.clientY ?? touchStartY.current;
    const dx = endX - touchStartX.current;
    const dy = endY - touchStartY.current;

    if (dy > 80 && Math.abs(dx) < 60) {
      setActiveIndex(null);
    } else if (Math.abs(dx) > 55 && filtered.length > 1) {
      setActiveIndex(
        dx < 0
          ? (activeIndex + 1) % filtered.length
          : (activeIndex - 1 + filtered.length) % filtered.length
      );
    }
    touchStartX.current = null;
    touchStartY.current = null;
  };

  const categories: CategoryFilter[] = ['all', 'training', 'match', 'event', 'hostel'];

  return (
    <div className="bg-surface-canvas pb-20">
      <section className="bg-navy-900 py-14 text-white sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-cricket-orange">
            {t.nav.gallery}
          </span>
          <h1 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">{t.gallery.title}</h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">{t.gallery.sub}</p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-10">
        {/* Swiggy/Blinkit instant tactile filter chips */}
        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
          {categories.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setFilter(cat);
                  setActiveIndex(null);
                }}
                className={`pressable min-h-[42px] shrink-0 rounded-full px-5 text-xs font-extrabold uppercase tracking-wider transition-all duration-200 ${
                  active
                    ? 'bg-navy-900 text-white shadow-md scale-[1.02]'
                    : 'border border-slate-200/90 bg-white text-slate-700 hover:border-navy-300 hover:text-navy-900'
                }`}
              >
                {t.gallery.filters[cat]}
              </button>
            );
          })}
        </div>

        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item, idx) => {
            const caption = lang === 'hi' ? item.caption_hi || item.caption : item.caption;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="group card-surface pressable overflow-hidden text-left transition duration-200 hover:-translate-y-1 hover:shadow-card-hover"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-navy-900">
                  <img
                    src={item.thumbnail_url || item.url}
                    alt={caption}
                    loading="lazy"
                    decoding="async"
                    className={`h-full w-full object-cover transition duration-500 group-hover:scale-105 ${
                      item.url.includes('coach.jpg') ? 'object-[50%_26%]' : 'object-center'
                    }`}
                  />
                  {item.type === 'video' && (
                    <span className="absolute inset-0 flex items-center justify-center bg-navy-950/35">
                      <PlayCircle className="h-14 w-14 text-white drop-shadow" />
                    </span>
                  )}
                  <span className="absolute left-3 top-3 rounded-full bg-navy-950/75 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                    {t.gallery.filters[item.category]}
                  </span>
                </div>
                <div className="p-4">
                  <p className="text-sm font-bold text-navy-900">{caption}</p>
                </div>
              </button>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="card-surface mt-8 p-10 text-center text-sm text-slate-500">
            {lang === 'hi' ? 'इस श्रेणी में अभी कोई फ़ोटो उपलब्ध नहीं है।' : 'No items in this category yet.'}
          </div>
        )}
      </div>

      {/* Bottom-Sheet Lightbox on Mobile, Centered Dialog on Desktop */}
      {activeIndex !== null && filtered[activeIndex] && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-navy-950/85 backdrop-blur-sm sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveIndex(null)}
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            className="pressable absolute right-4 top-4 hidden rounded-full bg-white/15 p-2.5 text-white hover:bg-white/25 sm:inline-flex"
            aria-label="Close lightbox"
          >
            <X className="h-6 w-6" />
          </button>

          {filtered.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex((activeIndex - 1 + filtered.length) % filtered.length);
                }}
                className="pressable absolute left-4 top-1/2 hidden -translate-y-1/2 rounded-full bg-white/15 p-2.5 text-white hover:bg-white/25 sm:inline-flex"
                aria-label="Previous"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex((activeIndex + 1) % filtered.length);
                }}
                className="pressable absolute right-4 top-1/2 hidden -translate-y-1/2 rounded-full bg-white/15 p-2.5 text-white hover:bg-white/25 sm:inline-flex"
                aria-label="Next"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}

          <div
            className="sheet-scroll safe-bottom animate-sheet-up sm:animate-dialog-in max-h-[92dvh] w-full max-w-4xl overflow-y-auto rounded-t-3xl bg-navy-900 shadow-2xl sm:rounded-3xl"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {/* Mobile drag-handle header */}
            <div className="flex items-center justify-between px-4 pb-2 pt-3 sm:hidden">
              <span className="h-1.5 w-12" />
              <span className="h-1.5 w-12 rounded-full bg-white/30" aria-hidden="true" />
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                className="pressable inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="aspect-[4/3] w-full bg-navy-950 sm:aspect-auto sm:max-h-[72vh]">
              {filtered[activeIndex].type === 'video' ? (
                <video
                  src={filtered[activeIndex].url}
                  controls
                  autoPlay
                  className="h-full max-h-[72vh] w-full bg-black object-contain"
                />
              ) : (
                <img
                  src={filtered[activeIndex].url}
                  alt={lang === 'hi' ? filtered[activeIndex].caption_hi : filtered[activeIndex].caption}
                  className={`h-full max-h-[72vh] w-full object-contain ${
                    filtered[activeIndex].url.includes('coach.jpg') ? 'object-[50%_20%]' : 'object-center'
                  }`}
                />
              )}
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-white/10 px-5 py-4 text-white">
              <div className="min-w-0">
                <p className="truncate text-sm font-bold">
                  {lang === 'hi'
                    ? filtered[activeIndex].caption_hi || filtered[activeIndex].caption
                    : filtered[activeIndex].caption}
                </p>
                {filtered.length > 1 && (
                  <p className="mt-0.5 text-[11px] text-slate-400 sm:hidden">
                    {lang === 'hi' ? 'आगे-पीछे स्वाइप करें • बंद करने के लिए नीचे खींचें' : 'Swipe left/right • Swipe down to close'}
                  </p>
                )}
              </div>
              <div className="flex shrink-0 items-center gap-2">
                {filtered.length > 1 && (
                  <div className="flex gap-1.5 sm:hidden">
                    <button
                      type="button"
                      onClick={() => setActiveIndex((activeIndex - 1 + filtered.length) % filtered.length)}
                      className="pressable rounded-full bg-white/15 p-2 text-white"
                      aria-label="Previous"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveIndex((activeIndex + 1) % filtered.length)}
                      className="pressable rounded-full bg-white/15 p-2 text-white"
                      aria-label="Next"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
                <span className="tabular-nums text-xs font-semibold text-slate-300">
                  {activeIndex + 1} / {filtered.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

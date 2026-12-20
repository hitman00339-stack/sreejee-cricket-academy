'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, PlayCircle, X } from 'lucide-react';
import { Reveal, SmoothImage } from '@/components/motion/Reveal';
import { MaskedHeadline } from '@/components/motion/CricketMotion';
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
    <div className="bg-white pb-16">
      <section className="scroll-mt-20 border-b border-slate-200/80 bg-surface-canvas pb-8 pt-6 md:scroll-mt-28 md:pb-20 md:pt-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <MaskedHeadline
            as="h1"
            immediate
            lines={[t.gallery.title]}
            className="font-heading text-[28px] font-extrabold leading-[1.15] tracking-tight text-navy-900 sm:text-4xl md:text-5xl"
          />
          <p
            className="animate-hero-enter mt-2.5 line-clamp-2 max-w-2xl text-[15px] leading-relaxed text-slate-600 md:mt-3 md:line-clamp-none md:text-base"
            style={{ animationDelay: '80ms' }}
          >
            {t.gallery.sub}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 md:pt-10 lg:px-8">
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
                className={`min-h-[38px] shrink-0 rounded-full px-4 text-xs font-semibold transition-all duration-200 active:scale-[0.96] md:min-h-[42px] md:px-5 md:text-sm ${
                  active
                    ? 'bg-navy-900 text-white shadow-sm md:scale-[1.02]'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {t.gallery.filters[cat]}
              </button>
            );
          })}
        </div>

        <div key={filter} className="mt-5 grid grid-cols-2 gap-3 md:mt-8 md:grid-cols-3 md:gap-5">
          {filtered.map((item, idx) => {
            const caption = lang === 'hi' ? item.caption_hi || item.caption : item.caption;
            return (
              <Reveal key={item.id} variant="scale-in" delay={idx * 45}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="group block w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-white text-left shadow-sm transition duration-200 active:scale-[0.98] md:hover:-translate-y-1 md:hover:shadow-md"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-navy-900">
                    <SmoothImage
                      src={item.thumbnail_url || item.url}
                      alt={caption}
                      className={`h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:group-hover:scale-[1.06] ${
                        item.url.includes('coach.jpg') ? 'object-[50%_28%]' : 'object-center'
                      }`}
                    />
                    {/* Desktop-only hover gradient cue (keeps mobile photos completely unobstructed) */}
                    <div
                      className="pointer-events-none absolute inset-x-0 bottom-0 hidden translate-y-full bg-gradient-to-t from-navy-950/90 via-navy-950/45 to-transparent px-3 pb-2.5 pt-8 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] md:block md:group-hover:translate-y-0 md:group-focus-visible:translate-y-0"
                      aria-hidden="true"
                    >
                      <span className="text-xs font-bold tracking-wide text-amber-200">
                        {lang === 'hi' ? 'बड़ा देखें' : 'Tap to view'}
                      </span>
                    </div>
                    {item.type === 'video' && (
                      <span className="absolute inset-0 flex items-center justify-center bg-navy-950/35">
                        <PlayCircle className="h-10 w-10 text-white md:h-12 md:w-12" />
                      </span>
                    )}
                  </div>
                  <p className="line-clamp-2 px-3 py-2.5 text-xs font-semibold leading-snug text-slate-800 md:px-3.5 md:py-3 md:text-sm">{caption}</p>
                </button>
              </Reveal>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="mt-8 rounded-2xl border border-slate-200/80 bg-surface-canvas p-10 text-center text-base text-slate-500">
            {lang === 'hi' ? 'इस श्रेणी में अभी कोई फ़ोटो नहीं है।' : 'No photos in this category yet.'}
          </div>
        )}
      </div>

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
            className="absolute right-4 top-4 hidden rounded-full bg-white/15 p-2.5 text-white hover:bg-white/25 sm:inline-flex"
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
                className="absolute left-4 top-1/2 hidden -translate-y-1/2 rounded-full bg-white/15 p-2.5 text-white hover:bg-white/25 sm:inline-flex"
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
                className="absolute right-4 top-1/2 hidden -translate-y-1/2 rounded-full bg-white/15 p-2.5 text-white hover:bg-white/25 sm:inline-flex"
                aria-label="Next"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}

          <div
            className="sheet-scroll safe-bottom animate-sheet-up sm:animate-dialog-in max-h-[92dvh] w-full max-w-4xl overflow-y-auto rounded-t-2xl bg-navy-900 shadow-2xl sm:rounded-2xl"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div className="flex items-center justify-between px-4 pb-2 pt-3 sm:hidden">
              <span className="h-1 w-9" />
              <span className="h-1 w-10 rounded-full bg-white/30" aria-hidden="true" />
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white"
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
              <p className="truncate text-sm font-semibold">
                {lang === 'hi'
                  ? filtered[activeIndex].caption_hi || filtered[activeIndex].caption
                  : filtered[activeIndex].caption}
              </p>
              <span className="shrink-0 tabular-nums text-sm text-slate-300">
                {activeIndex + 1} / {filtered.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

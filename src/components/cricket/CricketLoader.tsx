'use client';

import { Shield } from 'lucide-react';
import { CricketBallIcon } from './CricketAnimations';

interface CricketLoaderProps {
  size?: 'page' | 'compact';
  label?: string;
}

/**
 * Realistic, zero-dependency, GPU-accelerated cricket delivery loader (~1.1s loop).
 * Strictly animates `transform` and `opacity` for locked 60fps on low-end Android.
 * Respects `prefers-reduced-motion: reduce` with a static leather ball + soft shimmer.
 */
export default function CricketLoader({ size = 'page', label }: CricketLoaderProps) {
  if (size === 'compact') {
    return (
      <span
        className="inline-flex items-center gap-2.5"
        role="status"
        aria-live="polite"
        aria-label={label || 'Loading • लोड हो रहा है'}
      >
        <span className="relative flex h-5 w-5 items-center justify-center">
          <CricketBallIcon className="h-5 w-5 animate-seam-spin reduced-shimmer" />
        </span>
        <span className="text-xs font-extrabold tracking-wide">
          {label || 'Loading • लोड हो रहा है'}
        </span>
      </span>
    );
  }

  return (
    <div
      className="flex min-h-[72vh] w-full flex-col items-center justify-center bg-surface-canvas px-4 py-12"
      role="status"
      aria-live="polite"
      aria-label="Loading Sree Jee Cricket Academy • लोड हो रहा है"
    >
      <div className="relative w-full max-w-xs overflow-hidden rounded-3xl border border-slate-200/80 bg-white px-6 pb-7 pt-8 text-center shadow-card">
        {/* Stadium floodlight sweep */}
        <div
          className="animate-flood-sweep pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-amber-200/35 to-transparent"
          aria-hidden="true"
        />

        {/* Realistic pitch, trajectory, bounce dust ring & stumps stage */}
        <div className="relative mx-auto flex h-28 w-64 items-end justify-center overflow-hidden rounded-2xl bg-gradient-to-b from-navy-950 via-navy-900 to-emerald-950">
          {/* Subtle turf pitch strip */}
          <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-cricket-green/60 to-cricket-green/25" />
          <div className="absolute bottom-2 left-1/2 h-3.5 w-44 -translate-x-1/2 rounded-full bg-amber-100/20" />

          {/* Motion trail behind delivery */}
          <div
            className="animate-loader-trail absolute left-10 top-1/2 h-[2px] w-28 -translate-y-1 rounded-full bg-gradient-to-r from-transparent via-cricket-orange/75 to-amber-300"
            aria-hidden="true"
          />

          {/* Turf/dust impact ring at bounce spot */}
          <div
            className="animate-loader-dust pointer-events-none absolute bottom-3 left-[132px] h-5 w-8 rounded-full border-2 border-amber-200/80 bg-amber-100/20"
            aria-hidden="true"
          />

          {/* Flying rotating stitched leather cricket ball */}
          <div
            className="animate-loader-ball absolute left-1/2 top-1/2 -ml-3 -mt-3 motion-reduce:hidden"
            aria-hidden="true"
          >
            <CricketBallIcon className="h-6 w-6 drop-shadow-[0_4px_8px_rgba(249,115,22,0.55)]" />
          </div>

          {/* Reduced-motion static fallback ball */}
          <div className="reduced-shimmer absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 motion-reduce:block">
            <CricketBallIcon className="h-8 w-8" />
          </div>

          {/* Target stumps & bails reacting subtly */}
          <svg
            viewBox="0 0 40 52"
            className="animate-loader-stump absolute bottom-2 right-5 h-12 w-9"
            aria-hidden="true"
          >
            <rect x="6" y="10" width="4.5" height="38" rx="2.2" fill="#F8FAFC" />
            <rect x="17.5" y="10" width="4.5" height="38" rx="2.2" fill="#F8FAFC" />
            <rect x="29" y="10" width="4.5" height="38" rx="2.2" fill="#F8FAFC" />
            <rect
              x="4"
              y="6"
              width="16"
              height="3.5"
              rx="1.7"
              fill="#F97316"
              className="animate-loader-bail"
            />
            <rect
              x="20"
              y="6"
              width="16"
              height="3.5"
              rx="1.7"
              fill="#FACC15"
              className="animate-loader-bail"
              style={{ animationDelay: '0.04s' }}
            />
          </svg>
        </div>

        {/* Academy crest & bilingual loading copy */}
        <div className="mt-5 flex flex-col items-center">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-900 shadow-sm ring-2 ring-cricket-orange/30">
            <Shield className="h-5 w-5 text-cricket-orange" />
          </div>
          <p className="mt-3 font-heading text-sm font-extrabold tracking-tight text-navy-900">
            {label || 'Loading • लोड हो रहा है'}
          </p>
          <p className="mt-0.5 text-[11px] font-bold uppercase tracking-widest text-slate-400">
            Sree Jee Cricket Academy
          </p>
        </div>
      </div>
    </div>
  );
}

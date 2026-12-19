'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Lightweight red leather cricket ball SVG with authentic stitched white seam.
 */
export function CricketBallIcon({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="sj-ball-grad" cx="34%" cy="30%" r="68%">
          <stop offset="0%" stopColor="#EF4444" />
          <stop offset="55%" stopColor="#B91C1C" />
          <stop offset="100%" stopColor="#7F1D1D" />
        </radialGradient>
      </defs>
      <circle cx="32" cy="32" r="29" fill="url(#sj-ball-grad)" stroke="#FCA5A5" strokeWidth="1" strokeOpacity="0.4" />
      <path d="M12 16 Q32 32 52 48" stroke="#FFFFFF" strokeWidth="2.6" strokeDasharray="4 3" fill="none" strokeLinecap="round" />
      <path d="M16 12 Q36 28 56 44" stroke="#FEF2F2" strokeWidth="1.2" strokeDasharray="3 4" fill="none" strokeLinecap="round" opacity="0.7" />
      <path d="M8 20 Q28 36 48 52" stroke="#FEF2F2" strokeWidth="1.2" strokeDasharray="3 4" fill="none" strokeLinecap="round" opacity="0.7" />
      <ellipse cx="22" cy="19" rx="7" ry="4" fill="#FFFFFF" opacity="0.18" transform="rotate(-28 22 19)" />
    </svg>
  );
}

/**
 * Subtle animated stumps + flying bail motif used as a crisp cricket badge or divider.
 */
export function AnimatedStumps({ className = 'h-10 w-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      {/* Three wickets */}
      <rect x="18" y="18" width="5" height="38" rx="2.5" fill="#F8FAFC" />
      <rect x="30" y="18" width="5" height="38" rx="2.5" fill="#F8FAFC" />
      <rect x="42" y="18" width="5" height="38" rx="2.5" fill="#F8FAFC" />
      {/* Base shadow */}
      <ellipse cx="32.5" cy="57" rx="20" ry="3" fill="#000000" opacity="0.22" />
      {/* Animated bails */}
      <rect x="16" y="13" width="17" height="4" rx="2" fill="#F97316" className="animate-bail-pop" />
      <rect x="32" y="13" width="17" height="4" rx="2" fill="#FACC15" className="animate-bail-pop" style={{ animationDelay: '0.18s' }} />
    </svg>
  );
}

/**
 * Hero animated cricket overlay: glowing bowling arc, spinning leather ball flight,
 * subtle stadium floodlight pulse, and target wicket silhouette on desktop.
 */
export function HeroCricketScene() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Subtle stadium floodlight halos */}
      <div className="animate-floodlight absolute -right-24 -top-24 h-80 w-80 rounded-full bg-cricket-orange/20 blur-3xl" />
      <div
        className="animate-floodlight absolute -bottom-28 right-1/4 h-72 w-72 rounded-full bg-cricket-green/20 blur-3xl"
        style={{ animationDelay: '2.5s' }}
      />

      {/* Desktop animated bowling trajectory + spinning leather ball */}
      <svg
        viewBox="0 0 640 420"
        className="absolute right-0 top-1/2 hidden h-[420px] w-[620px] -translate-y-1/2 opacity-90 lg:block"
        fill="none"
      >
        {/* Dashed bowling curve */}
        <path
          d="M 40 320 Q 280 50 560 225"
          stroke="url(#sj-arc-grad)"
          strokeWidth="3"
          strokeLinecap="round"
          className="animate-dash-flow"
        />
        {/* Outer trajectory glow */}
        <path
          d="M 40 320 Q 280 50 560 225"
          stroke="#F97316"
          strokeWidth="1"
          strokeOpacity="0.22"
          strokeDasharray="6 8"
        />
        {/* Glowing pitch bounce spot */}
        <ellipse cx="445" cy="182" rx="14" ry="5" fill="#F97316" opacity="0.28" className="animate-pulse-dot" />

        {/* Subtle target stumps silhouette */}
        <g transform="translate(540, 178)" opacity="0.8">
          <rect x="0" y="14" width="5" height="62" rx="2.5" fill="#FFFFFF" opacity="0.85" />
          <rect x="13" y="14" width="5" height="62" rx="2.5" fill="#FFFFFF" opacity="0.85" />
          <rect x="26" y="14" width="5" height="62" rx="2.5" fill="#FFFFFF" opacity="0.85" />
          <rect x="-2" y="9" width="16" height="4" rx="2" fill="#F97316" className="animate-bail-pop" />
          <rect x="17" y="9" width="16" height="4" rx="2" fill="#FACC15" className="animate-bail-pop" style={{ animationDelay: '0.12s' }} />
        </g>

        {/* Flying spinning leather ball traveling along the path */}
        <g className="cricket-ball-path">
          <circle cx="0" cy="0" r="14" fill="#DC2626" stroke="#FCA5A5" strokeWidth="1.2" />
          <path d="M -9 -8 Q 0 0 9 8" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="3 2.5" strokeLinecap="round" />
          <circle cx="-4" cy="-4" r="3" fill="#FFFFFF" opacity="0.25" />
        </g>

        <defs>
          <linearGradient id="sj-arc-grad" x1="40" y1="320" x2="560" y2="225" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#16A34A" stopOpacity="0.25" />
            <stop offset="55%" stopColor="#F97316" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#FACC15" stopOpacity="0.9" />
          </linearGradient>
        </defs>
      </svg>

      {/* Mobile subtle bowling arc in top-right corner */}
      <svg
        viewBox="0 0 380 200"
        className="absolute inset-x-0 top-6 h-44 w-full opacity-55 lg:hidden"
        fill="none"
      >
        <path
          d="M 0 180 Q 190 25 380 120"
          stroke="#F97316"
          strokeWidth="2.2"
          strokeLinecap="round"
          className="animate-dash-flow"
        />
        <g className="cricket-ball-path-mobile">
          <circle cx="0" cy="0" r="9" fill="#DC2626" stroke="#FCA5A5" strokeWidth="1" />
          <path d="M -6 -5 Q 0 0 6 5" stroke="#FFFFFF" strokeWidth="1.5" strokeDasharray="2 2" />
        </g>
      </svg>
    </div>
  );
}

/**
 * Clean animated seam/pitch divider between sections.
 */
export function CricketSeamDivider({ dark = false }: { dark?: boolean }) {
  return (
    <div className={`relative flex items-center justify-center overflow-hidden py-3 ${dark ? 'bg-navy-950' : 'bg-surface-canvas'}`} aria-hidden="true">
      <div className="cricket-seam-stripe h-[2px] w-full max-w-4xl opacity-80" />
      <div className={`absolute flex h-8 w-8 items-center justify-center rounded-full border ${dark ? 'border-white/20 bg-navy-900' : 'border-slate-200 bg-white'} shadow-sm`}>
        <CricketBallIcon className="h-5 w-5 animate-seam-spin-slow" />
      </div>
    </div>
  );
}

/**
 * Hardware-accelerated scroll reveal wrapper using IntersectionObserver.
 * Falls back cleanly to visible immediately if IntersectionObserver is unavailable.
 */
export function ScrollReveal({
  children,
  className = '',
  direction = 'up',
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  direction?: 'up' | 'left' | 'right' | 'scale';
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const dirClass =
    direction === 'left'
      ? 'reveal-left'
      : direction === 'right'
      ? 'reveal-right'
      : direction === 'scale'
      ? 'reveal-scale'
      : 'reveal-up';

  return (
    <div
      ref={ref}
      className={`reveal-base ${dirClass} ${visible ? 'reveal-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/**
 * Animated count-up for numeric stat labels (e.g. "35+", "5+ Yrs", "25 Beds").
 * Non-numeric values like "Level 1" render crisply without awkward jumps.
 */
export function AnimatedStatValue({ value }: { value: string }) {
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? Number.parseInt(match[1], 10) : null;
  const suffix = match ? match[2] : '';

  const ref = useRef<HTMLDivElement>(null);
  const [display, setDisplay] = useState<string>(value);
  const ranRef = useRef(false);

  useEffect(() => {
    if (target === null) return;
    const el = ref.current;
    if (!el || ranRef.current) return;

    const prefersReduced =
      typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setDisplay(value);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || ranRef.current) return;
        ranRef.current = true;
        observer.disconnect();

        const duration = 900;
        const start = performance.now();
        const step = (now: number) => {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.round(eased * target);
          setDisplay(`${current}${suffix}`);
          if (progress < 1) requestAnimationFrame(step);
          else setDisplay(value);
        };
        requestAnimationFrame(step);
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, suffix, value]);

  return (
    <div ref={ref} className="font-heading text-2xl font-extrabold tabular-nums text-navy-900 sm:text-3xl">
      {display}
    </div>
  );
}

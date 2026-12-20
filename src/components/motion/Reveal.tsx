'use client';

import { useEffect, useRef, useState } from 'react';

export type RevealVariant = 'fade-up' | 'fade-in' | 'scale-in' | 'slide-left' | 'slide-right';

/**
 * Shared IntersectionObserver hook — triggers once when visible, unobserves immediately,
 * respects `prefers-reduced-motion: reduce`, and never leaves content stuck invisible if JS/IO fails.
 */
export function useReveal(threshold = 0.14) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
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
      { threshold, rootMargin: '0px 0px -18px 0px' }
    );
    observer.observe(el);

    // Safety fallback so content can never stay stuck at opacity: 0 on unusual viewports
    const safety = window.setTimeout(() => setVisible(true), 2200);
    return () => {
      observer.disconnect();
      window.clearTimeout(safety);
    };
  }, [threshold]);

  return { ref, visible };
}

/**
 * GPU-only scroll reveal wrapper (`transform` + `opacity`, cubic-bezier expo easing).
 */
export function Reveal({
  children,
  variant = 'fade-up',
  delay = 0,
  duration = 620,
  className = '',
}: {
  children: React.ReactNode;
  variant?: RevealVariant;
  delay?: number;
  duration?: number;
  className?: string;
}) {
  const { ref, visible } = useReveal();

  const variantClass =
    variant === 'fade-in'
      ? 'sj-reveal-fade'
      : variant === 'scale-in'
        ? 'sj-reveal-scale'
        : variant === 'slide-left'
          ? 'sj-reveal-left'
          : variant === 'slide-right'
            ? 'sj-reveal-right'
            : 'sj-reveal-up';

  return (
    <div
      ref={ref}
      className={`sj-reveal ${variantClass} ${visible ? 'sj-reveal-in' : ''} ${className}`}
      style={{
        transitionDelay: `${delay}ms`,
        transitionDuration: `${duration}ms`,
      }}
    >
      {children}
    </div>
  );
}

/**
 * Smooth easeOutExpo requestAnimationFrame count-up hook for numeric stats (`35+`, `5+ Yrs`, `25`, `₹7,000`).
 * Non-numeric values (e.g., `Level 1`) render cleanly immediately.
 */
export function useCountUp(rawValue: string, duration = 900) {
  const ref = useRef<HTMLDivElement>(null);
  const [display, setDisplay] = useState(rawValue);
  const ranRef = useRef(false);

  const match = rawValue.match(/^([^\d]*)(\d[\d,]*)(.*)$/);
  const prefix = match ? match[1] : '';
  const target = match ? Number.parseInt(match[2].replace(/,/g, ''), 10) : null;
  const suffix = match ? match[3] : '';
  const hasComma = match ? match[2].includes(',') : false;

  useEffect(() => {
    setDisplay(rawValue);
    if (target === null) return;
    const el = ref.current;
    if (!el || ranRef.current) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || ranRef.current) return;
        ranRef.current = true;
        observer.disconnect();

        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / duration);
          const eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
          const val = Math.round(eased * target);
          const formatted = hasComma ? val.toLocaleString('en-IN') : String(val);
          setDisplay(`${prefix}${formatted}${suffix}`);
          if (p < 1) requestAnimationFrame(tick);
          else setDisplay(rawValue);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [rawValue, target, prefix, suffix, hasComma, duration]);

  return { ref, display };
}

export function CountUp({
  value,
  className = '',
}: {
  value: string;
  className?: string;
}) {
  const { ref, display } = useCountUp(value);
  return (
    <div ref={ref} className={`tabular-nums ${className}`}>
      {display}
    </div>
  );
}

/**
 * Lazy smooth fade + micro-scale image loader (GPU-only, zero layout shift inside aspect-ratio frames).
 */
export function SmoothImage({
  src,
  alt,
  className = '',
  eager = false,
}: {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
}) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (imgRef.current?.complete) setLoaded(true);
  }, [src]);

  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onLoad={() => setLoaded(true)}
      onError={() => setLoaded(true)}
      className={`${className} transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.03]'
      }`}
    />
  );
}

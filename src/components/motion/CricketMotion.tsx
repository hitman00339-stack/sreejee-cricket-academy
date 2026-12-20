'use client';

import { useEffect, useRef, useState } from 'react';
import { Award, ChevronUp, ShieldCheck, X } from 'lucide-react';
import { useReveal } from './Reveal';

/* ============================================================================
 * 1. MASKED KINETIC TYPOGRAPHY HEADLINE
 *    Wraps each line in overflow-hidden and slides lines up (105% -> 0)
 *    with staggered expo easing on load (immediate) or on scroll.
 * ============================================================================ */
export function MaskedHeadline({
  lines,
  as: Tag = 'h2',
  className = '',
  immediate = false,
  staggerMs = 90,
}: {
  lines: string[];
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  immediate?: boolean;
  staggerMs?: number;
}) {
  const { ref, visible } = useReveal(0.15);
  const active = immediate || visible;

  return (
    <div ref={immediate ? undefined : ref}>
      <Tag className={className}>
        {lines.map((line, i) => (
          <span key={`${line}-${i}`} className="block overflow-hidden pb-[0.06em]">
            <span
              className={`block transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transform-none ${
                immediate ? 'sj-mask-enter' : active ? 'translate-y-0' : 'translate-y-[105%]'
              }`}
              style={{
                transitionDelay: immediate ? undefined : `${i * staggerMs}ms`,
                animationDelay: immediate ? `${60 + i * staggerMs}ms` : undefined,
              }}
            >
              {line}
            </span>
          </span>
        ))}
      </Tag>
    </div>
  );
}

/* ============================================================================
 * 2. MATCH-DAY DUST & FLOODLIGHT PARTICLES (Lightweight Canvas)
 *    ~20 subtle drifting motes + 2 warm floodlight halos.
 *    Pauses automatically when offscreen, tab hidden, or reduced motion active.
 * ============================================================================ */
export function MatchDayParticles({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId: number | null = null;
    let inView = true;
    let width = 0;
    let height = 0;

    // Lightweight atmosphere: 8 subtle motes on mobile (DPR <= 1.25), 22 on desktop (DPR <= 1.5)
    const isMobile = window.innerWidth < 768;
    const count = isMobile ? 8 : 22;
    const motes = Array.from({ length: count }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      r: isMobile ? 1.0 + (i % 2) * 0.7 : 1.1 + (i % 3) * 0.75,
      vx: (Math.random() - 0.5) * 0.00024,
      vy: -0.00016 - Math.random() * 0.00022,
      alpha: isMobile ? 0.14 + Math.random() * 0.14 : 0.14 + Math.random() * 0.24,
      warm: i % 3 === 0,
    }));

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.5);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      if (!inView || document.hidden) {
        rafId = null;
        return;
      }
      ctx.clearRect(0, 0, width, height);

      for (const m of motes) {
        m.x += m.vx;
        m.y += m.vy;
        if (m.y < -0.05) {
          m.y = 1.05;
          m.x = Math.random();
        }
        if (m.x < -0.05) m.x = 1.05;
        if (m.x > 1.05) m.x = -0.05;

        ctx.beginPath();
        ctx.arc(m.x * width, m.y * height, m.r, 0, Math.PI * 2);
        ctx.fillStyle = m.warm
          ? `rgba(249, 115, 22, ${m.alpha.toFixed(2)})`
          : `rgba(11, 37, 69, ${(m.alpha * 0.65).toFixed(2)})`;
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(draw);
    };

    const start = () => {
      if (rafId === null && inView && !document.hidden) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              inView = Boolean(entries[0]?.isIntersecting);
              if (inView) start();
            },
            { threshold: 0 }
          )
        : null;
    observer?.observe(canvas);

    const onVisibility = () => {
      if (!document.hidden) start();
    };

    resize();
    start();
    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
      observer?.disconnect();
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {/* Subtle warm floodlight glow on both mobile & desktop; lightweight DPR-capped dust canvas */}
      <div className="animate-floodlight absolute -right-20 -top-20 h-56 w-56 rounded-full bg-amber-300/18 blur-3xl md:-right-24 md:-top-24 md:h-72 md:w-72 md:bg-amber-300/20" />
      <div
        className="animate-floodlight hidden md:block md:absolute md:-bottom-24 md:-left-16 md:h-64 md:w-64 md:rounded-full md:bg-cricket-green/10 md:blur-3xl"
        style={{ animationDelay: '3s' }}
      />
      <canvas ref={canvasRef} className="h-full w-full motion-reduce:hidden" />
    </div>
  );
}

/* ============================================================================
 * 3. PITCH LINE DRAW (SVG crease + boundary line animating stroke-dashoffset)
 * ============================================================================ */
export function PitchLineDraw({ className = '' }: { className?: string }) {
  const { ref, visible } = useReveal(0.2);

  return (
    <div ref={ref} className={`mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${className}`} aria-hidden="true">
      <svg viewBox="0 0 1000 32" className="h-5 w-full md:h-7" fill="none">
        {/* Boundary baseline */}
        <path
          d="M 12 16 L 988 16"
          stroke="#CBD5E1"
          strokeWidth="1.5"
          pathLength={1}
          className={`sj-draw-path ${visible ? 'sj-drawn' : ''}`}
        />
        {/* Popping crease & stumps notch */}
        <path
          d="M 420 16 L 456 16 M 464 6 L 464 26 M 500 4 L 500 28 M 536 6 L 536 26 M 544 16 L 580 16"
          stroke="#F97316"
          strokeWidth="2.2"
          strokeLinecap="round"
          pathLength={1}
          style={{ transitionDelay: '180ms' }}
          className={`sj-draw-path ${visible ? 'sj-drawn' : ''}`}
        />
        {/* Subtle boundary arc */}
        <circle
          cx="500"
          cy="16"
          r="9"
          stroke="#0B2545"
          strokeWidth="1.5"
          strokeDasharray="3 3"
          className={`transition-opacity duration-700 ${visible ? 'opacity-60' : 'opacity-0'}`}
        />
      </svg>
    </div>
  );
}

/* ============================================================================
 * 4. 3D PERSPECTIVE TILT CARD (Desktop-only ±5deg tilt + soft glare sweep)
 * ============================================================================ */
export function TiltCard({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [glare, setGlare] = useState({ x: 50, y: 50, active: false });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.innerWidth < 768) return;
    if (window.matchMedia?.('(pointer: coarse)').matches) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * 7;
    const ry = (px - 0.5) * 7;
    el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-3px)`;
    setGlare({ x: px * 100, y: py * 100, active: true });
  };

  const onLeave = () => {
    const el = cardRef.current;
    if (el) el.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)';
    setGlare((g) => ({ ...g, active: false }));
  };

  const onTapGlare = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'touch' && window.innerWidth >= 768) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    setGlare({ x: px, y: py, active: true });
    window.setTimeout(() => setGlare((g) => ({ ...g, active: false })), 280);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onPointerDown={onTapGlare}
      className={`relative transition-transform duration-200 ease-out active:scale-[0.98] will-change-transform md:active:scale-100 ${className}`}
    >
      {children}
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
        style={{
          opacity: glare.active ? 1 : 0,
          background: `radial-gradient(240px circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.28), transparent 65%)`,
        }}
        aria-hidden="true"
      />
    </div>
  );
}

/* ============================================================================
 * 5. INFINITE MARQUEE TICKER (Pauses on hover; static under reduced motion)
 * ============================================================================ */
export function AchievementsMarquee({ items }: { items: string[] }) {
  const loop = [...items, ...items];
  return (
    <div
      className="group relative flex h-9 items-center overflow-hidden border-y border-navy-800 bg-navy-900 text-white md:h-auto md:py-3.5"
      aria-label="Academy highlights ticker"
    >
      <div className="sj-marquee-track flex w-max items-center gap-6 px-4 active:[animation-play-state:paused] group-hover:[animation-play-state:paused] md:gap-8">
        {loop.map((text, idx) => (
          <span key={`${text}-${idx}`} className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold tracking-wide text-slate-100 md:gap-3 md:text-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-cricket-orange" aria-hidden="true" />
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ============================================================================
 * 6. ANIMATED WAGON WHEEL (Mini cricket field SVG w/ drawing shot arcs)
 * ============================================================================ */
export function WagonWheel({ lang }: { lang: 'en' | 'hi' }) {
  const { ref, visible } = useReveal(0.2);
  const [hovered, setHovered] = useState(false);

  const shots = [
    { d: 'M 110 110 Q 108 62 110 22', label: 'Straight', color: '#F97316', delay: '0ms' },
    { d: 'M 110 110 Q 148 80 186 58', label: 'Cover', color: '#22C55E', delay: '120ms' },
    { d: 'M 110 110 Q 162 108 196 112', label: 'Point', color: '#FACC15', delay: '220ms' },
    { d: 'M 110 110 Q 72 78 36 52', label: 'Mid-On', color: '#38BDF8', delay: '320ms' },
    { d: 'M 110 110 Q 60 118 28 136', label: 'Square Leg', color: '#F97316', delay: '420ms' },
    { d: 'M 110 110 Q 132 152 162 184', label: 'Third Man', color: '#22C55E', delay: '500ms' },
  ];

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition duration-200 md:p-6 md:hover:-translate-y-1 md:hover:shadow-md"
    >
      <div>
        <h3 className="font-heading text-base font-bold text-navy-900 md:text-lg">
          {lang === 'hi' ? '360° शॉट सिलेक्शन (वैगन व्हील)' : '360° Batting Wagon Wheel'}
        </h3>
        <p className="mt-0.5 text-xs text-slate-500 md:mt-1 md:text-sm">
          {lang === 'hi' ? 'हर दिशा में शांत और संतुलित शॉट अभ्यास।' : 'Structured stroke-play zones practiced weekly.'}
        </p>
      </div>

      <svg viewBox="0 0 220 220" className="mx-auto mt-3 h-36 w-36 md:mt-4 md:h-44 md:w-44" role="img" aria-label="Cricket Wagon Wheel">
        <circle cx="110" cy="110" r="96" fill="#0B2545" />
        <circle cx="110" cy="110" r="90" fill="#14532D" fillOpacity="0.92" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1.5" />
        <circle cx="110" cy="110" r="52" fill="none" stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="1" strokeDasharray="4 4" />
        <rect x="103" y="92" width="14" height="36" rx="3" fill="#E7D3B0" />
        {shots.map((s) => (
          <path
            key={s.label}
            d={s.d}
            stroke={s.color}
            strokeWidth={hovered ? '3' : '2.3'}
            strokeLinecap="round"
            fill="none"
            pathLength={1}
            style={{ transitionDelay: s.delay }}
            className={`sj-draw-path ${visible ? 'sj-drawn' : ''}`}
          />
        ))}
        <circle cx="110" cy="110" r="4" fill="#FFFFFF" />
        <text x="110" y="16" textAnchor="middle" fill="#E2E8F0" fontSize="9" fontWeight="700">6 • LONG</text>
        <text x="195" y="55" textAnchor="end" fill="#DCFCE7" fontSize="8" fontWeight="700">4</text>
        <text x="27" y="50" fill="#BAE6FD" fontSize="8" fontWeight="700">4</text>
      </svg>
    </div>
  );
}

/* ============================================================================
 * 7. BOWLING SPEEDOMETER GAUGE (Radial SVG arc fill + km/h count-up)
 * ============================================================================ */
export function BowlingGauge({ lang, targetKmh = 128 }: { lang: 'en' | 'hi'; targetKmh?: number }) {
  const { ref, visible } = useReveal(0.2);
  const [kmh, setKmh] = useState(0);

  useEffect(() => {
    if (!visible) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setKmh(targetKmh);
      return;
    }
    const start = performance.now();
    const duration = 950;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setKmh(Math.round(eased * targetKmh));
      if (p < 1) raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [visible, targetKmh]);

  const pct = Math.min(1, targetKmh / 150);

  return (
    <div
      ref={ref}
      className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition duration-200 md:p-6 md:hover:-translate-y-1 md:hover:shadow-md"
    >
      <div>
        <h3 className="font-heading text-base font-bold text-navy-900 md:text-lg">
          {lang === 'hi' ? 'पेस व रिदम ट्रेनिंग लक्ष्य' : 'Pace & Rhythm Benchmark'}
        </h3>
        <p className="mt-0.5 text-xs text-slate-500 md:mt-1 md:text-sm">
          {lang === 'hi' ? 'अंडर-19 फास्ट बॉलिंग लक्ष्य रेंज (120–135 km/h)।' : 'Senior fast-bowling intensity band (120–135 km/h).'}
        </p>
      </div>

      <div className="relative mx-auto mt-3 flex h-36 w-44 flex-col items-center justify-center md:mt-4 md:h-44 md:w-48">
        <svg viewBox="0 0 200 130" className="h-32 w-44 md:h-36 md:w-48" role="img" aria-label="Bowling speed gauge">
          <defs>
            <linearGradient id="sjGaugeGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#16A34A" />
              <stop offset="55%" stopColor="#F97316" />
              <stop offset="100%" stopColor="#DC2626" />
            </linearGradient>
          </defs>
          <path
            d="M 24 108 A 76 76 0 0 1 176 108"
            fill="none"
            stroke="#E2E8F0"
            strokeWidth="14"
            strokeLinecap="round"
          />
          <path
            d="M 24 108 A 76 76 0 0 1 176 108"
            fill="none"
            stroke="url(#sjGaugeGrad)"
            strokeWidth="14"
            strokeLinecap="round"
            pathLength={1}
            style={{
              strokeDasharray: 1,
              strokeDashoffset: visible ? 1 - pct : 1,
              transition: 'stroke-dashoffset 1000ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          />
        </svg>
        <div className="-mt-16 text-center">
          <div className="font-heading text-4xl font-extrabold tabular-nums text-navy-900">{kmh}</div>
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500">km/h target</div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 8. PITCH HEATMAP PULSE (Good Length, Yorker, Bouncer zones)
 * ============================================================================ */
export function PitchHeatmap({ lang }: { lang: 'en' | 'hi' }) {
  const { ref, visible } = useReveal(0.2);

  return (
    <div
      ref={ref}
      className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition duration-200 md:p-6 md:hover:-translate-y-1 md:hover:shadow-md"
    >
      <div>
        <h3 className="font-heading text-base font-bold text-navy-900 md:text-lg">
          {lang === 'hi' ? 'लाइन और लेंथ हीटमैप' : 'Line & Length Pitch Map'}
        </h3>
        <p className="mt-0.5 text-xs text-slate-500 md:mt-1 md:text-sm">
          {lang === 'hi' ? 'लक्षित ड्रिल ज़ोन: गुड लेंथ, यॉर्कर व बाउंसर।' : 'Focused target zones drilled every net session.'}
        </p>
      </div>

      <svg viewBox="0 0 220 190" className="mx-auto mt-3 h-36 w-44 md:mt-4 md:h-44 md:w-48" role="img" aria-label="Pitch heatmap">
        {/* Outfield strip */}
        <rect x="16" y="10" width="188" height="170" rx="14" fill="#14532D" />
        {/* 22-yard pitch */}
        <rect x="74" y="18" width="72" height="154" rx="4" fill="#E7D3B0" />
        {/* Creases */}
        <line x1="68" y1="36" x2="152" y2="36" stroke="#FFFFFF" strokeWidth="2" />
        <line x1="68" y1="154" x2="152" y2="154" stroke="#FFFFFF" strokeWidth="2" />
        {/* Stumps */}
        <g fill="#0B2545">
          <circle cx="104" cy="28" r="2.2" />
          <circle cx="110" cy="28" r="2.2" />
          <circle cx="116" cy="28" r="2.2" />
          <circle cx="104" cy="162" r="2.2" />
          <circle cx="110" cy="162" r="2.2" />
          <circle cx="116" cy="162" r="2.2" />
        </g>

        {/* Heatmap Zones */}
        <g className={`transition-opacity duration-700 ${visible ? 'opacity-100' : 'opacity-0'}`}>
          {/* Yorker */}
          <ellipse cx="110" cy="48" rx="22" ry="8" fill="#EF4444" fillOpacity="0.65" className="animate-pulse-dot" />
          <text x="156" y="51" fill="#FECACA" fontSize="8.5" fontWeight="700">Yorker</text>

          {/* Good Length */}
          <ellipse cx="110" cy="84" rx="28" ry="15" fill="#F97316" fillOpacity="0.72" className="animate-pulse-dot" style={{ animationDelay: '0.5s' }} />
          <text x="24" y="87" fill="#FED7AA" fontSize="8" fontWeight="700">Good Len</text>

          {/* Bouncer / Short */}
          <ellipse cx="110" cy="126" rx="22" ry="11" fill="#22C55E" fillOpacity="0.65" className="animate-pulse-dot" style={{ animationDelay: '1s' }} />
          <text x="154" y="129" fill="#BBF7D0" fontSize="8.5" fontWeight="700">Short</text>
        </g>
      </svg>
    </div>
  );
}

/* ============================================================================
 * 9. PINNED HORIZONTAL SCROLL GALLERY (Desktop: vertical scroll glides rail X;
 *    Mobile & reduced-motion: smooth native horizontal snap swipe fallback)
 * ============================================================================ */
export interface FacilitySlide {
  title: string;
  subtitle: string;
  image: string;
  position?: string;
}

export function HorizontalFacilityRail({
  heading,
  subheading,
  slides,
  scrollHint = 'Scroll to explore →',
}: {
  heading: string;
  subheading: string;
  slides: FacilitySlide[];
  scrollHint?: string;
}) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const isDesktopPin = () =>
      !prefersReduced &&
      !window.matchMedia?.('(pointer: coarse)').matches &&
      window.innerWidth >= 1024;

    let rafId: number | null = null;
    const update = () => {
      rafId = null;
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      if (!isDesktopPin()) {
        track.style.transform = '';
        return;
      }

      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
      const progress = Math.max(0, Math.min(1, -rect.top / scrollable));
      const maxShift = Math.max(0, track.scrollWidth - (track.parentElement?.clientWidth ?? track.scrollWidth));
      track.style.transform = `translate3d(${(-progress * maxShift).toFixed(1)}px, 0, 0)`;
    };

    const onScroll = () => {
      if (rafId === null) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (trackRef.current) trackRef.current.style.transform = '';
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="scroll-mt-20 border-y border-slate-200/80 bg-surface-canvas py-10 md:scroll-mt-24 md:py-14 lg:h-[250vh] lg:py-0 motion-reduce:lg:h-auto motion-reduce:lg:py-14"
    >
      <div className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:overflow-hidden motion-reduce:lg:static motion-reduce:lg:h-auto motion-reduce:lg:overflow-visible">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-1.5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-heading text-[22px] font-bold leading-tight tracking-tight text-navy-900 md:text-3xl">
                {heading}
              </h2>
              <p className="mt-1 line-clamp-2 text-[15px] text-slate-600 md:mt-1.5 md:line-clamp-none md:text-base">{subheading}</p>
            </div>
            <span className="hidden text-xs font-bold uppercase tracking-wider text-slate-400 lg:inline motion-reduce:lg:hidden">
              {scrollHint}
            </span>
          </div>

          <div className="no-scrollbar -mx-4 mt-6 overflow-x-auto px-4 pb-2 snap-x snap-mandatory md:mt-8 lg:mx-0 lg:overflow-visible lg:px-0 motion-reduce:lg:overflow-x-auto">
            <div
              ref={trackRef}
              className="flex gap-3 will-change-transform md:gap-4 lg:w-max lg:gap-6"
            >
              {slides.map((s, idx) => (
                <article
                  key={s.title}
                  className="group sj-reveal sj-reveal-scale sj-reveal-in relative w-[78vw] max-w-[280px] shrink-0 snap-start overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition active:scale-[0.98] md:max-w-[340px] lg:w-[400px] lg:max-w-none lg:bg-navy-900 lg:active:scale-100"
                  style={{ transitionDelay: `${Math.min(idx * 55, 220)}ms` }}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-navy-900">
                    <img
                      src={s.image}
                      alt={s.title}
                      loading="lazy"
                      decoding="async"
                      className={`h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-active:scale-[1.04] lg:group-hover:scale-[1.06] ${
                        s.position || 'object-center'
                      }`}
                    />
                  </div>
                  <div className="p-3.5 lg:absolute lg:inset-x-0 lg:bottom-0 lg:translate-y-2 lg:bg-gradient-to-t lg:from-navy-950/92 lg:via-navy-950/60 lg:to-transparent lg:p-5 lg:transition-transform lg:duration-300 lg:ease-[cubic-bezier(0.16,1,0.3,1)] lg:group-hover:translate-y-0">
                    <h3 className="font-heading text-sm font-bold text-navy-900 lg:text-lg lg:text-white">{s.title}</h3>
                    <p className="mt-0.5 line-clamp-1 text-xs text-slate-500 lg:mt-1 lg:line-clamp-none lg:text-sm lg:text-slate-200">{s.subtitle}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * 10. COACH BIO DRAWER
 *     - Desktop (>= 768px): hover/click slide-up glass drawer inside portrait card
 *     - Mobile (< 768px): tap opens smooth slide-up bottom sheet modal w/ backdrop blur
 * ============================================================================ */
export function CoachBioDrawer({ lang }: { lang: 'en' | 'hi' }) {
  const [open, setOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const touchStartY = useRef<number | null>(null);

  useEffect(() => {
    if (sheetOpen) {
      document.body.dataset.sheetOpen = 'true';
    } else if (document.body.dataset.sheetOpen === 'true') {
      delete document.body.dataset.sheetOpen;
    }
    return () => {
      if (document.body.dataset.sheetOpen === 'true') delete document.body.dataset.sheetOpen;
    };
  }, [sheetOpen]);

  useEffect(() => {
    if (!sheetOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSheetOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [sheetOpen]);

  const handleTrigger = () => {
    if (window.innerWidth < 768) {
      setSheetOpen(true);
    } else {
      setOpen((v) => !v);
    }
  };

  return (
    <>
      <div
        className="group relative mx-auto max-w-sm overflow-hidden rounded-2xl border border-slate-200/80 bg-navy-900 shadow-sm md:mx-0"
        onMouseEnter={() => {
          if (window.innerWidth >= 768) setOpen(true);
        }}
        onMouseLeave={() => {
          if (window.innerWidth >= 768) setOpen(false);
        }}
      >
        <img
          src="/images/coach.jpg"
          alt="Coach Raj Yadav (Sherra) inside Sree Jee Cricket Academy nets"
          loading="lazy"
          decoding="async"
          onClick={handleTrigger}
          className={`aspect-[4/3] max-h-[250px] w-full cursor-pointer object-cover object-[50%_24%] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[1.02] md:aspect-[4/5] md:max-h-none md:object-[50%_28%] ${
            open ? 'md:scale-[1.04]' : 'scale-100'
          }`}
        />

        {/* Tap trigger pill (bottom-right) */}
        <button
          type="button"
          onClick={handleTrigger}
          aria-expanded={open || sheetOpen}
          className="absolute bottom-3 right-3 z-20 inline-flex h-10 items-center gap-1.5 rounded-full bg-white/95 px-3.5 text-xs font-extrabold text-navy-900 shadow-md backdrop-blur transition active:scale-[0.95]"
        >
          <ChevronUp
            className={`h-4 w-4 text-cricket-orange transition-transform duration-300 ${
              open ? 'md:rotate-180' : 'rotate-0'
            }`}
          />
          {open
            ? lang === 'hi' ? 'बंद करें' : 'Close Bio'
            : lang === 'hi' ? 'कोच प्रोफाइल' : 'Coach Bio'}
        </button>

        {/* Desktop Inline Slide-Up Bio Drawer */}
        <div
          className={`absolute inset-x-0 bottom-0 z-10 hidden rounded-t-2xl border-t border-white/15 bg-navy-950/95 p-5 pb-16 text-white backdrop-blur-md transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] md:block ${
            open ? 'translate-y-0' : 'translate-y-[102%]'
          }`}
        >
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cricket-orange">
            <Award className="h-3.5 w-3.5" />
            {lang === 'hi' ? 'लेवल 1 प्रमाणित • 5+ वर्ष' : 'Level 1 Certified • 5+ Years'}
          </div>
          <h3 className="mt-1.5 font-heading text-lg font-extrabold text-white">
            Raj Yadav (Sherra)
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
            {lang === 'hi'
              ? 'केवल सर्टिफिकेट नहीं — हर बच्चे की तकनीक, फिटनेस और शांत मैच सोच पर रोज़ व्यक्तिगत मार्गदर्शन।'
              : 'Coaching beyond certification: hands-on ground mentoring focused on clean basics, fitness, and calm match temperament.'}
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2.5 text-center">
            <div className="rounded-xl bg-white/10 p-2.5">
              <div className="font-heading text-lg font-extrabold tabular-nums text-white">35+</div>
              <div className="text-[11px] text-slate-300">{lang === 'hi' ? 'सक्रिय खिलाड़ी' : 'Active Players'}</div>
            </div>
            <div className="rounded-xl bg-white/10 p-2.5">
              <div className="flex items-center justify-center gap-1 font-heading text-lg font-extrabold text-cricket-green">
                <ShieldCheck className="h-4 w-4" />
                <span>25</span>
              </div>
              <div className="text-[11px] text-slate-300">{lang === 'hi' ? 'हॉस्टल बेड' : 'Hostel Beds'}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Bottom Sheet Drawer (swipe down / tap outside to close) */}
      {sheetOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-navy-950/65 backdrop-blur-sm md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Coach Raj Yadav Profile"
          onClick={() => setSheetOpen(false)}
        >
          <div
            className="safe-bottom animate-sheet-up w-full rounded-t-3xl border-t border-white/15 bg-navy-950 px-5 pb-6 pt-3 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={(e) => {
              touchStartY.current = e.touches[0]?.clientY ?? null;
            }}
            onTouchEnd={(e) => {
              const endY = e.changedTouches[0]?.clientY;
              if (touchStartY.current !== null && endY !== undefined && endY - touchStartY.current > 65) {
                setSheetOpen(false);
              }
              touchStartY.current = null;
            }}
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="h-1 w-9" aria-hidden="true" />
              <span className="h-1 w-10 rounded-full bg-white/30" aria-hidden="true" />
              <button
                type="button"
                onClick={() => setSheetOpen(false)}
                aria-label="Close Coach Bio"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white active:scale-[0.94]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex items-center gap-3">
              <img
                src="/images/coach.jpg"
                alt="Coach Raj Yadav"
                className="h-16 w-16 shrink-0 rounded-2xl border border-white/15 object-cover object-[50%_24%]"
              />
              <div>
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-cricket-orange">
                  <Award className="h-3.5 w-3.5" />
                  {lang === 'hi' ? 'लेवल 1 प्रमाणित • 5+ वर्ष' : 'Level 1 Certified • 5+ Years'}
                </div>
                <h3 className="mt-0.5 font-heading text-xl font-extrabold text-white">
                  Raj Yadav (Sherra)
                </h3>
                <p className="text-xs text-slate-400">
                  {lang === 'hi' ? 'मुख्य कोच • संस्थापक' : 'Head Coach & Founder'}
                </p>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {lang === 'hi'
                ? 'सिर्फ सर्टिफिकेशन नहीं — उससे आगे जाकर हर खिलाड़ी की बैटिंग/बॉलिंग तकनीक, फिटनेस, अनुशासन और शांत मैच सोच पर रोज़ व्यक्तिगत मार्गदर्शन।'
                : 'Coaching goes beyond certification: hands-on daily ground mentoring focused on clean basics, match fitness, discipline, and calm pressure temperament.'}
            </p>

            <div className="mt-4 grid grid-cols-3 gap-2.5 text-center">
              <div className="rounded-2xl bg-white/10 p-3">
                <div className="font-heading text-lg font-extrabold tabular-nums text-white">5+</div>
                <div className="text-[11px] text-slate-300">{lang === 'hi' ? 'वर्ष अनुभव' : 'Years'}</div>
              </div>
              <div className="rounded-2xl bg-white/10 p-3">
                <div className="font-heading text-lg font-extrabold tabular-nums text-white">35+</div>
                <div className="text-[11px] text-slate-300">{lang === 'hi' ? 'खिलाड़ी' : 'Players'}</div>
              </div>
              <div className="rounded-2xl bg-white/10 p-3">
                <div className="flex items-center justify-center gap-1 font-heading text-lg font-extrabold text-cricket-green">
                  <ShieldCheck className="h-4 w-4" />
                  <span>25</span>
                </div>
                <div className="text-[11px] text-slate-300">{lang === 'hi' ? 'हॉस्टल बेड' : 'Hostel'}</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

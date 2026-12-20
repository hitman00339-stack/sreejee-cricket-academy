'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Award, Bed, Check, MessageCircle, Trophy, Users } from 'lucide-react';
import { CountUp, Reveal, SmoothImage } from '@/components/motion/Reveal';
import {
  AchievementsMarquee,
  BowlingGauge,
  CoachBioDrawer,
  HorizontalFacilityRail,
  MaskedHeadline,
  MatchDayParticles,
  PitchHeatmap,
  PitchLineDraw,
  TiltCard,
  WagonWheel,
} from '@/components/motion/CricketMotion';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import { buildWhatsAppLink } from '@/lib/security';
import type { PublicSiteData } from '@/lib/data';

function splitHeadlineLines(text: string): string[] {
  const words = text.trim().split(/\s+/);
  if (words.length <= 3) return [text];
  const mid = Math.ceil(words.length / 2);
  return [words.slice(0, mid).join(' '), words.slice(mid).join(' ')];
}

const WHY_ICONS = [Award, Users, Bed, Trophy];

function HostelFacilityCard({ lang }: { lang: 'en' | 'hi' }) {
  return (
    <div className="relative flex aspect-[16/9] max-h-[196px] w-full flex-col justify-between overflow-hidden rounded-2xl border border-navy-800 bg-gradient-to-br from-navy-900 via-[#0E2E56] to-navy-950 p-4 text-white shadow-sm transition duration-300 hover:shadow-md md:aspect-[16/10] md:max-h-none md:p-8">
      <svg
        viewBox="0 0 400 220"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.09]"
        fill="none"
        aria-hidden="true"
      >
        <rect x="28" y="34" width="344" height="152" rx="14" stroke="#FFFFFF" strokeWidth="2" />
        <line x1="200" y1="34" x2="200" y2="186" stroke="#FFFFFF" strokeWidth="1.5" />
        <rect x="52" y="58" width="124" height="44" rx="6" stroke="#F97316" strokeWidth="2" />
        <rect x="52" y="118" width="124" height="44" rx="6" stroke="#FFFFFF" strokeWidth="1.5" />
        <rect x="224" y="58" width="124" height="44" rx="6" stroke="#FFFFFF" strokeWidth="1.5" />
        <rect x="224" y="118" width="124" height="44" rx="6" stroke="#F97316" strokeWidth="2" />
      </svg>

      <div className="relative flex items-center gap-2.5 md:gap-3">
        <img
          src="/images/sjca-logo.svg"
          alt="Sree Jee Cricket Academy"
          width={36}
          height={36}
          className="h-8 w-8 object-contain md:h-10 md:w-10"
        />
        <span className="text-xs font-bold text-slate-200 md:text-sm">
          {lang === 'hi' ? 'श्री जी आवासीय हॉस्टल' : 'Sree Jee Residential Hostel'}
        </span>
      </div>

      <div className="relative">
        <div className="font-heading text-xl font-extrabold text-white md:text-3xl">
          {lang === 'hi' ? '~25 बेड • ₹7,000/माह' : '~25 Beds • ₹7,000/month'}
        </div>
        <p className="mt-1 line-clamp-2 max-w-md text-xs text-slate-300 md:mt-1.5 md:line-clamp-none md:text-sm">
          {lang === 'hi'
            ? 'स्वच्छ कमरे, दैनिक भोजन, पढ़ाई का समय और सुबह-शाम की क्रिकेट ट्रेनिंग।'
            : 'Clean rooms, daily meals, fixed study hours, and double training sessions.'}
        </p>
      </div>
    </div>
  );
}

export default function HomeClient({ data }: { data: PublicSiteData }) {
  const { lang, t } = useLanguage();
  const { settings, gallery, testimonials } = data;
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [metricTab, setMetricTab] = useState<'wheel' | 'pace' | 'pitch'>('wheel');
  const heroScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId: number | null = null;
    const update = () => {
      rafId = null;
      const el = heroScrollRef.current;
      if (!el) return;
      const isMobile = window.innerWidth < 768;
      const maxY = isMobile ? 14 : 26;
      const raw = Math.max(0, window.scrollY);
      const y = Math.min(maxY, raw * (isMobile ? 0.05 : 0.08));
      const scale = 1 + Math.min(0.03, raw * 0.00012);
      el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
    };
    const onScroll = () => {
      if (rafId === null) rafId = window.requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const marqueeItems =
    lang === 'hi'
      ? [
          'कोच राज यादव ("शेर्रा") — लेवल 1 प्रमाणित',
          '~35 सक्रिय खिलाड़ी • सुबह व शाम के बैच',
          'आवासीय हॉस्टल ~25 बेड • ₹7,000/माह',
          'हर सप्ताहांत अभ्यास मैच व फिटनेस ड्रिल',
          'सीमित सीटें — निःशुल्क ट्रायल बुक करें',
        ]
      : [
          'Coach Raj Yadav ("Sherra") — Level 1 Certified',
          '~35 Active Players • Morning & Evening Batches',
          'Residential Hostel ~25 Beds • ₹7,000/month',
          'Weekend Practice Matches & Match Conditioning',
          'Limited Slots — Book Your Free Trial Today',
        ];

  const facilitySlides =
    lang === 'hi'
      ? [
          {
            title: 'टर्फ व सीमेंट नेट अभ्यास',
            subtitle: 'बैटिंग और बॉलिंग के लिए रोज़ाना संरचित नेट सत्र।',
            image: '/images/hero.jpg',
          },
          {
            title: 'व्यक्तिगत कोचिंग',
            subtitle: 'कोच राज यादव द्वारा हर खिलाड़ी की तकनीक पर ध्यान।',
            image: '/images/coach.jpg',
            position: 'object-[50%_28%]',
          },
          {
            title: 'फिटनेस और एजिलिटी ड्रिल्स',
            subtitle: 'फुटवर्क, रनिंग और स्टैमिना निर्माण के अभ्यास।',
            image: '/images/fitness-drills.jpg',
          },
          {
            title: 'सप्ताहांत अभ्यास मैच',
            subtitle: 'मैच स्थिति में निर्णय क्षमता और दबाव संभालना।',
            image: '/images/weekend-match.jpg',
          },
          {
            title: 'फास्ट बॉलिंग प्रैक्टिस',
            subtitle: 'लाइन, लेंथ और सही रिलीज़ पॉइंट पर काम।',
            image: '/images/fast-bowl.jpg',
          },
          {
            title: 'बैटिंग और रनिंग बिटवीन विकेट्स',
            subtitle: 'संतुलन, फुटवर्क और स्ट्राइक रोटेशन की तैयारी।',
            image: '/images/batting-action.jpg',
          },
        ]
      : [
          {
            title: 'Turf & Practice Nets',
            subtitle: 'Daily structured net sessions for batters and bowlers.',
            image: '/images/hero.jpg',
          },
          {
            title: 'One-on-One Coaching',
            subtitle: 'Direct technical feedback from Coach Raj Yadav.',
            image: '/images/coach.jpg',
            position: 'object-[50%_28%]',
          },
          {
            title: 'Agility & Fitness Drills',
            subtitle: 'Footwork, sprint endurance, and match conditioning.',
            image: '/images/fitness-drills.jpg',
          },
          {
            title: 'Weekend Practice Matches',
            subtitle: 'Real match temperament built under game pressure.',
            image: '/images/weekend-match.jpg',
          },
          {
            title: 'Fast Bowling Rhythm',
            subtitle: 'Action alignment, line, length, and wrist position.',
            image: '/images/fast-bowl.jpg',
          },
          {
            title: 'Batting & Running Drills',
            subtitle: 'Balance, shot zones, and calm strike rotation.',
            image: '/images/batting-action.jpg',
          },
        ];

  const waHref = buildWhatsAppLink(
    settings.whatsapp,
    lang === 'hi'
      ? 'नमस्ते राज यादव सर, मुझे श्री जी क्रिकेट अकादमी के बारे में जानकारी चाहिए।'
      : 'Hi Coach Raj Yadav, I would like to know more about Sree Jee Cricket Academy.'
  );

  // Subtle desktop-only mouse parallax on the Hero photo frame
  const onHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.innerWidth < 768) return;
    if (window.matchMedia?.('(pointer: coarse)').matches) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: Number((nx * -10).toFixed(1)), y: Number((ny * -8).toFixed(1)) });
  };

  return (
    <div className="bg-white">
      {/* HERO: Compact mobile-first layout; full dust particles + parallax on desktop */}
      <section
        onMouseMove={onHeroMouseMove}
        onMouseLeave={() => setParallax({ x: 0, y: 0 })}
        className="relative scroll-mt-20 overflow-x-clip border-b border-slate-200/80 bg-surface-canvas pb-10 pt-5 md:scroll-mt-28 md:pb-20 md:pt-14"
      >
        <MatchDayParticles />
        <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-6 px-4 sm:px-6 md:grid-cols-2 md:gap-10 lg:px-8">
          <div>
            <span
              className="animate-hero-enter inline-flex items-center gap-1.5 rounded-full bg-green-100 px-2.5 py-1 text-[11px] font-bold text-cricket-green-dark md:gap-2 md:px-3 md:text-xs"
              style={{ animationDelay: '0ms' }}
            >
              <span className="animate-pulse-dot h-1.5 w-1.5 rounded-full bg-cricket-green" aria-hidden="true" />
              {t.home.heroBadge}
            </span>
            <MaskedHeadline
              as="h1"
              immediate
              lines={splitHeadlineLines(t.home.heroTitle)}
              className="mt-3 font-heading text-[28px] font-extrabold leading-[1.15] tracking-tight text-navy-900 sm:text-[34px] md:mt-4 md:text-5xl"
            />
            <p
              className="animate-hero-enter mt-2.5 line-clamp-2 max-w-lg text-[15px] leading-relaxed text-slate-600 md:mt-4 md:line-clamp-none md:text-base"
              style={{ animationDelay: '160ms' }}
            >
              {t.home.heroSub}
            </p>
            <div
              className="animate-hero-enter mt-5 grid grid-cols-2 gap-2.5 sm:flex sm:flex-row sm:gap-3 md:mt-7"
              style={{ animationDelay: '220ms' }}
            >
              <Link
                href="/admission"
                className="btn-seam inline-flex h-11 items-center justify-center rounded-xl bg-cricket-orange px-4 text-sm font-bold text-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-cricket-orange-dark active:scale-[0.98] md:h-12 md:px-6"
              >
                {t.common.joinAcademy}
              </Link>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="animate-wa-pulse-once inline-flex h-11 items-center justify-center gap-1.5 rounded-xl bg-cricket-green px-4 text-sm font-bold text-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-cricket-green-dark active:scale-[0.98] md:h-12 md:gap-2 md:px-6"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                <span className="truncate">{t.common.whatsappUs}</span>
              </a>
            </div>
          </div>

          <div ref={heroScrollRef} className="will-change-transform">
            <div
              className="animate-hero-media relative overflow-hidden rounded-2xl border border-slate-200/80 bg-navy-900 shadow-sm"
              style={{
                animationDelay: '120ms',
                transform: parallax.x || parallax.y ? `translate3d(${parallax.x}px, ${parallax.y}px, 0)` : undefined,
                transition: 'transform 280ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <img
                src="/images/hero.jpg"
                alt="Players training in the turf nets at Sree Jee Cricket Academy"
                className="animate-ken-burns aspect-[4/3] max-h-[230px] w-full object-cover object-center md:max-h-none"
              />
              {/* Subtle floodlight glow & stitched-ball delivery arc */}
              <div
                className="animate-floodlight pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-amber-300/20 blur-2xl md:h-40 md:w-40"
                aria-hidden="true"
              />
              <svg
                viewBox="0 0 360 120"
                className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-20 w-full opacity-75 md:block"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M 10 108 Q 180 18 350 76"
                  stroke="#F97316"
                  strokeWidth="2"
                  strokeLinecap="round"
                  className="animate-dash-flow"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Compact 2x2 Stats on mobile; sleek unified 4-col bar on desktop */}
        <div className="relative z-10 mx-auto mt-6 max-w-6xl px-4 sm:px-6 md:mt-10 lg:px-8">
          <div className="grid grid-cols-2 gap-2.5 md:grid-cols-4 md:gap-0 md:divide-x md:divide-slate-200/80 md:overflow-hidden md:rounded-2xl md:border md:border-slate-200/80 md:bg-white md:shadow-sm">
            {t.home.stats.map((s, idx) => (
              <Reveal
                key={s.label}
                delay={idx * 60}
                className="rounded-xl border border-slate-200/80 bg-white p-3.5 text-center shadow-sm md:rounded-none md:border-0 md:p-6 md:shadow-none"
              >
                <CountUp
                  value={s.value}
                  className="font-heading text-2xl font-extrabold text-navy-900 md:text-3xl"
                />
                <div className="mt-0.5 text-xs text-slate-500 md:mt-1 md:text-sm">{s.label}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* INFINITE MARQUEE HIGHLIGHTS TICKER (Compact h-9 on mobile; pauses on touch-hold/hover) */}
      <AchievementsMarquee items={marqueeItems} />

      {/* WHY CHOOSE US: Compact 2x2 on mobile; spacious 2x2 on desktop */}
      <section className="scroll-mt-20 py-10 md:scroll-mt-28 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-6 max-w-xl md:mb-10">
            <MaskedHeadline
              as="h2"
              lines={[t.home.whyTitle]}
              className="font-heading text-[22px] font-bold leading-tight tracking-tight text-navy-900 md:text-3xl"
            />
            <p className="mt-1.5 line-clamp-2 text-[15px] leading-relaxed text-slate-600 md:mt-2 md:line-clamp-none md:text-base">{t.home.whySub}</p>
          </Reveal>

          <div className="grid grid-cols-2 gap-3 md:gap-6">
            {t.home.whyPoints.map((pt, idx) => {
              const Icon = WHY_ICONS[idx] || Award;
              return (
                <Reveal key={pt.title} delay={idx * 65}>
                  <div className="group flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition duration-200 md:p-6 md:hover:-translate-y-1 md:hover:shadow-md">
                    <div className="flex flex-col items-start gap-2 md:flex-row md:items-center md:gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy-900 transition-transform duration-200 md:h-10 md:w-10 md:group-hover:-translate-y-0.5 md:group-hover:-rotate-3">
                        <Icon className="h-[18px] w-[18px] md:h-5 md:w-5" />
                      </span>
                      <h3 className="font-heading text-sm font-bold leading-snug text-navy-900 md:text-lg">{pt.title}</h3>
                    </div>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600 md:mt-3 md:line-clamp-none md:text-base">{pt.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SVG PITCH LINE DIVIDER */}
      <PitchLineDraw className="py-1 md:py-2" />

      {/* PROGRAMS PREVIEW: Mobile horizontal snap rail; desktop 3-col TiltCard grid */}
      <section className="scroll-mt-20 border-y border-slate-200/80 bg-surface-canvas py-10 md:scroll-mt-28 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-6 flex items-end justify-between gap-3 md:mb-10">
            <div className="min-w-0">
              <MaskedHeadline
                as="h2"
                lines={[t.home.programsTitle]}
                className="font-heading text-[22px] font-bold leading-tight tracking-tight text-navy-900 md:text-3xl"
              />
              <p className="mt-1 line-clamp-1 text-[15px] text-slate-600 md:mt-2 md:line-clamp-none md:text-base">{t.home.programsSub}</p>
            </div>
            <Link
              href="/programs"
              className="inline-flex h-10 shrink-0 items-center justify-center rounded-xl border border-slate-300 bg-white px-3.5 text-xs font-bold text-navy-900 transition hover:bg-slate-50 active:scale-[0.98] md:h-12 md:px-5 md:text-sm"
            >
              {t.common.viewAll}
            </Link>
          </Reveal>

          <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0">
            {t.home.programCards.map((card, idx) => (
              <Reveal key={card.title} delay={idx * 60} className="w-[82vw] max-w-[300px] shrink-0 snap-start md:h-full md:w-auto md:max-w-none">
                <TiltCard className="h-full">
                  <div className="flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition-shadow duration-200 hover:shadow-md md:p-6">
                    <h3 className="font-heading text-base font-bold text-navy-900 md:text-lg">{card.title}</h3>
                    <p className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-slate-600 md:mt-2 md:line-clamp-none md:text-sm">{card.desc}</p>
                    <div className="mt-3 space-y-0.5 text-xs text-slate-500 md:mt-4 md:space-y-1 md:text-sm">
                      <div className="truncate">{card.meta}</div>
                      <div className="font-bold tabular-nums text-navy-900">{card.fee}</div>
                    </div>
                    <Link
                      href={card.href}
                      className="btn-sheen mt-4 inline-flex h-11 w-full items-center justify-center rounded-xl bg-navy-900 px-4 text-sm font-bold text-white transition hover:bg-navy-800 active:scale-[0.98] md:mt-5 md:h-12"
                    >
                      {t.common.joinAcademy}
                    </Link>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* COACH RAJ YADAV WITH SLIDE-UP BIO DRAWER */}
      <section className="scroll-mt-20 py-10 md:scroll-mt-28 md:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-6 px-4 sm:px-6 md:grid-cols-12 md:gap-12 lg:px-8">
          <Reveal variant="slide-left" className="md:col-span-5">
            <CoachBioDrawer lang={lang} />
          </Reveal>

          <Reveal variant="slide-right" delay={80} className="md:col-span-7">
            <MaskedHeadline
              as="h2"
              lines={[t.home.coachTitle]}
              className="font-heading text-[22px] font-bold leading-tight tracking-tight text-navy-900 md:text-3xl"
            />
            <p className="mt-1 text-xs font-semibold text-cricket-orange-dark md:mt-1.5 md:text-sm">
              {lang === 'hi'
                ? 'मुख्य कोच • लेवल 1 प्रमाणित • 5+ वर्षों का अनुभव'
                : 'Head Coach • Level 1 Certified • 5+ Years Experience'}
            </p>
            <p className="mt-3 line-clamp-3 max-w-xl text-[15px] leading-relaxed text-slate-600 md:mt-4 md:line-clamp-none md:text-base">
              {t.home.coachCopy}
            </p>
            <div className="mt-5 grid grid-cols-2 gap-2.5 sm:flex sm:flex-row sm:gap-3 md:mt-7">
              <Link
                href="/about"
                className="btn-sheen inline-flex h-11 items-center justify-center rounded-xl bg-navy-900 px-4 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-navy-800 active:scale-[0.98] md:h-12 md:px-6"
              >
                {t.common.learnMore}
              </Link>
              <Link
                href="/trial"
                className="inline-flex h-11 items-center justify-center rounded-xl border border-slate-300 bg-white px-4 text-sm font-bold text-navy-900 transition hover:bg-slate-50 active:scale-[0.98] md:h-12 md:px-6"
              >
                {t.common.bookFreeTrial}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CRICKET TRAINING ANALYTICS: Mobile segmented tabs (1 chart at a time); Desktop 3-col grid */}
      <section className="scroll-mt-20 border-t border-slate-200/80 bg-surface-canvas py-10 md:scroll-mt-28 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-5 max-w-xl md:mb-10">
            <MaskedHeadline
              as="h2"
              lines={[lang === 'hi' ? 'संरचित अभ्यास व कौशल मानक' : 'Training Metrics']}
              className="font-heading text-[22px] font-bold leading-tight tracking-tight text-navy-900 md:text-3xl"
            />
            <p className="mt-1 line-clamp-2 text-[15px] leading-relaxed text-slate-600 md:mt-2 md:line-clamp-none md:text-base">
              {lang === 'hi'
                ? 'शॉट ज़ोन, बॉलिंग गति लक्ष्य और लाइन-लेंथ ड्रिल्स हर हफ्ते ट्रैक किए जाते हैं।'
                : 'Shot selection, pace benchmarks, and line-length zones drilled systematically.'}
            </p>
          </Reveal>

          {/* Mobile: Compact Segmented Tabs (shows 1 widget at a time) */}
          <div className="md:hidden">
            <div
              className="mb-4 grid grid-cols-3 gap-1 rounded-xl border border-slate-200 bg-white p-1"
              role="tablist"
              aria-label="Training metrics"
            >
              {(
                [
                  { id: 'wheel', label: lang === 'hi' ? 'शॉट ज़ोन' : 'Shot Zones' },
                  { id: 'pace', label: lang === 'hi' ? 'गति लक्ष्य' : 'Pace' },
                  { id: 'pitch', label: lang === 'hi' ? 'पिच मैप' : 'Pitch Map' },
                ] as const
              ).map((tab) => {
                const active = metricTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setMetricTab(tab.id)}
                    className={`min-h-[38px] rounded-lg px-2 text-xs font-bold transition ${
                      active
                        ? 'bg-navy-900 text-white shadow-sm'
                        : 'text-slate-600 hover:text-navy-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
            <div key={metricTab} className="animate-step-next">
              {metricTab === 'wheel' && <WagonWheel lang={lang} />}
              {metricTab === 'pace' && <BowlingGauge lang={lang} targetKmh={128} />}
              {metricTab === 'pitch' && <PitchHeatmap lang={lang} />}
            </div>
          </div>

          {/* Desktop: Full 3-column analytics row */}
          <div className="hidden md:grid md:grid-cols-3 md:gap-6">
            <Reveal delay={0} className="h-full">
              <WagonWheel lang={lang} />
            </Reveal>
            <Reveal delay={85} className="h-full">
              <BowlingGauge lang={lang} targetKmh={128} />
            </Reveal>
            <Reveal delay={170} className="h-full">
              <PitchHeatmap lang={lang} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* FACILITY GALLERY: Compact swipe rail on mobile; pinned scroll rail on desktop */}
      <HorizontalFacilityRail
        heading={lang === 'hi' ? 'मैदान पर एक नज़र' : 'Inside Our Ground'}
        subheading={
          lang === 'hi'
            ? 'नेट्स से लेकर सप्ताहांत मैचों और व्यक्तिगत कोचिंग तक।'
            : 'From daily turf nets and agility drills to weekend practice matches.'
        }
        scrollHint={lang === 'hi' ? 'देखने के लिए स्क्रॉल करें →' : 'Scroll to explore →'}
        slides={facilitySlides}
      />
      <div className="bg-surface-canvas pb-8 pt-1 text-center md:hidden">
        <Link
          href="/gallery"
          className="inline-flex h-11 items-center justify-center rounded-xl border border-slate-300 bg-white px-5 text-sm font-bold text-navy-900 transition active:scale-[0.98]"
        >
          {lang === 'hi' ? 'पूरी गैलरी देखें →' : 'Open Full Gallery →'}
        </Link>
      </div>

      {/* SVG PITCH LINE DIVIDER */}
      <PitchLineDraw className="py-1 md:py-2" />

      {/* HOSTEL PREVIEW */}
      <section className="scroll-mt-20 border-y border-slate-200/80 bg-surface-canvas py-10 md:scroll-mt-28 md:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-6 px-4 sm:px-6 md:grid-cols-2 md:gap-12 lg:px-8">
          <Reveal variant="scale-in">
            <HostelFacilityCard lang={lang} />
          </Reveal>

          <Reveal delay={70}>
            <MaskedHeadline
              as="h2"
              lines={[t.home.hostelTitle]}
              className="font-heading text-[22px] font-bold leading-tight tracking-tight text-navy-900 md:text-3xl"
            />
            <p className="mt-2 line-clamp-2 text-[15px] leading-relaxed text-slate-600 md:mt-3 md:line-clamp-none md:text-base">{t.home.hostelSub}</p>
            <ul className="mt-4 space-y-2 text-sm text-slate-700 md:mt-5 md:space-y-3 md:text-base">
              {t.home.hostelHighlights.map((item, idx) => (
                <li
                  key={item}
                  className="animate-hero-enter flex items-start gap-2 md:gap-2.5"
                  style={{ animationDelay: `${idx * 55}ms` }}
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-cricket-green md:mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 md:mt-7">
              <Link
                href="/hostel"
                className="btn-sheen inline-flex h-11 w-full items-center justify-center rounded-xl bg-navy-900 px-6 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-navy-800 active:scale-[0.98] sm:w-auto md:h-12"
              >
                {t.common.viewHostel}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* GALLERY PREVIEW: Desktop-only (mobile already gets the sleek 6-photo swipe rail above) */}
      <section
        id="gallery"
        className="hidden scroll-mt-24 py-14 pt-16 md:block md:scroll-mt-28 md:py-20 md:pt-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <MaskedHeadline
                as="h2"
                lines={[t.home.galleryTitle]}
                className="font-heading text-2xl font-bold tracking-tight text-navy-900 md:text-3xl"
              />
              <p className="mt-2 text-base leading-relaxed text-slate-600">{t.home.gallerySub}</p>
            </div>
            <Link
              href="/gallery"
              className="inline-flex h-12 shrink-0 items-center justify-center rounded-xl border border-slate-300 bg-white px-5 text-sm font-bold text-navy-900 transition hover:bg-slate-50 active:scale-[0.98]"
            >
              {t.common.viewAll}
            </Link>
          </Reveal>

          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-5">
            {gallery.slice(0, 6).map((item, idx) => {
              const caption = lang === 'hi' ? item.caption_hi || item.caption : item.caption;
              return (
                <Reveal key={item.id} variant="scale-in" delay={idx * 65}>
                  <Link
                    href="/gallery"
                    className="group block overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md active:scale-[0.98]"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-navy-900">
                      <SmoothImage
                        src={item.url}
                        alt={caption}
                        className={`h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06] ${
                          item.url.includes('coach.jpg') ? 'object-[50%_28%]' : 'object-center'
                        }`}
                      />
                      <div
                        className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-navy-950/90 via-navy-950/45 to-transparent px-3 pb-2.5 pt-8 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-focus-visible:translate-y-0"
                        aria-hidden="true"
                      >
                        <span className="text-xs font-bold tracking-wide text-amber-200">
                          {lang === 'hi' ? 'गैलरी में देखें →' : 'View in Gallery →'}
                        </span>
                      </div>
                    </div>
                    <p className="px-3.5 py-3 text-sm font-semibold leading-snug text-slate-800">
                      {caption}
                    </p>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS: Mobile horizontal snap rail (1 card at a time); desktop 2-col */}
      <section className="scroll-mt-20 border-t border-slate-200/80 bg-surface-canvas py-10 md:scroll-mt-28 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-6 md:mb-10">
            <MaskedHeadline
              as="h2"
              lines={[t.home.testimonialsTitle]}
              className="font-heading text-[22px] font-bold leading-tight tracking-tight text-navy-900 md:text-3xl"
            />
          </Reveal>
          <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pb-0">
            {testimonials.slice(0, 2).map((item, idx) => (
              <Reveal key={item.id} delay={idx * 70} className="w-[84vw] max-w-[320px] shrink-0 snap-start md:w-auto md:max-w-none">
                <article className="flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition duration-200 md:p-6 md:hover:-translate-y-1 md:hover:shadow-md">
                  <p className="line-clamp-3 flex-1 text-sm leading-relaxed text-slate-700 md:line-clamp-none md:text-base">
                    &ldquo;{lang === 'hi' ? item.quote_hi || item.quote : item.quote}&rdquo;
                  </p>
                  <div className="mt-3 text-xs font-bold text-navy-900 md:mt-4 md:text-sm">
                    {lang === 'hi' ? item.author_name_hi || item.author_name : item.author_name}
                    <span className="ml-1.5 font-normal text-slate-500 md:ml-2">
                      {item.role === 'parent'
                        ? lang === 'hi' ? '• अभिभावक' : '• Parent'
                        : lang === 'hi' ? '• खिलाड़ी' : '• Student'}
                    </span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-navy-900 py-10 text-white md:py-20">
        <Reveal className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-5 px-4 sm:px-6 md:flex-row md:items-center md:gap-6 lg:px-8">
          <div>
            <h2 className="font-heading text-[22px] font-bold leading-tight tracking-tight text-white md:text-3xl">
              {t.home.ctaTitle}
            </h2>
            <p className="mt-1.5 text-[15px] text-slate-300 md:mt-2 md:text-base">{t.home.ctaSub}</p>
          </div>
          <Link
            href="/trial"
            className="btn-seam inline-flex h-11 w-full shrink-0 items-center justify-center rounded-xl bg-cricket-orange px-7 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-cricket-orange-dark active:scale-[0.98] sm:w-auto md:h-12"
          >
            {t.common.bookFreeTrial}
          </Link>
        </Reveal>
      </section>
    </div>
  );
}

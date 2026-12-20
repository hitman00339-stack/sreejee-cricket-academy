'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Award, Bed, Check, MessageCircle, Trophy, Users } from 'lucide-react';
import { CountUp, Reveal, SmoothImage } from '@/components/motion/Reveal';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import { buildWhatsAppLink } from '@/lib/security';
import type { PublicSiteData } from '@/lib/data';

const WHY_ICONS = [Award, Users, Bed, Trophy];

function HostelFacilityCard({ lang }: { lang: 'en' | 'hi' }) {
  return (
    <div className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-2xl border border-navy-800 bg-gradient-to-br from-navy-900 via-[#0E2E56] to-navy-950 p-6 text-white shadow-sm transition duration-300 hover:shadow-md sm:p-8">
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

      <div className="relative flex items-center gap-3">
        <img
          src="/images/sjca-logo.svg"
          alt="Sree Jee Cricket Academy"
          width={40}
          height={40}
          className="h-10 w-10 object-contain"
        />
        <span className="text-sm font-bold text-slate-200">
          {lang === 'hi' ? 'श्री जी आवासीय हॉस्टल' : 'Sree Jee Residential Hostel'}
        </span>
      </div>

      <div className="relative">
        <div className="font-heading text-2xl font-extrabold text-white sm:text-3xl">
          {lang === 'hi' ? '~25 बेड • ₹7,000/माह' : '~25 Beds • ₹7,000/month'}
        </div>
        <p className="mt-1.5 max-w-md text-sm text-slate-300">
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

  const waHref = buildWhatsAppLink(
    settings.whatsapp,
    lang === 'hi'
      ? 'नमस्ते राज यादव सर, मुझे श्री जी क्रिकेट अकादमी के बारे में जानकारी चाहिए।'
      : 'Hi Coach Raj Yadav, I would like to know more about Sree Jee Cricket Academy.'
  );

  // Subtle desktop-only mouse parallax on the Hero photo frame
  const onHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia?.('(pointer: coarse)').matches) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: Number((nx * -10).toFixed(1)), y: Number((ny * -8).toFixed(1)) });
  };

  return (
    <div className="bg-white">
      {/* HERO: Clean 2-col layout with staggered entrance + Ken Burns + subtle stitched-ball arc */}
      <section
        onMouseMove={onHeroMouseMove}
        onMouseLeave={() => setParallax({ x: 0, y: 0 })}
        className="scroll-mt-24 border-b border-slate-200/80 bg-surface-canvas pb-14 pt-8 md:scroll-mt-28 md:pb-20 md:pt-14"
      >
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <div>
            <span
              className="animate-hero-enter inline-flex items-center gap-2 rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-cricket-green-dark"
              style={{ animationDelay: '0ms' }}
            >
              <span className="animate-pulse-dot h-1.5 w-1.5 rounded-full bg-cricket-green" aria-hidden="true" />
              {t.home.heroBadge}
            </span>
            <h1
              className="animate-hero-enter mt-4 font-heading text-3xl font-extrabold leading-tight tracking-tight text-navy-900 sm:text-4xl md:text-5xl"
              style={{ animationDelay: '75ms' }}
            >
              {t.home.heroTitle}
            </h1>
            <p
              className="animate-hero-enter mt-4 max-w-lg text-base leading-relaxed text-slate-600"
              style={{ animationDelay: '150ms' }}
            >
              {t.home.heroSub}
            </p>
            <div
              className="animate-hero-enter mt-7 flex flex-col gap-3 sm:flex-row"
              style={{ animationDelay: '225ms' }}
            >
              <Link
                href="/admission"
                className="btn-sheen inline-flex h-12 items-center justify-center rounded-xl bg-cricket-orange px-6 text-sm font-bold text-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-cricket-orange-dark active:scale-[0.98]"
              >
                {t.common.joinAcademy}
              </Link>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="animate-wa-pulse-once inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-cricket-green px-6 text-sm font-bold text-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-cricket-green-dark active:scale-[0.98]"
              >
                <MessageCircle className="h-4 w-4" />
                {t.common.whatsappUs}
              </a>
            </div>
          </div>

          <div
            className="animate-hero-media relative overflow-hidden rounded-2xl border border-slate-200/80 bg-navy-900 shadow-sm"
            style={{
              animationDelay: '140ms',
              transform: parallax.x || parallax.y ? `translate3d(${parallax.x}px, ${parallax.y}px, 0)` : undefined,
              transition: 'transform 280ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <img
              src="/images/hero.jpg"
              alt="Players training in the turf nets at Sree Jee Cricket Academy"
              className="animate-ken-burns aspect-[4/3] w-full object-cover object-center"
            />
            {/* Restrained, realistic turf floodlight sheen & stitched-ball delivery arc */}
            <div
              className="animate-floodlight pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-amber-300/20 blur-2xl"
              aria-hidden="true"
            />
            <svg
              viewBox="0 0 360 120"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-20 w-full opacity-75"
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

        {/* Clean 4-item Stats Strip with Count-Up */}
        <div className="mx-auto mt-10 max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 divide-y divide-slate-200/80 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm md:grid-cols-4 md:divide-x md:divide-y-0">
            {t.home.stats.map((s, idx) => (
              <Reveal key={s.label} delay={idx * 75} className="p-5 text-center sm:p-6">
                <CountUp
                  value={s.value}
                  className="font-heading text-2xl font-extrabold text-navy-900 md:text-3xl"
                />
                <div className="mt-1 text-sm text-slate-500">{s.label}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US: 4 clean cards (2x2) */}
      <section className="scroll-mt-24 py-14 md:scroll-mt-28 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-xl">
            <h2 className="font-heading text-2xl font-bold tracking-tight text-navy-900 md:text-3xl">
              {t.home.whyTitle}
            </h2>
            <p className="mt-2 text-base leading-relaxed text-slate-600">{t.home.whySub}</p>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
            {t.home.whyPoints.map((pt, idx) => {
              const Icon = WHY_ICONS[idx] || Award;
              return (
                <Reveal key={pt.title} delay={idx * 80}>
                  <div className="group flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md active:scale-[0.98] sm:p-6">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy-900 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:-rotate-3">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="font-heading text-lg font-bold text-navy-900">{pt.title}</h3>
                    </div>
                    <p className="mt-3 text-base leading-relaxed text-slate-600">{pt.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROGRAMS PREVIEW: 3 clean short cards */}
      <section className="scroll-mt-24 border-y border-slate-200/80 bg-surface-canvas py-14 md:scroll-mt-28 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-heading text-2xl font-bold tracking-tight text-navy-900 md:text-3xl">
                {t.home.programsTitle}
              </h2>
              <p className="mt-2 text-base text-slate-600">{t.home.programsSub}</p>
            </div>
            <Link
              href="/programs"
              className="inline-flex h-12 shrink-0 items-center justify-center rounded-xl border border-slate-300 bg-white px-5 text-sm font-bold text-navy-900 transition hover:bg-slate-50 active:scale-[0.98]"
            >
              {t.common.viewAll}
            </Link>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
            {t.home.programCards.map((card, idx) => (
              <Reveal key={card.title} delay={idx * 80}>
                <div className="flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md active:scale-[0.98] sm:p-6">
                  <h3 className="font-heading text-lg font-bold text-navy-900">{card.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{card.desc}</p>
                  <div className="mt-4 space-y-1 text-sm text-slate-500">
                    <div>{card.meta}</div>
                    <div className="font-bold tabular-nums text-navy-900">{card.fee}</div>
                  </div>
                  <Link
                    href={card.href}
                    className="btn-sheen mt-5 inline-flex h-12 w-full items-center justify-center rounded-xl bg-navy-900 px-4 text-sm font-bold text-white transition hover:bg-navy-800 active:scale-[0.98]"
                  >
                    {t.common.joinAcademy}
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* COACH RAJ YADAV */}
      <section className="scroll-mt-24 py-14 md:scroll-mt-28 md:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 sm:px-6 md:grid-cols-12 md:gap-12 lg:px-8">
          <Reveal variant="slide-left" className="md:col-span-5">
            <div className="group mx-auto max-w-sm overflow-hidden rounded-2xl border border-slate-200/80 bg-navy-900 shadow-sm md:mx-0">
              <SmoothImage
                src="/images/coach.jpg"
                alt="Coach Raj Yadav (Sherra) at Sree Jee Cricket Academy"
                className="aspect-[4/5] w-full object-cover object-[50%_28%] group-hover:scale-[1.04]"
              />
            </div>
          </Reveal>

          <Reveal variant="slide-right" delay={100} className="md:col-span-7">
            <h2 className="font-heading text-2xl font-bold tracking-tight text-navy-900 md:text-3xl">
              {t.home.coachTitle}
            </h2>
            <p className="mt-1.5 text-sm font-semibold text-cricket-orange-dark">
              {lang === 'hi'
                ? 'मुख्य कोच • लेवल 1 प्रमाणित • 5+ वर्षों का अनुभव'
                : 'Head Coach • Level 1 Certified • 5+ Years Experience'}
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
              {t.home.coachCopy}
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/about"
                className="btn-sheen inline-flex h-12 items-center justify-center rounded-xl bg-navy-900 px-6 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-navy-800 active:scale-[0.98]"
              >
                {t.common.learnMore}
              </Link>
              <Link
                href="/trial"
                className="inline-flex h-12 items-center justify-center rounded-xl border border-slate-300 bg-white px-6 text-sm font-bold text-navy-900 transition hover:bg-slate-50 active:scale-[0.98]"
              >
                {t.common.bookFreeTrial}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* HOSTEL PREVIEW */}
      <section className="scroll-mt-24 border-y border-slate-200/80 bg-surface-canvas py-14 md:scroll-mt-28 md:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 sm:px-6 md:grid-cols-2 md:gap-12 lg:px-8">
          <Reveal variant="scale-in">
            <HostelFacilityCard lang={lang} />
          </Reveal>

          <Reveal delay={90}>
            <h2 className="font-heading text-2xl font-bold tracking-tight text-navy-900 md:text-3xl">
              {t.home.hostelTitle}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">{t.home.hostelSub}</p>
            <ul className="mt-5 space-y-3 text-base text-slate-700">
              {t.home.hostelHighlights.map((item, idx) => (
                <li
                  key={item}
                  className="animate-hero-enter flex items-start gap-2.5"
                  style={{ animationDelay: `${idx * 70}ms` }}
                >
                  <Check className="mt-1 h-4 w-4 shrink-0 text-cricket-green" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7">
              <Link
                href="/hostel"
                className="btn-sheen inline-flex h-12 items-center justify-center rounded-xl bg-navy-900 px-6 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-navy-800 active:scale-[0.98]"
              >
                {t.common.viewHostel}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* GALLERY PREVIEW: Exact 6 balanced real photos (3x2 desktop, 2x3 mobile) */}
      <section
        id="gallery"
        className="scroll-mt-24 py-14 pt-16 md:scroll-mt-28 md:py-20 md:pt-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-heading text-2xl font-bold tracking-tight text-navy-900 md:text-3xl">
                {t.home.galleryTitle}
              </h2>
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
                    <div className="aspect-[4/3] overflow-hidden bg-navy-900">
                      <SmoothImage
                        src={item.url}
                        alt={caption}
                        className={`h-full w-full object-cover group-hover:scale-[1.04] ${
                          item.url.includes('coach.jpg') ? 'object-[50%_28%]' : 'object-center'
                        }`}
                      />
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

      {/* TESTIMONIALS */}
      <section className="scroll-mt-24 border-t border-slate-200/80 bg-surface-canvas py-14 md:scroll-mt-28 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-heading text-2xl font-bold tracking-tight text-navy-900 md:text-3xl">
              {t.home.testimonialsTitle}
            </h2>
          </Reveal>
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
            {testimonials.slice(0, 2).map((item, idx) => (
              <Reveal key={item.id} delay={idx * 85}>
                <article className="flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md sm:p-6">
                  <p className="flex-1 text-base leading-relaxed text-slate-700">
                    &ldquo;{lang === 'hi' ? item.quote_hi || item.quote : item.quote}&rdquo;
                  </p>
                  <div className="mt-4 text-sm font-bold text-navy-900">
                    {lang === 'hi' ? item.author_name_hi || item.author_name : item.author_name}
                    <span className="ml-2 font-normal text-slate-500">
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
      <section className="bg-navy-900 py-14 text-white md:py-20">
        <Reveal className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <h2 className="font-heading text-2xl font-bold tracking-tight text-white md:text-3xl">
              {t.home.ctaTitle}
            </h2>
            <p className="mt-2 text-base text-slate-300">{t.home.ctaSub}</p>
          </div>
          <Link
            href="/trial"
            className="btn-sheen inline-flex h-12 shrink-0 items-center justify-center rounded-xl bg-cricket-orange px-7 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-cricket-orange-dark active:scale-[0.98]"
          >
            {t.common.bookFreeTrial}
          </Link>
        </Reveal>
      </section>
    </div>
  );
}

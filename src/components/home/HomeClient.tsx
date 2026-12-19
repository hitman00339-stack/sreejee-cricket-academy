'use client';

import Link from 'next/link';
import {
  ArrowRight,
  Award,
  Bed,
  Calendar,
  CheckCircle2,
  HeartHandshake,
  MessageCircle,
  ShieldCheck,
  Star,
  Trophy,
  Users,
} from 'lucide-react';
import {
  AnimatedStatValue,
  AnimatedStumps,
  CricketBallIcon,
  CricketSeamDivider,
  HeroCricketScene,
  ScrollReveal,
} from '@/components/cricket/CricketAnimations';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import { buildWhatsAppLink } from '@/lib/security';
import type { PublicSiteData } from '@/lib/data';

const WHY_ICONS = [Award, Users, Bed, Trophy, ShieldCheck, HeartHandshake];

export default function HomeClient({ data }: { data: PublicSiteData }) {
  const { lang, t } = useLanguage();
  const { settings, feePlans, gallery, testimonials, studentOfMonth } = data;
  const waHref = buildWhatsAppLink(
    settings.whatsapp,
    lang === 'hi'
      ? 'नमस्ते राज यादव सर, मुझे श्री जी क्रिकेट अकादमी के बारे में जानकारी चाहिए।'
      : 'Hi Coach Raj Yadav, I would like to know more about Sree Jee Cricket Academy.'
  );

  const featuredPlans = feePlans.filter((p) => p.type === 'day' || p.type === 'hostel');

  return (
    <div className="bg-surface-canvas">
      {/* 1. Full-Bleed Hero with Golden Hour Turf Photo & Cricket Bowling Arc */}
      <section className="relative overflow-hidden bg-navy-950 text-white">
        <img
          src="/images/hero.jpg"
          alt="Young Indian cricketers practicing at Sree Jee Cricket Academy"
          className="animate-hero-drift absolute inset-0 h-full w-full object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/85 to-navy-900/35" />
        <HeroCricketScene />

        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-24 pt-16 sm:px-6 sm:pb-28 sm:pt-24 lg:px-8 lg:pb-32 lg:pt-28">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-cricket-orange/40 bg-cricket-orange/15 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-orange-200 backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-cricket-orange animate-pulse-dot" />
              <Award className="h-3.5 w-3.5 text-cricket-orange" />
              <span>{t.home.heroBadge}</span>
            </div>

            <h1 className="mt-5 font-heading text-3xl font-extrabold leading-[1.12] text-white sm:text-5xl lg:text-[3.35rem]">
              {t.home.heroTitle}
            </h1>

            <p className="mt-5 text-base leading-relaxed text-slate-200 sm:text-lg">
              {t.home.heroSub}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Link href="/admission" className="btn-primary text-base sm:px-7 sm:py-4">
                <span>{t.common.joinAcademy}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn-whatsapp text-base sm:px-7 sm:py-4">
                <MessageCircle className="h-5 w-5" />
                <span>{t.common.whatsappUs}</span>
              </a>
              <Link href="/trial" className="btn-outline-light text-base sm:px-6 sm:py-4">
                <Calendar className="h-4 w-4" />
                <span>{t.common.bookFreeTrial}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Quick Stats Bar */}
      <section className="relative z-10 mx-auto -mt-12 max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up">
          <div className="grid grid-cols-2 gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-card sm:gap-4 sm:p-6 lg:grid-cols-4">
            {t.home.stats.map((s) => (
              <div key={s.label} className="rounded-xl bg-surface-canvas px-4 py-4 text-center transition hover:bg-navy-50/70">
                <AnimatedStatValue value={s.value} />
                <div className="mt-1 text-xs font-bold uppercase tracking-wide text-slate-600">{s.label}</div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* 3. Why Choose Us (6 Points) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow">
            <CricketBallIcon className="h-4 w-4 animate-seam-spin-slow" />
            Sree Jee Advantage
          </span>
          <h2 className="mt-3 font-heading text-2xl font-extrabold text-navy-900 sm:text-4xl">
            {t.home.whyTitle}
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">{t.home.whySub}</p>
        </ScrollReveal>

        <div className="mt-8 flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-slate-400 lg:hidden">
          <span>{lang === 'hi' ? 'देखने के लिए स्वाइप करें' : 'Highlights'}</span>
          <span>{lang === 'hi' ? 'स्वाइप →' : 'Swipe →'}</span>
        </div>
        <div className="snap-rail no-scrollbar mt-3 lg:mt-12 lg:grid lg:grid-cols-3 lg:gap-5 lg:overflow-visible lg:pb-0">
          {t.home.whyPoints.map((pt, idx) => {
            const Icon = WHY_ICONS[idx] || Award;
            const accentClass =
              idx % 3 === 0
                ? 'bg-orange-50 text-cricket-orange'
                : idx % 3 === 1
                  ? 'bg-navy-50 text-navy-700'
                  : 'bg-green-50 text-cricket-green';
            return (
              <ScrollReveal
                key={pt.title}
                delay={idx * 60}
                className="w-[82vw] max-w-[310px] shrink-0 snap-start lg:w-auto lg:max-w-none"
              >
                <div className="card-surface pressable h-full p-6 transition duration-200 hover:-translate-y-1.5 hover:border-navy-200 hover:shadow-card-hover">
                  <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${accentClass}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-extrabold text-navy-900">{pt.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{pt.desc}</p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      <CricketSeamDivider />

      {/* 4. Programs & Transparent Fees Preview */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="section-eyebrow">Programs &amp; Fees</span>
              <h2 className="mt-3 font-heading text-2xl font-extrabold text-navy-900 sm:text-4xl">
                {t.home.programsTitle}
              </h2>
              <p className="mt-2 max-w-xl text-sm text-slate-600 sm:text-base">{t.home.programsSub}</p>
            </div>
            <Link href="/programs" className="btn-outline-navy shrink-0">
              <span>{t.common.viewAll}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="snap-rail no-scrollbar mt-10 lg:grid lg:grid-cols-2 lg:gap-6 lg:overflow-visible lg:pb-0">
            {featuredPlans.map((plan) => {
              const isHostel = plan.type === 'hostel';
              const title = lang === 'hi' ? plan.name_hi || plan.name : plan.name;
              const desc = lang === 'hi' ? plan.description_hi || plan.description : plan.description;
              return (
                <div
                  key={plan.id}
                  className={`relative flex w-[86vw] max-w-[380px] shrink-0 snap-start flex-col rounded-3xl border p-6 shadow-card transition duration-200 hover:-translate-y-1 sm:p-8 lg:w-auto lg:max-w-none ${
                    isHostel
                      ? 'border-navy-900 bg-navy-900 text-white'
                      : 'border-slate-200 bg-surface-canvas text-navy-900'
                  }`}
                >
                  {isHostel ? (
                    <span className="absolute right-5 top-5 rounded-full bg-cricket-orange px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white sm:right-6 sm:top-6 sm:text-[11px]">
                      {lang === 'hi' ? 'लोकप्रिय • ~25 बेड' : 'Popular • ~25 Beds'}
                    </span>
                  ) : null}
                  <h3 className={`pr-24 font-heading text-xl font-extrabold ${isHostel ? 'text-white' : 'text-navy-900'}`}>
                    {title}
                  </h3>
                  <div className="mt-4 flex items-baseline gap-1.5">
                    <span className={`font-heading text-4xl font-extrabold tabular-nums ${isHostel ? 'text-cricket-orange' : 'text-navy-900'}`}>
                      ₹{Number(plan.amount).toLocaleString('en-IN')}
                    </span>
                    <span className={`text-sm font-semibold ${isHostel ? 'text-slate-300' : 'text-slate-500'}`}>
                      {t.common.perMonth}
                    </span>
                  </div>
                  <p className={`mt-3 text-sm leading-relaxed ${isHostel ? 'text-slate-300' : 'text-slate-600'}`}>
                    {desc}
                  </p>
                  <ul className="mt-6 space-y-2.5 text-sm">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className={`mt-0.5 h-4 w-4 shrink-0 ${isHostel ? 'text-green-400' : 'text-cricket-green'}`}
                        />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link
                      href={`/admission?program=${plan.type}`}
                      className={isHostel ? 'btn-primary' : 'btn-navy'}
                    >
                      <span>{t.common.joinAcademy}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href="/trial"
                      className={isHostel ? 'btn-outline-light' : 'btn-outline-navy'}
                    >
                      {t.common.bookFreeTrial}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Hostel Preview */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-navy-900 shadow-card">
            <img
              src="/images/hostel.svg"
              alt="Sree Jee Cricket Academy clean student hostel facility"
              className="aspect-[16/10] w-full object-cover"
            />
          </div>

          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-green-100 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-cricket-green-dark">
              <Bed className="h-3.5 w-3.5" />
              {t.home.hostelBadge}
            </span>
            <h2 className="mt-3 font-heading text-2xl font-extrabold text-navy-900 sm:text-4xl">
              {t.home.hostelTitle}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">{t.home.hostelSub}</p>
            <ul className="mt-6 space-y-3 text-sm font-semibold text-navy-900">
              {t.home.hostelHighlights.map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-cricket-green" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/hostel" className="btn-navy">
                <span>{t.common.enquireHostel}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
                <MessageCircle className="h-4 w-4" />
                <span>{t.common.whatsappUs}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Coach Raj Yadav ("Sherra") Spotlight — Real Ground Portrait */}
      <section className="relative overflow-hidden bg-navy-900 py-16 text-white pitch-pattern sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <ScrollReveal direction="left" className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm lg:mx-0">
              <div className="absolute -inset-2 rounded-[2rem] bg-gradient-to-tr from-cricket-orange/40 via-transparent to-cricket-green/35 blur-xl" aria-hidden="true" />
              <div className="relative overflow-hidden rounded-3xl border-2 border-white/20 bg-navy-800 shadow-2xl">
                <img
                  src="/images/coach.jpg"
                  alt='Coach Raj Yadav ("Sherra") inside Sree Jee Cricket Academy practice nets'
                  className="aspect-[4/5] w-full object-cover object-[50%_26%]"
                />
                <div className="inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/90 via-navy-950/35 to-transparent p-4 absolute">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-cricket-orange">Head Coach • In The Nets</div>
                  <div className="font-heading text-base font-extrabold text-white">Raj Yadav (&ldquo;Sherra&rdquo;)</div>
                </div>
              </div>
              <div className="animate-cricket-float absolute -right-3 -top-4 flex items-center gap-2 rounded-2xl border border-white/20 bg-navy-950/95 px-3.5 py-2 shadow-xl backdrop-blur">
                <CricketBallIcon className="h-6 w-6 animate-seam-spin" />
                <div className="leading-tight">
                  <div className="text-[10px] font-extrabold uppercase tracking-wider text-cricket-orange">5+ Years</div>
                  <div className="text-xs font-bold text-white">Level 1 Coach</div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={120} className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-cricket-orange/20 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-orange-200">
                {t.home.coachBadge}
              </span>
              <AnimatedStumps className="h-9 w-9" />
            </div>
            <h2 className="mt-4 font-heading text-3xl font-extrabold text-white sm:text-4xl">
              {t.home.coachTitle}
            </h2>
            <p className="mt-2 text-sm font-bold text-cricket-orange">
              Level 1 Certified Cricket Coach &bull; 5+ Years Experience &bull; Mentor Beyond Certification
            </p>
            <p className="mt-5 text-base leading-relaxed text-slate-200">{t.home.coachCopy}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/about" className="btn-primary">
                <span>{t.common.learnMore}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/trial" className="btn-outline-light">
                {t.common.bookFreeTrial}
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <CricketSeamDivider />

      {/* 7. Gallery Preview */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="section-eyebrow">Gallery</span>
            <h2 className="mt-3 font-heading text-2xl font-extrabold text-navy-900 sm:text-4xl">
              {t.home.galleryTitle}
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">{t.home.gallerySub}</p>
          </div>
          <Link href="/gallery" className="btn-outline-navy shrink-0">
            <span>{t.common.viewAll}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.slice(0, 3).map((item) => (
            <Link
              key={item.id}
              href="/gallery"
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-navy-900 shadow-card"
            >
              <img
                src={item.url}
                alt={lang === 'hi' ? item.caption_hi : item.caption}
                loading="lazy"
                decoding="async"
                className={`aspect-[4/3] w-full object-cover transition duration-300 group-hover:scale-105 ${
                  item.url.includes('coach.jpg') ? 'object-[50%_26%]' : 'object-center'
                }`}
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/90 via-navy-950/40 to-transparent p-4">
                <p className="text-sm font-bold text-white">
                  {lang === 'hi' ? item.caption_hi : item.caption}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 8. Testimonials + Student of the Month */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="section-eyebrow">Reviews</span>
            <h2 className="mt-3 font-heading text-2xl font-extrabold text-navy-900 sm:text-4xl">
              {t.home.testimonialsTitle}
            </h2>
          </div>

          <div className="mt-10 snap-rail no-scrollbar md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:pb-0">
            {testimonials.map((item) => (
              <article
                key={item.id}
                className="flex w-[84vw] max-w-[330px] shrink-0 snap-start flex-col rounded-3xl border border-slate-200/90 bg-surface-canvas p-6 shadow-sm md:w-auto md:max-w-none"
              >
                <div className="mb-3 flex gap-1 text-cricket-gold" aria-label={`${item.rating} stars`}>
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="flex-1 text-sm leading-relaxed text-slate-700">
                  &ldquo;{lang === 'hi' ? item.quote_hi || item.quote : item.quote}&rdquo;
                </p>
                <div className="mt-5 border-t border-slate-200 pt-3">
                  <div className="font-heading text-sm font-extrabold text-navy-900">
                    {lang === 'hi' ? item.author_name_hi || item.author_name : item.author_name}
                  </div>
                  <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    {item.role === 'parent' ? (lang === 'hi' ? 'अभिभावक' : 'Parent') : lang === 'hi' ? 'खिलाड़ी' : 'Student'}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {studentOfMonth?.active ? (
            <div className="mt-10 flex flex-col items-center justify-between gap-6 rounded-3xl border border-orange-200 bg-gradient-to-r from-orange-50 via-white to-green-50 p-6 sm:flex-row sm:p-8">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-cricket-orange text-white shadow-cta">
                  <Trophy className="h-7 w-7" />
                </div>
                <div>
                  <div className="text-xs font-extrabold uppercase tracking-wider text-cricket-orange">
                    {t.achievements.somBadge} &bull; {studentOfMonth.month}
                  </div>
                  <div className="font-heading text-xl font-extrabold text-navy-900">
                    {studentOfMonth.display_name}
                  </div>
                  <p className="mt-1 max-w-2xl text-sm text-slate-600">
                    {lang === 'hi' ? studentOfMonth.reason_hi || studentOfMonth.reason : studentOfMonth.reason}
                  </p>
                </div>
              </div>
              <Link href="/achievements" className="btn-navy shrink-0">
                <span>{t.nav.achievements}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : null}
        </div>
      </section>

      {/* 9. Final CTA Banner */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl bg-navy-900 px-6 py-12 text-center text-white pitch-pattern shadow-card sm:px-12 sm:py-16">
          <h2 className="font-heading text-2xl font-extrabold text-white sm:text-4xl">
            {t.home.ctaTitle}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-200 sm:text-base">
            {t.home.ctaSub}
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/admission" className="btn-primary text-base">
              <span>{t.common.joinAcademy}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/trial" className="btn-outline-light text-base">
              <Calendar className="h-4 w-4" />
              <span>{t.common.bookFreeTrial}</span>
            </Link>
            <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn-whatsapp text-base">
              <MessageCircle className="h-5 w-5" />
              <span>{t.common.whatsappUs}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

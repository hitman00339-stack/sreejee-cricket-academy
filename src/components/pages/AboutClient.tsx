'use client';

import Link from 'next/link';
import { ArrowRight, Award, HeartHandshake, ShieldCheck, Trophy } from 'lucide-react';
import {
  AnimatedStumps,
  CricketBallIcon,
  CricketSeamDivider,
  ScrollReveal,
} from '@/components/cricket/CricketAnimations';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import type { PublicSiteData } from '@/lib/data';

export default function AboutClient({ data }: { data: PublicSiteData }) {
  const { lang, t } = useLanguage();

  return (
    <div>
      <section className="bg-navy-900 py-14 text-white pitch-pattern sm:py-20">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-cricket-orange/20 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-orange-200">
            <Award className="h-3.5 w-3.5 text-cricket-orange" />
            {t.home.coachBadge}
          </span>
          <h1 className="mt-4 font-heading text-3xl font-extrabold text-white sm:text-5xl">{t.about.title}</h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-200 sm:text-base">{t.about.sub}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <ScrollReveal direction="left" className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm">
              <div className="overflow-hidden rounded-3xl border-2 border-navy-100 bg-navy-900 shadow-card">
                <img
                  src="/images/coach.jpg"
                  alt='Coach Raj Yadav ("Sherra") inside Sree Jee Cricket Academy nets'
                  decoding="async"
                  className="aspect-[4/5] w-full object-cover object-[50%_26%]"
                />
              </div>
              <div className="animate-cricket-float absolute -right-3 -top-4 flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3 py-2 shadow-lg">
                <CricketBallIcon className="h-5 w-5 animate-seam-spin" />
                <span className="text-[11px] font-extrabold text-navy-900">Real Nets</span>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3 text-center">
              <div className="card-surface p-4">
                <div className="font-heading text-2xl font-extrabold text-navy-900">5+ Yrs</div>
                <div className="text-xs font-bold text-slate-500">Ground Experience</div>
              </div>
              <div className="card-surface p-4">
                <div className="font-heading text-2xl font-extrabold text-cricket-orange">Level 1</div>
                <div className="text-xs font-bold text-slate-500">Certified Coach</div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={100} className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <h2 className="font-heading text-2xl font-extrabold text-navy-900 sm:text-4xl">
                {t.about.storyHeading}
              </h2>
              <div className="hidden rounded-xl bg-navy-900 p-1.5 sm:block">
                <AnimatedStumps className="h-8 w-8" />
              </div>
            </div>
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-700 sm:text-base">
              <p>{t.about.p1}</p>
              <p>{t.about.p2}</p>
              <p>{t.about.p3}</p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {t.about.pillars.map((p, i) => {
                const Icon = i === 0 ? ShieldCheck : i === 1 ? Trophy : HeartHandshake;
                return (
                  <div key={p.title} className="rounded-2xl border border-slate-200 bg-white p-5">
                    <Icon className="h-6 w-6 text-cricket-orange" />
                    <h3 className="mt-3 font-heading text-sm font-extrabold text-navy-900">{p.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{p.desc}</p>
                  </div>
                );
              })}
            </div>
          </ScrollReveal>
        </div>
      </section>

      <CricketSeamDivider />

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-extrabold text-navy-900 sm:text-3xl">
            {t.achievements.newsTitle}
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {data.achievements.slice(0, 3).map((item) => (
              <div key={item.id} className="card-surface overflow-hidden">
                {item.image_url ? (
                  <img src={item.image_url} alt={item.title} className="aspect-[16/10] w-full object-cover" />
                ) : null}
                <div className="p-5">
                  <span className="inline-block rounded-full bg-navy-100 px-2.5 py-0.5 text-[11px] font-extrabold text-navy-800">
                    {item.badge}
                  </span>
                  <h3 className="mt-3 font-heading text-base font-extrabold text-navy-900">
                    {lang === 'hi' ? item.title_hi || item.title : item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {lang === 'hi' ? item.body_hi || item.body : item.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link href="/admission" className="btn-primary">
              <span>{t.common.joinAcademy}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/trial" className="btn-outline-navy">
              {t.common.bookFreeTrial}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

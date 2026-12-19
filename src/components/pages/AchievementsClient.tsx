'use client';

import Link from 'next/link';
import { Award, Calendar, MapPin, Trophy } from 'lucide-react';
import { AnimatedStumps, CricketBallIcon, ScrollReveal } from '@/components/cricket/CricketAnimations';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import type { PublicSiteData } from '@/lib/data';

export default function AchievementsClient({ data }: { data: PublicSiteData }) {
  const { lang, t } = useLanguage();
  const som = data.studentOfMonth;

  return (
    <div className="bg-surface-canvas pb-20">
      <section className="bg-navy-900 py-14 text-white sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-cricket-orange">
            {t.nav.achievements}
          </span>
          <h1 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">{t.achievements.title}</h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">{t.achievements.sub}</p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-14 px-4 pt-12 sm:px-6">
        {/* Student of the Month Spotlight */}
        <ScrollReveal direction="scale">
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-900 via-navy-800 to-navy-950 p-6 text-white shadow-xl sm:p-10">
          <div className="animate-cricket-float pointer-events-none absolute right-6 top-6 hidden items-center gap-2 opacity-80 sm:flex">
            <CricketBallIcon className="h-8 w-8 animate-seam-spin-slow" />
            <AnimatedStumps className="h-9 w-9" />
          </div>
          <div className="grid items-center gap-8 md:grid-cols-12">
            <div className="md:col-span-4">
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-navy-950">
                <img
                  src={som.photo_url || '/images/match.svg'}
                  alt={som.display_name}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
            <div className="md:col-span-8">
              <span className="inline-flex items-center gap-2 rounded-full bg-cricket-orange px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-white">
                <Award className="h-4 w-4" />
                {t.achievements.somBadge} • {som.month}
              </span>
              <h2 className="mt-4 text-2xl font-extrabold text-white sm:text-3xl">{som.display_name}</h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
                {lang === 'hi' ? som.reason_hi || som.reason : som.reason}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/trial" className="btn-primary">
                  {t.common.bookFreeTrial}
                </Link>
                <Link href="/admission" className="btn-outline-light">
                  {t.common.joinAcademy}
                </Link>
              </div>
            </div>
          </div>
        </section>
        </ScrollReveal>

        {/* Tournaments */}
        <section>
          <div className="flex items-center gap-2.5">
            <Trophy className="h-6 w-6 text-cricket-orange" />
            <h2 className="text-2xl font-extrabold text-navy-900">{t.achievements.tournamentsTitle}</h2>
          </div>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {data.tournaments.map((item) => (
              <div key={item.id} className="card-surface p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-500">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-50 px-3 py-1 text-navy-800">
                    <Calendar className="h-3.5 w-3.5" />
                    {item.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-cricket-orange" />
                    {lang === 'hi' ? item.venue_hi || item.venue : item.venue}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-extrabold text-navy-900">
                  {lang === 'hi' ? item.title_hi || item.title : item.title}
                </h3>
                <p className="mt-2 text-sm font-medium text-cricket-green-dark">
                  {lang === 'hi' ? item.result_summary_hi || item.result_summary : item.result_summary}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* News & Highlights */}
        <section>
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-2xl font-extrabold text-navy-900">{t.achievements.newsTitle}</h2>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 md:hidden">
              {lang === 'hi' ? 'स्वाइप →' : 'Swipe →'}
            </span>
          </div>
          <div className="snap-rail no-scrollbar mt-6 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0">
            {data.achievements.map((news) => (
              <article
                key={news.id}
                className="card-surface w-[84vw] max-w-[340px] shrink-0 snap-start overflow-hidden md:w-auto md:max-w-none"
              >
                {news.image_url && (
                  <div className="aspect-[16/10] w-full overflow-hidden bg-navy-900">
                    <img
                      src={news.image_url}
                      alt={lang === 'hi' ? news.title_hi : news.title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}
                <div className="p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-cricket-orange/15 px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-cricket-orange-dark">
                      {news.badge}
                    </span>
                    <span className="text-xs font-medium text-slate-400">{news.published_at}</span>
                  </div>
                  <h3 className="mt-3 text-base font-extrabold text-navy-900">
                    {lang === 'hi' ? news.title_hi || news.title : news.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {lang === 'hi' ? news.body_hi || news.body : news.body}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

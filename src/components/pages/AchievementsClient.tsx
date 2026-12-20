'use client';

import Link from 'next/link';
import { Reveal, SmoothImage } from '@/components/motion/Reveal';
import { AchievementsMarquee, MaskedHeadline, PitchLineDraw } from '@/components/motion/CricketMotion';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import type { PublicSiteData } from '@/lib/data';

export default function AchievementsClient({ data }: { data: PublicSiteData }) {
  const { lang, t } = useLanguage();
  const som = data.studentOfMonth;
  const tickerItems =
    lang === 'hi'
      ? [
          ...(som?.active ? [`माह का श्रेष्ठ खिलाड़ी: ${som.display_name}`] : []),
          ...data.tournaments.map((tr) => `${tr.title_hi || tr.title} — ${tr.result_summary_hi || tr.result_summary}`),
          'हर सप्ताहांत अभ्यास मैच व अनुशासन मूल्यांकन',
        ]
      : [
          ...(som?.active ? [`Student of the Month: ${som.display_name}`] : []),
          ...data.tournaments.map((tr) => `${tr.title} — ${tr.result_summary}`),
          'Weekend Practice Matches & Performance Tracking',
        ];

  return (
    <div className="bg-white pb-16">
      <section className="scroll-mt-24 border-b border-slate-200/80 bg-surface-canvas pb-14 pt-8 md:scroll-mt-28 md:pb-20 md:pt-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <MaskedHeadline
            as="h1"
            immediate
            lines={[t.achievements.title]}
            className="font-heading text-3xl font-extrabold leading-tight tracking-tight text-navy-900 sm:text-4xl md:text-5xl"
          />
          <p
            className="animate-hero-enter mt-3 max-w-2xl text-base leading-relaxed text-slate-600"
            style={{ animationDelay: '80ms' }}
          >
            {t.achievements.sub}
          </p>
        </div>
      </section>

      {tickerItems.length > 0 && <AchievementsMarquee items={tickerItems} />}

      <div className="mx-auto max-w-6xl space-y-14 px-4 py-14 sm:px-6 md:py-20 lg:px-8">
        {/* Student of the Month */}
        {som?.active && (
          <Reveal variant="scale-in">
          <section className="relative grid grid-cols-1 items-center gap-6 overflow-hidden rounded-2xl border border-slate-200/80 bg-navy-900 p-5 text-white shadow-sm sm:p-8 md:grid-cols-12">
            <div
              className="animate-floodlight pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-cricket-orange/20 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-xl bg-navy-950 md:col-span-4">
              <SmoothImage
                src={som.photo_url || '/images/fast-bowl.jpg'}
                alt={som.display_name}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="md:col-span-8">
              <div className="text-sm font-semibold text-cricket-orange">
                {t.achievements.somBadge} • {som.month}
              </div>
              <h2 className="mt-2 font-heading text-2xl font-bold text-white md:text-3xl">
                {som.display_name}
              </h2>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-300">
                {lang === 'hi' ? som.reason_hi || som.reason : som.reason}
              </p>
              <div className="mt-6">
                <Link
                  href="/trial"
                  className="inline-flex h-12 items-center justify-center rounded-xl bg-cricket-orange px-6 text-sm font-bold text-white hover:bg-cricket-orange-dark"
                >
                  {t.common.bookFreeTrial}
                </Link>
              </div>
            </div>
          </section>
          </Reveal>
        )}

        {/* Tournaments list */}
        <PitchLineDraw />
        <section>
          <h2 className="font-heading text-2xl font-bold tracking-tight text-navy-900 md:text-3xl">
            {t.achievements.tournamentsTitle}
          </h2>
          <ul className="mt-6 divide-y divide-slate-200 rounded-2xl border border-slate-200/80 bg-white shadow-sm">
            {data.tournaments.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 70}>
                <li className="flex flex-col gap-1 p-5 transition hover:bg-slate-50/70 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:p-6">
                  <div>
                    <h3 className="font-heading text-lg font-bold text-navy-900">
                      {lang === 'hi' ? item.title_hi || item.title : item.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                      {item.date} • {lang === 'hi' ? item.venue_hi || item.venue : item.venue}
                    </p>
                  </div>
                  <p className="text-sm font-semibold text-cricket-green-dark sm:text-right">
                    {lang === 'hi' ? item.result_summary_hi || item.result_summary : item.result_summary}
                  </p>
                </li>
              </Reveal>
            ))}
          </ul>
        </section>

        {/* Updates */}
        <section>
          <h2 className="font-heading text-2xl font-bold tracking-tight text-navy-900 md:text-3xl">
            {t.achievements.newsTitle}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
            {data.achievements.map((news, idx) => (
              <Reveal key={news.id} delay={idx * 75}>
                <article className="group h-full overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md">
                  {news.image_url && (
                    <div className="aspect-[16/9] w-full overflow-hidden bg-navy-900">
                      <SmoothImage
                        src={news.image_url}
                        alt={lang === 'hi' ? news.title_hi : news.title}
                        className="h-full w-full object-cover group-hover:scale-[1.04]"
                      />
                    </div>
                  )}
                  <div className="p-5 sm:p-6">
                    <div className="text-sm text-slate-500">{news.published_at}</div>
                    <h3 className="mt-1 font-heading text-lg font-bold text-navy-900">
                      {lang === 'hi' ? news.title_hi || news.title : news.title}
                    </h3>
                    <p className="mt-2 text-base leading-relaxed text-slate-600">
                      {lang === 'hi' ? news.body_hi || news.body : news.body}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

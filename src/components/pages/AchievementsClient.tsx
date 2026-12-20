'use client';

import Link from 'next/link';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import type { PublicSiteData } from '@/lib/data';

export default function AchievementsClient({ data }: { data: PublicSiteData }) {
  const { lang, t } = useLanguage();
  const som = data.studentOfMonth;

  return (
    <div className="bg-white pb-16">
      <section className="scroll-mt-24 border-b border-slate-200/80 bg-surface-canvas pb-14 pt-8 md:scroll-mt-28 md:pb-20 md:pt-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading text-3xl font-extrabold leading-tight tracking-tight text-navy-900 sm:text-4xl md:text-5xl">
            {t.achievements.title}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">{t.achievements.sub}</p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-14 px-4 py-14 sm:px-6 md:py-20 lg:px-8">
        {/* Student of the Month */}
        {som?.active && (
          <section className="grid grid-cols-1 items-center gap-6 overflow-hidden rounded-2xl border border-slate-200/80 bg-navy-900 p-5 text-white shadow-sm sm:p-8 md:grid-cols-12">
            <div className="overflow-hidden rounded-xl bg-navy-950 md:col-span-4">
              <img
                src={som.photo_url || '/images/fast-bowl.jpg'}
                alt={som.display_name}
                decoding="async"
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
        )}

        {/* Tournaments list */}
        <section>
          <h2 className="font-heading text-2xl font-bold tracking-tight text-navy-900 md:text-3xl">
            {t.achievements.tournamentsTitle}
          </h2>
          <ul className="mt-6 divide-y divide-slate-200 rounded-2xl border border-slate-200/80 bg-white shadow-sm">
            {data.tournaments.map((item) => (
              <li key={item.id} className="flex flex-col gap-1 p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:p-6">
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
            ))}
          </ul>
        </section>

        {/* Updates */}
        <section>
          <h2 className="font-heading text-2xl font-bold tracking-tight text-navy-900 md:text-3xl">
            {t.achievements.newsTitle}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
            {data.achievements.map((news) => (
              <article
                key={news.id}
                className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm"
              >
                {news.image_url && (
                  <div className="aspect-[16/9] w-full overflow-hidden bg-navy-900">
                    <img
                      src={news.image_url}
                      alt={lang === 'hi' ? news.title_hi : news.title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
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
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

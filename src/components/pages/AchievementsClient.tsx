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
      <section className="scroll-mt-20 border-b border-slate-200/80 bg-surface-canvas pb-8 pt-6 md:scroll-mt-28 md:pb-20 md:pt-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <MaskedHeadline
            as="h1"
            immediate
            lines={[t.achievements.title]}
            className="font-heading text-[28px] font-extrabold leading-[1.15] tracking-tight text-navy-900 sm:text-4xl md:text-5xl"
          />
          <p
            className="animate-hero-enter mt-2.5 line-clamp-2 max-w-2xl text-[15px] leading-relaxed text-slate-600 md:mt-3 md:line-clamp-none md:text-base"
            style={{ animationDelay: '80ms' }}
          >
            {t.achievements.sub}
          </p>
        </div>
      </section>

      {tickerItems.length > 0 && (
        <div className="hidden md:block">
          <AchievementsMarquee items={tickerItems} />
        </div>
      )}

      <div className="mx-auto max-w-6xl space-y-10 px-4 py-10 sm:px-6 md:space-y-14 md:py-20 lg:px-8">
        {/* Student of the Month */}
        {som?.active && (
          <Reveal variant="scale-in">
          <section className="relative grid grid-cols-1 items-center gap-4 overflow-hidden rounded-2xl border border-slate-200/80 bg-navy-900 p-4 text-white shadow-sm md:grid-cols-12 md:gap-6 md:p-8">
            <div
              className="pointer-events-none absolute -right-12 -top-12 hidden h-44 w-44 rounded-full bg-cricket-orange/20 blur-3xl md:block md:animate-floodlight"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-xl bg-navy-950 md:col-span-4">
              <SmoothImage
                src={som.photo_url || '/images/fast-bowl.jpg'}
                alt={som.display_name}
                className="aspect-[16/10] max-h-[200px] w-full object-cover md:aspect-[4/3] md:max-h-none"
              />
            </div>
            <div className="md:col-span-8">
              <div className="text-xs font-semibold text-cricket-orange md:text-sm">
                {t.achievements.somBadge} • {som.month}
              </div>
              <h2 className="mt-1 font-heading text-xl font-bold text-white md:mt-2 md:text-3xl">
                {som.display_name}
              </h2>
              <p className="mt-2 line-clamp-3 max-w-xl text-sm leading-relaxed text-slate-300 md:mt-3 md:line-clamp-none md:text-base">
                {lang === 'hi' ? som.reason_hi || som.reason : som.reason}
              </p>
              <div className="mt-4 md:mt-6">
                <Link
                  href="/trial"
                  className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-cricket-orange px-6 text-sm font-bold text-white hover:bg-cricket-orange-dark sm:w-auto md:h-12"
                >
                  {t.common.bookFreeTrial}
                </Link>
              </div>
            </div>
          </section>
          </Reveal>
        )}

        {/* Tournaments list */}
        <PitchLineDraw className="hidden md:block" />
        <section>
          <h2 className="mb-4 font-heading text-[22px] font-bold leading-tight tracking-tight text-navy-900 md:mb-6 md:text-3xl">
            {t.achievements.tournamentsTitle}
          </h2>
          <ul className="divide-y divide-slate-200 rounded-2xl border border-slate-200/80 bg-white shadow-sm">
            {data.tournaments.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 55}>
                <li className="flex flex-col gap-1 p-4 transition hover:bg-slate-50/70 sm:flex-row sm:items-center sm:justify-between sm:gap-6 md:p-6">
                  <div>
                    <h3 className="font-heading text-base font-bold text-navy-900 md:text-lg">
                      {lang === 'hi' ? item.title_hi || item.title : item.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-500 md:mt-1 md:text-sm">
                      {item.date} • {lang === 'hi' ? item.venue_hi || item.venue : item.venue}
                    </p>
                  </div>
                  <p className="text-xs font-semibold text-cricket-green-dark sm:text-right md:text-sm">
                    {lang === 'hi' ? item.result_summary_hi || item.result_summary : item.result_summary}
                  </p>
                </li>
              </Reveal>
            ))}
          </ul>
        </section>

        {/* Updates */}
        <section>
          <h2 className="mb-4 font-heading text-[22px] font-bold leading-tight tracking-tight text-navy-900 md:mb-6 md:text-3xl">
            {t.achievements.newsTitle}
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
            {data.achievements.map((news, idx) => (
              <Reveal key={news.id} delay={idx * 60}>
                <article className="group h-full overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition duration-200 md:hover:-translate-y-1 md:hover:shadow-md">
                  {news.image_url && (
                    <div className="aspect-[16/9] max-h-[190px] w-full overflow-hidden bg-navy-900 md:max-h-none">
                      <SmoothImage
                        src={news.image_url}
                        alt={lang === 'hi' ? news.title_hi : news.title}
                        className="h-full w-full object-cover md:group-hover:scale-[1.04]"
                      />
                    </div>
                  )}
                  <div className="p-4 md:p-6">
                    <div className="text-xs text-slate-500 md:text-sm">{news.published_at}</div>
                    <h3 className="mt-0.5 font-heading text-base font-bold text-navy-900 md:mt-1 md:text-lg">
                      {lang === 'hi' ? news.title_hi || news.title : news.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-600 md:mt-2 md:line-clamp-none md:text-base">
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

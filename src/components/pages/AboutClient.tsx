'use client';

import Link from 'next/link';
import { Check } from 'lucide-react';
import { CountUp, Reveal } from '@/components/motion/Reveal';
import { CoachBioDrawer, MaskedHeadline, PitchLineDraw } from '@/components/motion/CricketMotion';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import type { PublicSiteData } from '@/lib/data';

export default function AboutClient({ data }: { data: PublicSiteData }) {
  const { lang, t } = useLanguage();

  return (
    <div className="bg-white">
      <section className="scroll-mt-20 border-b border-slate-200/80 bg-surface-canvas pb-8 pt-6 md:scroll-mt-28 md:pb-20 md:pt-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <MaskedHeadline
            as="h1"
            immediate
            lines={[t.about.title]}
            className="font-heading text-[28px] font-extrabold leading-[1.15] tracking-tight text-navy-900 sm:text-4xl md:text-5xl"
          />
          <p
            className="animate-hero-enter mt-2.5 line-clamp-2 max-w-2xl text-[15px] leading-relaxed text-slate-600 md:mt-3 md:line-clamp-none md:text-base"
            style={{ animationDelay: '80ms' }}
          >
            {t.about.sub}
          </p>
        </div>
      </section>

      <section className="scroll-mt-20 py-10 md:scroll-mt-28 md:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-6 px-4 sm:px-6 md:grid-cols-12 md:gap-10 lg:px-8">
          <Reveal variant="slide-left" className="md:col-span-5">
            <CoachBioDrawer lang={lang} />
            <div className="mx-auto mt-3 grid max-w-sm grid-cols-2 gap-2.5 text-center md:mx-0 md:mt-4 md:gap-3">
              <div className="rounded-2xl border border-slate-200/80 bg-surface-canvas p-3.5 transition md:p-4 md:hover:-translate-y-0.5">
                <CountUp value="5+ Yrs" className="font-heading text-xl font-extrabold text-navy-900 md:text-2xl" />
                <div className="text-xs text-slate-500 md:text-sm">Experience</div>
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-surface-canvas p-3.5 transition md:p-4 md:hover:-translate-y-0.5">
                <div className="font-heading text-xl font-extrabold text-navy-900 md:text-2xl">Level 1</div>
                <div className="text-xs text-slate-500 md:text-sm">Certified</div>
              </div>
            </div>
          </Reveal>

          <Reveal variant="slide-right" delay={70} className="md:col-span-7">
            <h2 className="font-heading text-[22px] font-bold leading-tight tracking-tight text-navy-900 md:text-3xl">
              {t.about.storyHeading}
            </h2>
            <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-slate-600 md:mt-5 md:space-y-4 md:text-base">
              <p>{t.about.p1}</p>
              <p>{t.about.p2}</p>
              <p className="hidden md:block">{t.about.p3}</p>
            </div>

            <ul className="mt-6 space-y-2.5 border-t border-slate-200 pt-5 md:mt-8 md:space-y-3 md:pt-6">
              {t.about.pillars.map((p, idx) => (
                <li
                  key={p.title}
                  className="animate-hero-enter flex items-start gap-2.5 md:gap-3"
                  style={{ animationDelay: `${140 + idx * 60}ms` }}
                >
                  <Check
                    className="animate-check-pop mt-1 h-4 w-4 shrink-0 text-cricket-green"
                    style={{ animationDelay: `${180 + idx * 60}ms` }}
                  />
                  <div className="text-sm text-slate-700 md:text-base">
                    <span className="font-bold text-navy-900">{p.title}:</span> {p.desc}
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-6 grid grid-cols-2 gap-2.5 sm:flex sm:flex-row sm:gap-3 md:mt-8">
              <Link
                href="/admission"
                className="btn-seam inline-flex h-11 items-center justify-center rounded-xl bg-cricket-orange px-4 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-cricket-orange-dark active:scale-[0.98] md:h-12 md:px-6"
              >
                {t.common.joinAcademy}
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

      {data.achievements.length > 0 && (
        <>
          <PitchLineDraw className="hidden py-2 md:block" />
          <section className="scroll-mt-20 border-t border-slate-200/80 bg-surface-canvas py-10 md:scroll-mt-28 md:py-20">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <Reveal className="mb-6 md:mb-10">
                <h2 className="font-heading text-[22px] font-bold leading-tight tracking-tight text-navy-900 md:text-3xl">
                  {t.achievements.newsTitle}
                </h2>
              </Reveal>
              <ul className="divide-y divide-slate-200 rounded-2xl border border-slate-200/80 bg-white shadow-sm">
                {data.achievements.slice(0, 3).map((item, idx) => (
                  <Reveal key={item.id} delay={idx * 60}>
                    <li className="p-4 transition hover:bg-slate-50/70 md:p-6">
                      <div className="text-xs text-slate-500 md:text-sm">{item.published_at}</div>
                      <h3 className="mt-0.5 font-heading text-base font-bold text-navy-900 md:mt-1 md:text-lg">
                        {lang === 'hi' ? item.title_hi || item.title : item.title}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-slate-600 md:line-clamp-none md:text-base">
                        {lang === 'hi' ? item.body_hi || item.body : item.body}
                      </p>
                    </li>
                  </Reveal>
                ))}
              </ul>
            </div>
          </section>
        </>
      )}
    </div>
  );
}

'use client';

import Link from 'next/link';
import { Check } from 'lucide-react';
import { CountUp, Reveal, SmoothImage } from '@/components/motion/Reveal';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import type { PublicSiteData } from '@/lib/data';

export default function AboutClient({ data }: { data: PublicSiteData }) {
  const { lang, t } = useLanguage();

  return (
    <div className="bg-white">
      <section className="scroll-mt-24 border-b border-slate-200/80 bg-surface-canvas pb-14 pt-8 md:scroll-mt-28 md:pb-20 md:pt-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h1 className="animate-hero-enter font-heading text-3xl font-extrabold leading-tight tracking-tight text-navy-900 sm:text-4xl md:text-5xl">
            {t.about.title}
          </h1>
          <p
            className="animate-hero-enter mt-3 max-w-2xl text-base leading-relaxed text-slate-600"
            style={{ animationDelay: '80ms' }}
          >
            {t.about.sub}
          </p>
        </div>
      </section>

      <section className="scroll-mt-24 py-14 md:scroll-mt-28 md:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-10 px-4 sm:px-6 md:grid-cols-12 lg:px-8">
          <Reveal variant="slide-left" className="md:col-span-5">
            <div className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-navy-900 shadow-sm">
              <SmoothImage
                src="/images/coach.jpg"
                alt="Coach Raj Yadav (Sherra) inside Sree Jee Cricket Academy nets"
                eager
                className="aspect-[4/5] w-full object-cover object-[50%_28%] group-hover:scale-[1.03]"
              />
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3 text-center">
              <div className="rounded-2xl border border-slate-200/80 bg-surface-canvas p-4 transition hover:-translate-y-0.5">
                <CountUp value="5+ Yrs" className="font-heading text-2xl font-extrabold text-navy-900" />
                <div className="text-sm text-slate-500">Experience</div>
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-surface-canvas p-4 transition hover:-translate-y-0.5">
                <div className="font-heading text-2xl font-extrabold text-navy-900">Level 1</div>
                <div className="text-sm text-slate-500">Certified</div>
              </div>
            </div>
          </Reveal>

          <Reveal variant="slide-right" delay={90} className="md:col-span-7">
            <h2 className="font-heading text-2xl font-bold tracking-tight text-navy-900 md:text-3xl">
              {t.about.storyHeading}
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-600">
              <p>{t.about.p1}</p>
              <p>{t.about.p2}</p>
              <p>{t.about.p3}</p>
            </div>

            <ul className="mt-8 space-y-3 border-t border-slate-200 pt-6">
              {t.about.pillars.map((p, idx) => (
                <li
                  key={p.title}
                  className="animate-hero-enter flex items-start gap-3"
                  style={{ animationDelay: `${160 + idx * 80}ms` }}
                >
                  <Check
                    className="animate-check-pop mt-1 h-4 w-4 shrink-0 text-cricket-green"
                    style={{ animationDelay: `${220 + idx * 90}ms` }}
                  />
                  <div className="text-base text-slate-700">
                    <span className="font-bold text-navy-900">{p.title}:</span> {p.desc}
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/admission"
                className="btn-sheen inline-flex h-12 items-center justify-center rounded-xl bg-cricket-orange px-6 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-cricket-orange-dark active:scale-[0.98]"
              >
                {t.common.joinAcademy}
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

      {data.achievements.length > 0 && (
        <section className="scroll-mt-24 border-t border-slate-200/80 bg-surface-canvas py-14 md:scroll-mt-28 md:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <h2 className="font-heading text-2xl font-bold tracking-tight text-navy-900 md:text-3xl">
                {t.achievements.newsTitle}
              </h2>
            </Reveal>
            <ul className="mt-6 divide-y divide-slate-200 rounded-2xl border border-slate-200/80 bg-white shadow-sm">
              {data.achievements.slice(0, 3).map((item, idx) => (
                <Reveal key={item.id} delay={idx * 70}>
                  <li className="p-5 transition hover:bg-slate-50/70 sm:p-6">
                    <div className="text-sm text-slate-500">{item.published_at}</div>
                    <h3 className="mt-1 font-heading text-lg font-bold text-navy-900">
                      {lang === 'hi' ? item.title_hi || item.title : item.title}
                    </h3>
                    <p className="mt-1 text-base leading-relaxed text-slate-600">
                      {lang === 'hi' ? item.body_hi || item.body : item.body}
                    </p>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      )}
    </div>
  );
}

'use client';

import Link from 'next/link';
import { Reveal } from '@/components/motion/Reveal';
import { MaskedHeadline, PitchLineDraw, TiltCard } from '@/components/motion/CricketMotion';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import type { PublicSiteData } from '@/lib/data';

export default function ProgramsClient({ data }: { data: PublicSiteData }) {
  const { lang, t } = useLanguage();

  return (
    <div className="bg-white">
      <section className="scroll-mt-24 border-b border-slate-200/80 bg-surface-canvas pb-14 pt-8 md:scroll-mt-28 md:pb-20 md:pt-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <MaskedHeadline
            as="h1"
            immediate
            lines={[t.programs.title]}
            className="font-heading text-3xl font-extrabold leading-tight tracking-tight text-navy-900 sm:text-4xl md:text-5xl"
          />
          <p
            className="animate-hero-enter mt-3 max-w-2xl text-base leading-relaxed text-slate-600"
            style={{ animationDelay: '80ms' }}
          >
            {t.programs.sub}
          </p>
        </div>
      </section>

      <section className="scroll-mt-24 py-14 md:scroll-mt-28 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-heading text-2xl font-bold tracking-tight text-navy-900 md:text-3xl">
              {t.programs.batchesHeading}
            </h2>
          </Reveal>
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
            {data.batches.map((b, idx) => (
              <Reveal key={b.id} delay={idx * 75} className="h-full">
                <TiltCard className="h-full">
                  <div className="flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-shadow duration-200 hover:shadow-md sm:p-6">
                    <h3 className="font-heading text-lg font-bold text-navy-900">
                      {lang === 'hi' ? b.name_hi || b.name : b.name}
                    </h3>
                    <div className="mt-2 space-y-1 text-sm text-slate-500">
                      <div className="tabular-nums">
                        {b.start_time.slice(0, 5)} – {b.end_time.slice(0, 5)} •{' '}
                        {lang === 'hi' ? b.days_hi || b.days : b.days}
                      </div>
                      <div>
                        {b.level} • {b.capacity} {t.programs.tableCols.capacity.toLowerCase()}
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <PitchLineDraw className="py-2" />

      <section className="scroll-mt-24 border-t border-slate-200/80 bg-surface-canvas py-14 md:scroll-mt-28 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-heading text-2xl font-bold tracking-tight text-navy-900 md:text-3xl">
              {t.programs.feesHeading}
            </h2>
          </Reveal>

          <Reveal delay={80} className="mt-8 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
            <table className="hidden w-full text-left md:table">
              <thead className="border-b border-slate-200 bg-slate-50 text-sm font-bold text-navy-900">
                <tr>
                  <th className="px-6 py-4">{t.programs.tableCols.batch}</th>
                  <th className="px-6 py-4">Includes</th>
                  <th className="px-6 py-4 text-right">Fee</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-base text-slate-700">
                {data.feePlans.map((plan, idx) => (
                  <tr
                    key={plan.id}
                    className="animate-hero-enter transition hover:bg-slate-50/70"
                    style={{ animationDelay: `${idx * 60}ms` }}
                  >
                    <td className="px-6 py-4 font-bold text-navy-900">
                      {lang === 'hi' ? plan.name_hi || plan.name : plan.name}
                    </td>
                    <td className="px-6 py-4 text-slate-600">
                      {lang === 'hi' ? plan.description_hi || plan.description : plan.description}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-right font-bold tabular-nums text-navy-900">
                      ₹{Number(plan.amount).toLocaleString('en-IN')}{' '}
                      <span className="text-sm font-normal text-slate-500">
                        {plan.billing_cycle === 'monthly' ? t.common.perMonth : t.common.oneTime}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="divide-y divide-slate-200 md:hidden">
              {data.feePlans.map((plan, idx) => (
                <div
                  key={plan.id}
                  className="animate-hero-enter space-y-1 p-5"
                  style={{ animationDelay: `${idx * 55}ms` }}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <div className="font-heading text-base font-bold text-navy-900">
                      {lang === 'hi' ? plan.name_hi || plan.name : plan.name}
                    </div>
                    <div className="shrink-0 font-bold tabular-nums text-navy-900">
                      ₹{Number(plan.amount).toLocaleString('en-IN')}
                    </div>
                  </div>
                  <div className="text-sm text-slate-500">
                    {plan.billing_cycle === 'monthly' ? t.common.perMonth : t.common.oneTime}
                  </div>
                  <p className="pt-1 text-sm text-slate-600">
                    {lang === 'hi' ? plan.description_hi || plan.description : plan.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120} className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-500">{t.programs.hostelNote}</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/admission"
                className="btn-seam inline-flex h-12 items-center justify-center rounded-xl bg-cricket-orange px-6 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-cricket-orange-dark active:scale-[0.98]"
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
    </div>
  );
}

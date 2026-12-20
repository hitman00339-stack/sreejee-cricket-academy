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
      <section className="scroll-mt-20 border-b border-slate-200/80 bg-surface-canvas pb-8 pt-6 md:scroll-mt-28 md:pb-20 md:pt-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <MaskedHeadline
            as="h1"
            immediate
            lines={[t.programs.title]}
            className="font-heading text-[28px] font-extrabold leading-[1.15] tracking-tight text-navy-900 sm:text-4xl md:text-5xl"
          />
          <p
            className="animate-hero-enter mt-2.5 line-clamp-2 max-w-2xl text-[15px] leading-relaxed text-slate-600 md:mt-3 md:line-clamp-none md:text-base"
            style={{ animationDelay: '80ms' }}
          >
            {t.programs.sub}
          </p>
        </div>
      </section>

      <section className="scroll-mt-20 py-10 md:scroll-mt-28 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-6 md:mb-10">
            <h2 className="font-heading text-[22px] font-bold leading-tight tracking-tight text-navy-900 md:text-3xl">
              {t.programs.batchesHeading}
            </h2>
          </Reveal>
          <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0">
            {data.batches.map((b, idx) => (
              <Reveal key={b.id} delay={idx * 65} className="w-[76vw] max-w-[272px] shrink-0 snap-start md:h-full md:w-auto md:max-w-none">
                <TiltCard className="h-full">
                  <div className="flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition-shadow duration-200 hover:shadow-md md:p-6">
                    <h3 className="font-heading text-base font-bold text-navy-900 md:text-lg">
                      {lang === 'hi' ? b.name_hi || b.name : b.name}
                    </h3>
                    <div className="mt-1.5 space-y-0.5 text-xs text-slate-500 md:mt-2 md:space-y-1 md:text-sm">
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

      <PitchLineDraw className="hidden py-2 md:block" />

      <section className="scroll-mt-20 border-t border-slate-200/80 bg-surface-canvas py-10 md:scroll-mt-28 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-6 md:mb-10">
            <h2 className="font-heading text-[22px] font-bold leading-tight tracking-tight text-navy-900 md:text-3xl">
              {t.programs.feesHeading}
            </h2>
          </Reveal>

          <Reveal delay={60} className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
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
                  className="animate-hero-enter space-y-0.5 p-4"
                  style={{ animationDelay: `${idx * 45}ms` }}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <div className="font-heading text-sm font-bold text-navy-900">
                      {lang === 'hi' ? plan.name_hi || plan.name : plan.name}
                    </div>
                    <div className="shrink-0 text-sm font-bold tabular-nums text-navy-900">
                      ₹{Number(plan.amount).toLocaleString('en-IN')}
                    </div>
                  </div>
                  <div className="text-xs text-slate-500">
                    {plan.billing_cycle === 'monthly' ? t.common.perMonth : t.common.oneTime}
                  </div>
                  <p className="line-clamp-2 pt-0.5 text-xs text-slate-600">
                    {lang === 'hi' ? plan.description_hi || plan.description : plan.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={90} className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between md:mt-6">
            <p className="text-xs text-slate-500 md:text-sm">{t.programs.hostelNote}</p>
            <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-row sm:gap-3">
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
    </div>
  );
}

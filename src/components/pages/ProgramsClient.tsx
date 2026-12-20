'use client';

import Link from 'next/link';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import type { PublicSiteData } from '@/lib/data';

export default function ProgramsClient({ data }: { data: PublicSiteData }) {
  const { lang, t } = useLanguage();

  return (
    <div className="bg-white">
      <section className="scroll-mt-24 border-b border-slate-200/80 bg-surface-canvas pb-14 pt-8 md:scroll-mt-28 md:pb-20 md:pt-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading text-3xl font-extrabold leading-tight tracking-tight text-navy-900 sm:text-4xl md:text-5xl">
            {t.programs.title}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">{t.programs.sub}</p>
        </div>
      </section>

      {/* 3 Clean Batch Cards */}
      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold tracking-tight text-navy-900 md:text-3xl">
            {t.programs.batchesHeading}
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
            {data.batches.map((b) => (
              <div
                key={b.id}
                className="flex flex-col rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6"
              >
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
            ))}
          </div>
        </div>
      </section>

      {/* Single Clean Fee Table (stacked rows on mobile, aligned table on desktop) */}
      <section className="border-t border-slate-200/80 bg-surface-canvas py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold tracking-tight text-navy-900 md:text-3xl">
            {t.programs.feesHeading}
          </h2>

          <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
            {/* Desktop table */}
            <table className="hidden w-full text-left md:table">
              <thead className="border-b border-slate-200 bg-slate-50 text-sm font-bold text-navy-900">
                <tr>
                  <th className="px-6 py-4">{t.programs.tableCols.batch}</th>
                  <th className="px-6 py-4">Includes</th>
                  <th className="px-6 py-4 text-right">Fee</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-base text-slate-700">
                {data.feePlans.map((plan) => (
                  <tr key={plan.id}>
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

            {/* Mobile stacked rows */}
            <div className="divide-y divide-slate-200 md:hidden">
              {data.feePlans.map((plan) => (
                <div key={plan.id} className="space-y-1 p-5">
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
          </div>

          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-500">{t.programs.hostelNote}</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/admission"
                className="inline-flex h-12 items-center justify-center rounded-xl bg-cricket-orange px-6 text-sm font-bold text-white transition hover:bg-cricket-orange-dark"
              >
                {t.common.joinAcademy}
              </Link>
              <Link
                href="/trial"
                className="inline-flex h-12 items-center justify-center rounded-xl border border-slate-300 bg-white px-6 text-sm font-bold text-navy-900 hover:bg-slate-50"
              >
                {t.common.bookFreeTrial}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

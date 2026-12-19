'use client';

import Link from 'next/link';
import { ArrowRight, CheckCircle2, Clock, Users } from 'lucide-react';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import type { PublicSiteData } from '@/lib/data';

export default function ProgramsClient({ data }: { data: PublicSiteData }) {
  const { lang, t } = useLanguage();

  return (
    <div>
      <section className="bg-navy-900 py-14 text-white pitch-pattern sm:py-20">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
          <h1 className="font-heading text-3xl font-extrabold text-white sm:text-5xl">{t.programs.title}</h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-200 sm:text-base">{t.programs.sub}</p>
        </div>
      </section>

      {/* Batches Table */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="font-heading text-2xl font-extrabold text-navy-900 sm:text-3xl">
          {t.programs.batchesHeading}
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {data.batches.map((b) => (
            <div key={b.id} className="card-surface p-6">
              <div className="inline-flex rounded-full bg-navy-100 px-3 py-1 text-xs font-extrabold text-navy-800">
                {b.level}
              </div>
              <h3 className="mt-3 font-heading text-lg font-extrabold text-navy-900">
                {lang === 'hi' ? b.name_hi || b.name : b.name}
              </h3>
              <div className="mt-3 flex flex-col gap-1.5 text-sm text-slate-700">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-cricket-orange" />
                  <span>{b.start_time.slice(0, 5)} – {b.end_time.slice(0, 5)} &bull; {lang === 'hi' ? b.days_hi || b.days : b.days}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-cricket-green" />
                  <span>{t.programs.tableCols.capacity}: {b.capacity}</span>
                </div>
              </div>
              {b.coach_notes ? <p className="mt-3 text-xs leading-relaxed text-slate-500">{b.coach_notes}</p> : null}
            </div>
          ))}
        </div>
      </section>

      {/* Fees Grid */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-extrabold text-navy-900 sm:text-3xl">
            {t.programs.feesHeading}
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {data.feePlans.map((plan) => {
              const isHostel = plan.type === 'hostel';
              return (
                <div
                  key={plan.id}
                  className={`flex flex-col rounded-2xl border p-6 ${
                    isHostel ? 'border-navy-900 bg-navy-900 text-white shadow-card' : 'border-slate-200 bg-surface-canvas text-navy-900'
                  }`}
                >
                  <div className={`text-xs font-extrabold uppercase tracking-wider ${isHostel ? 'text-cricket-orange' : 'text-navy-700'}`}>
                    {plan.billing_cycle === 'monthly' ? t.common.perMonth : t.common.oneTime}
                  </div>
                  <h3 className={`mt-2 font-heading text-lg font-extrabold ${isHostel ? 'text-white' : 'text-navy-900'}`}>
                    {lang === 'hi' ? plan.name_hi || plan.name : plan.name}
                  </h3>
                  <div className={`mt-3 font-heading text-3xl font-extrabold ${isHostel ? 'text-white' : 'text-navy-900'}`}>
                    ₹{Number(plan.amount).toLocaleString('en-IN')}
                  </div>
                  <p className={`mt-2 text-xs leading-relaxed ${isHostel ? 'text-slate-300' : 'text-slate-600'}`}>
                    {lang === 'hi' ? plan.description_hi || plan.description : plan.description}
                  </p>
                  <ul className="mt-4 flex-1 space-y-2 text-xs">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <CheckCircle2 className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${isHostel ? 'text-green-400' : 'text-cricket-green'}`} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/admission?program=${plan.type === 'hostel' ? 'hostel' : 'day'}`}
                    className={`mt-6 w-full ${isHostel ? 'btn-primary' : 'btn-navy'} py-2.5 text-xs`}
                  >
                    <span>{t.common.joinAcademy}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              );
            })}
          </div>

          <p className="mt-8 rounded-xl border border-slate-200 bg-surface-canvas px-4 py-3 text-center text-xs font-semibold text-slate-600">
            {t.programs.hostelNote}
          </p>
        </div>
      </section>
    </div>
  );
}

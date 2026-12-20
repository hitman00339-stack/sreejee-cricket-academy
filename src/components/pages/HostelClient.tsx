'use client';

import Link from 'next/link';
import { Bed, Check, ShieldCheck, Utensils, Clock } from 'lucide-react';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import type { PublicSiteData } from '@/lib/data';

const FAC_ICONS = [Bed, Utensils, Clock, ShieldCheck];

export default function HostelClient({}: { data: PublicSiteData }) {
  const { lang, t } = useLanguage();

  return (
    <div className="bg-white">
      <section className="scroll-mt-24 border-b border-slate-200/80 bg-surface-canvas pb-14 pt-8 md:scroll-mt-28 md:pb-20 md:pt-14">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <div>
            <span className="inline-flex items-center rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-cricket-green-dark">
              ₹7,000/month
            </span>
            <h1 className="mt-4 font-heading text-3xl font-extrabold leading-tight tracking-tight text-navy-900 sm:text-4xl md:text-5xl">
              {t.hostel.title}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-600">{t.hostel.feeLabel}</p>
            <div className="mt-7">
              <Link
                href="/admission?program=hostel"
                className="inline-flex h-12 items-center justify-center rounded-xl bg-cricket-orange px-6 text-sm font-bold text-white transition hover:bg-cricket-orange-dark"
              >
                {t.common.enquireHostel}
              </Link>
            </div>
          </div>

          <div className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-2xl border border-navy-800 bg-gradient-to-br from-navy-900 via-[#0E2E56] to-navy-950 p-6 text-white shadow-sm sm:p-8">
            <svg
              viewBox="0 0 400 220"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.09]"
              fill="none"
              aria-hidden="true"
            >
              <rect x="28" y="34" width="344" height="152" rx="14" stroke="#FFFFFF" strokeWidth="2" />
              <line x1="200" y1="34" x2="200" y2="186" stroke="#FFFFFF" strokeWidth="1.5" />
              <rect x="52" y="58" width="124" height="44" rx="6" stroke="#F97316" strokeWidth="2" />
              <rect x="52" y="118" width="124" height="44" rx="6" stroke="#FFFFFF" strokeWidth="1.5" />
              <rect x="224" y="58" width="124" height="44" rx="6" stroke="#FFFFFF" strokeWidth="1.5" />
              <rect x="224" y="118" width="124" height="44" rx="6" stroke="#F97316" strokeWidth="2" />
            </svg>
            <div className="relative flex items-center gap-3">
              <img
                src="/images/sjca-logo.svg"
                alt="Sree Jee Cricket Academy"
                width={40}
                height={40}
                className="h-10 w-10 object-contain"
              />
              <span className="text-sm font-bold text-slate-200">
                {lang === 'hi' ? 'श्री जी आवासीय हॉस्टल' : 'Sree Jee Residential Hostel'}
              </span>
            </div>
            <div className="relative">
              <div className="font-heading text-2xl font-extrabold text-white sm:text-3xl">
                {lang === 'hi' ? '~25 बेड • सुरक्षा व निगरानी' : '~25 Beds • Safe & Supervised'}
              </div>
              <p className="mt-1.5 text-sm text-slate-300">
                {lang === 'hi'
                  ? 'आवास, ताज़ा भोजन, पढ़ाई का समय और सुबह-शाम की कोचिंग।'
                  : 'Accommodation, daily meals, study hours, and double training sessions.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4 short facility cards (2x2) */}
      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
            {t.hostel.facilities.map((fac, idx) => {
              const Icon = FAC_ICONS[idx] || Bed;
              return (
                <div
                  key={fac.title}
                  className="flex flex-col rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy-900">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h2 className="font-heading text-lg font-bold text-navy-900">{fac.title}</h2>
                  </div>
                  <p className="mt-3 text-base leading-relaxed text-slate-600">{fac.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Daily Routine List + House Rules */}
      <section className="border-t border-slate-200/80 bg-surface-canvas py-14 md:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 md:grid-cols-12 lg:px-8">
          <div className="md:col-span-7">
            <h2 className="font-heading text-2xl font-bold tracking-tight text-navy-900 md:text-3xl">
              {t.hostel.routineTitle}
            </h2>
            <ul className="mt-6 divide-y divide-slate-200 rounded-2xl border border-slate-200/80 bg-white shadow-sm">
              {t.hostel.routine.map((step) => (
                <li key={step.time} className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:gap-5">
                  <span className="w-36 shrink-0 text-sm font-bold tabular-nums text-navy-900">
                    {step.time}
                  </span>
                  <div className="text-base text-slate-700">
                    <span className="font-semibold text-navy-900">{step.title}</span> — {step.desc}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-5">
            <h2 className="font-heading text-2xl font-bold tracking-tight text-navy-900 md:text-3xl">
              {t.hostel.rulesTitle}
            </h2>
            <ul className="mt-6 space-y-3 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
              {t.hostel.rules.map((r) => (
                <li key={r} className="flex items-start gap-2.5 text-base text-slate-700">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-cricket-green" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <Link
                href="/admission?program=hostel"
                className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-cricket-orange px-6 text-sm font-bold text-white transition hover:bg-cricket-orange-dark"
              >
                {t.common.enquireHostel}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

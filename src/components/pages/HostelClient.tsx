'use client';

import Link from 'next/link';
import { Bed, Check, Clock, ShieldCheck, Utensils } from 'lucide-react';
import { Reveal } from '@/components/motion/Reveal';
import { MaskedHeadline, PitchLineDraw } from '@/components/motion/CricketMotion';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import type { PublicSiteData } from '@/lib/data';

const FAC_ICONS = [Bed, Utensils, Clock, ShieldCheck];

export default function HostelClient({}: { data: PublicSiteData }) {
  const { lang, t } = useLanguage();

  return (
    <div className="bg-white">
      <section className="scroll-mt-20 border-b border-slate-200/80 bg-surface-canvas pb-8 pt-6 md:scroll-mt-28 md:pb-20 md:pt-14">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-6 px-4 sm:px-6 md:grid-cols-2 md:gap-8 lg:px-8">
          <div>
            <span className="animate-hero-enter inline-flex items-center rounded-full bg-green-100 px-2.5 py-1 text-[11px] font-bold text-cricket-green-dark md:px-3 md:text-xs">
              ₹7,000/month
            </span>
            <MaskedHeadline
              as="h1"
              immediate
              lines={[t.hostel.title]}
              className="mt-3 font-heading text-[28px] font-extrabold leading-[1.15] tracking-tight text-navy-900 sm:text-4xl md:mt-4 md:text-5xl"
            />
            <p
              className="animate-hero-enter mt-2.5 text-[15px] leading-relaxed text-slate-600 md:mt-3 md:text-base"
              style={{ animationDelay: '140ms' }}
            >
              {t.hostel.feeLabel}
            </p>
            <div className="animate-hero-enter mt-5 md:mt-7" style={{ animationDelay: '200ms' }}>
              <Link
                href="/admission?program=hostel"
                className="btn-seam inline-flex h-11 w-full items-center justify-center rounded-xl bg-cricket-orange px-6 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-cricket-orange-dark active:scale-[0.98] sm:w-auto md:h-12"
              >
                {t.common.enquireHostel}
              </Link>
            </div>
          </div>

          <div
            className="animate-hero-media relative flex aspect-[16/9] max-h-[200px] w-full flex-col justify-between overflow-hidden rounded-2xl border border-navy-800 bg-gradient-to-br from-navy-900 via-[#0E2E56] to-navy-950 p-4 text-white shadow-sm md:aspect-[16/10] md:max-h-none md:p-8"
            style={{ animationDelay: '120ms' }}
          >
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
            <div className="relative flex items-center gap-2.5 md:gap-3">
              <img
                src="/images/sjca-logo.svg"
                alt="Sree Jee Cricket Academy"
                width={36}
                height={36}
                className="h-8 w-8 object-contain md:h-10 md:w-10"
              />
              <span className="text-xs font-bold text-slate-200 md:text-sm">
                {lang === 'hi' ? 'श्री जी आवासीय हॉस्टल' : 'Sree Jee Residential Hostel'}
              </span>
            </div>
            <div className="relative">
              <div className="font-heading text-xl font-extrabold text-white md:text-3xl">
                {lang === 'hi' ? '~25 बेड • सुरक्षा व निगरानी' : '~25 Beds • Safe & Supervised'}
              </div>
              <p className="mt-1 line-clamp-2 text-xs text-slate-300 md:mt-1.5 md:line-clamp-none md:text-sm">
                {lang === 'hi'
                  ? 'आवास, ताज़ा भोजन, पढ़ाई का समय और सुबह-शाम की कोचिंग।'
                  : 'Accommodation, daily meals, study hours, and double training sessions.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="scroll-mt-20 py-10 md:scroll-mt-28 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-3 md:gap-6">
            {t.hostel.facilities.map((fac, idx) => {
              const Icon = FAC_ICONS[idx] || Bed;
              return (
                <Reveal key={fac.title} delay={idx * 65}>
                  <div className="group flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition duration-200 md:p-6 md:hover:-translate-y-1 md:hover:shadow-md">
                    <div className="flex flex-col items-start gap-2 md:flex-row md:items-center md:gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy-900 transition-transform duration-200 md:h-10 md:w-10 md:group-hover:-translate-y-0.5">
                        <Icon className="h-[18px] w-[18px] md:h-5 md:w-5" />
                      </span>
                      <h2 className="font-heading text-sm font-bold leading-snug text-navy-900 md:text-lg">{fac.title}</h2>
                    </div>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600 md:mt-3 md:line-clamp-none md:text-base">{fac.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <PitchLineDraw className="hidden py-2 md:block" />

      <section className="scroll-mt-20 border-t border-slate-200/80 bg-surface-canvas py-10 md:scroll-mt-28 md:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 sm:px-6 md:grid-cols-12 md:gap-10 lg:px-8">
          <div className="md:col-span-7">
            <Reveal className="mb-4 md:mb-6">
              <h2 className="font-heading text-[22px] font-bold leading-tight tracking-tight text-navy-900 md:text-3xl">
                {t.hostel.routineTitle}
              </h2>
            </Reveal>
            <ul className="divide-y divide-slate-200 rounded-2xl border border-slate-200/80 bg-white shadow-sm">
              {t.hostel.routine.map((step, idx) => (
                <Reveal key={step.time} delay={idx * 45}>
                  <li className="flex flex-col gap-0.5 px-4 py-3 transition hover:bg-slate-50/70 sm:flex-row sm:items-center sm:gap-5 md:px-5 md:py-4">
                    <span className="w-36 shrink-0 text-xs font-bold tabular-nums text-navy-900 md:text-sm">
                      {step.time}
                    </span>
                    <div className="text-sm text-slate-700 md:text-base">
                      <span className="font-semibold text-navy-900">{step.title}</span> — {step.desc}
                    </div>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>

          <Reveal delay={70} className="md:col-span-5">
            <h2 className="font-heading text-[22px] font-bold leading-tight tracking-tight text-navy-900 md:text-3xl">
              {t.hostel.rulesTitle}
            </h2>
            <ul className="mt-4 space-y-2.5 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm md:mt-6 md:space-y-3 md:p-6">
              {t.hostel.rules.map((r) => (
                <li key={r} className="flex items-start gap-2.5 text-sm text-slate-700 md:text-base">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-cricket-green md:mt-1" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 md:mt-6">
              <Link
                href="/admission?program=hostel"
                className="btn-seam inline-flex h-11 w-full items-center justify-center rounded-xl bg-cricket-orange px-6 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-cricket-orange-dark active:scale-[0.98] md:h-12"
              >
                {t.common.enquireHostel}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

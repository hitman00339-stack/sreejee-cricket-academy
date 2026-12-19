'use client';

import Link from 'next/link';
import { ArrowRight, Bed, CheckCircle2, Clock, MessageCircle, ShieldCheck } from 'lucide-react';
import { CricketBallIcon, ScrollReveal } from '@/components/cricket/CricketAnimations';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import { buildWhatsAppLink } from '@/lib/security';
import type { PublicSiteData } from '@/lib/data';

export default function HostelClient({ data }: { data: PublicSiteData }) {
  const { lang, t } = useLanguage();
  const waHref = buildWhatsAppLink(
    data.settings.whatsapp,
    lang === 'hi'
      ? 'नमस्ते राज यादव सर, मुझे श्री जी क्रिकेट अकादमी हॉस्टल (₹7,000/माह) के बारे में जानकारी चाहिए।'
      : 'Hi Coach Raj Yadav, I would like to enquire about the Hostel program (₹7,000/month).'
  );

  return (
    <div>
      <section className="bg-navy-900 py-14 text-white pitch-pattern sm:py-20">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-cricket-green/20 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-green-300">
            <Bed className="h-3.5 w-3.5" />
            ~25 Beds &bull; ₹7,000/mo
          </span>
          <h1 className="mt-4 font-heading text-3xl font-extrabold text-white sm:text-5xl">{t.hostel.title}</h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-200 sm:text-base">{t.hostel.sub}</p>
          <div className="mt-6 inline-flex rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold text-orange-200 sm:text-sm">
            {t.hostel.feeLabel}
          </div>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/admission?program=hostel" className="btn-primary">
              <span>{t.common.enquireHostel}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
              <MessageCircle className="h-4 w-4" />
              <span>{t.common.whatsappUs}</span>
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-navy-900 shadow-card">
            <img src="/images/hostel.svg" alt="Hostel rooms and study desks" decoding="async" className="aspect-[16/10] w-full object-cover" />
          </div>
          <div className="card-surface flex flex-col justify-center p-7">
            <div className="flex items-center gap-2 text-cricket-green">
              <ShieldCheck className="h-6 w-6" />
              <h2 className="font-heading text-2xl font-extrabold text-navy-900">{t.hostel.rulesTitle}</h2>
            </div>
            <ul className="mt-5 space-y-3 text-sm text-slate-700">
              {t.hostel.rules.map((r) => (
                <li key={r} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cricket-green" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14">
          <div className="flex items-center gap-2">
            <Clock className="h-6 w-6 text-cricket-orange" />
            <h2 className="font-heading text-2xl font-extrabold text-navy-900 sm:text-3xl">
              {t.hostel.routineTitle}
            </h2>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.hostel.routine.map((step, i) => (
              <ScrollReveal key={step.time} delay={i * 55}>
                <div className="card-surface h-full p-5 transition hover:-translate-y-1 hover:shadow-card-hover">
                  <div className="flex items-center justify-between">
                    <div className="text-xs font-extrabold uppercase tracking-wider text-cricket-orange">
                      {step.time}
                    </div>
                    {i % 2 === 1 && <CricketBallIcon className="h-4 w-4 opacity-70" />}
                  </div>
                  <h3 className="mt-1.5 font-heading text-base font-extrabold text-navy-900">{step.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{step.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import { buildWhatsAppLink } from '@/lib/security';
import type { FaqItem } from '@/lib/types';

export default function FaqClient({ items, whatsapp }: { items: FaqItem[]; whatsapp: string }) {
  const { lang, t } = useLanguage();
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="bg-white pb-16">
      <section className="scroll-mt-24 border-b border-slate-200/80 bg-surface-canvas pb-14 pt-8 md:scroll-mt-28 md:pb-20 md:pt-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading text-3xl font-extrabold leading-tight tracking-tight text-navy-900 sm:text-4xl md:text-5xl">
            {lang === 'hi' ? 'अक्सर पूछे जाने वाले सवाल' : 'Frequently Asked Questions'}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
            {lang === 'hi'
              ? 'प्रवेश, हॉस्टल और फीस से जुड़े सीधे जवाब।'
              : 'Short answers about admissions, hostel, fees, and trials.'}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-4 pt-12 sm:px-6">
        <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200/80 bg-white shadow-sm">
          {items.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="text-base font-bold text-navy-900">
                    {lang === 'hi' ? item.question_hi || item.question : item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-slate-500 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="animate-drawer-down px-5 pb-5 text-base leading-relaxed text-slate-600">
                    {lang === 'hi' ? item.answer_hi || item.answer : item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-surface-canvas p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-bold text-navy-900">
              {lang === 'hi' ? 'कोई और सवाल?' : 'Have another question?'}
            </h2>
            <p className="text-sm text-slate-500">
              {lang === 'hi' ? 'कोच से सीधे बात करें।' : 'Message Coach Raj Yadav directly.'}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={buildWhatsAppLink(whatsapp, 'Hi Coach Raj Yadav, I have a question about Sree Jee Cricket Academy.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-cricket-green px-5 text-sm font-bold text-white hover:bg-cricket-green-dark"
            >
              <MessageCircle className="h-4 w-4" />
              {t.common.whatsappUs}
            </a>
            <Link
              href="/trial"
              className="inline-flex h-12 items-center justify-center rounded-xl bg-navy-900 px-5 text-sm font-bold text-white hover:bg-navy-800"
            >
              {t.common.bookFreeTrial}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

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
    <div className="bg-surface-canvas pb-20">
      <section className="bg-navy-900 py-14 text-white sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-cricket-orange">
            {t.nav.faq}
          </span>
          <h1 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">
            {lang === 'hi' ? 'अक्सर पूछे जाने वाले प्रश्न (FAQ)' : 'Frequently Asked Questions'}
          </h1>
          <p className="mt-3 text-sm text-slate-300 sm:text-base">
            {lang === 'hi'
              ? 'प्रवेश, हॉस्टल, फीस, ट्रायल और सुरक्षा से जुड़े सभी जवाब।'
              : 'Clear answers about admissions, ₹7,000/month hostel, timings, free trials, and child safety.'}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4 pt-10 sm:px-6">
        <div className="space-y-3">
          {items.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="card-surface overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm font-extrabold text-navy-900 sm:text-base">
                    {lang === 'hi' ? item.question_hi || item.question : item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-cricket-orange transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-surface-border px-5 pb-5 pt-3 text-sm leading-relaxed text-slate-600">
                    {lang === 'hi' ? item.answer_hi || item.answer : item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-10 rounded-2xl bg-navy-900 p-7 text-center text-white">
          <h2 className="text-xl font-extrabold text-white">
            {lang === 'hi' ? 'कोई और प्रश्न है?' : 'Still have a question?'}
          </h2>
          <p className="mt-2 text-sm text-slate-300">
            {lang === 'hi'
              ? 'कोच राज यादव से सीधे व्हाट्सएप पर बात करें या फ्री ट्रायल बुक करें।'
              : 'Message Coach Raj Yadav directly on WhatsApp or book a free trial session.'}
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <a
              href={buildWhatsAppLink(whatsapp, 'Hi Coach Raj Yadav, I have a question about Sree Jee Cricket Academy.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <MessageCircle className="h-4 w-4" />
              {t.common.whatsappUs}
            </a>
            <Link href="/trial" className="btn-primary">
              {t.common.bookFreeTrial}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

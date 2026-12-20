'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Check, MessageCircle } from 'lucide-react';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import { buildWhatsAppLink } from '@/lib/security';

export default function ParentPortalClient({ whatsapp }: { whatsapp: string }) {
  const { lang, t } = useLanguage();
  const [phone, setPhone] = useState('');
  const [notice, setNotice] = useState(false);

  return (
    <div className="bg-white pb-16">
      <section className="scroll-mt-24 border-b border-slate-200/80 bg-surface-canvas pb-14 pt-8 md:scroll-mt-28 md:pb-20 md:pt-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">
            {t.parent.phaseBadge}
          </span>
          <h1 className="mt-4 font-heading text-3xl font-extrabold leading-tight tracking-tight text-navy-900 sm:text-4xl md:text-5xl">
            {t.parent.title}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">{t.parent.sub}</p>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-14 sm:px-6 md:grid-cols-2 lg:px-8">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="font-heading text-xl font-bold text-navy-900">
            {lang === 'hi' ? 'मोबाइल नंबर से लॉगिन' : 'Sign In (Phone + OTP)'}
          </h2>
          <p className="mt-2 text-base text-slate-600">
            {lang === 'hi'
              ? 'OTP लॉगिन फेज़ 2 में चालू होगा।'
              : 'Phone + OTP login opens in Phase 2.'}
          </p>

          <form
            className="mt-6 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              setNotice(true);
            }}
          >
            <div>
              <label htmlFor="parent-otp-phone" className="field-label">
                {t.parent.phoneLabel}
              </label>
              <input
                id="parent-otp-phone"
                type="tel"
                inputMode="numeric"
                maxLength={10}
                placeholder="98XXXXXXXX"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value.replace(/\D/g, '').slice(0, 10));
                  setNotice(false);
                }}
                className="field-input"
              />
            </div>
            <button
              type="submit"
              className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-navy-900 px-6 text-sm font-bold text-white hover:bg-navy-800"
            >
              {t.parent.sendOtp}
            </button>
          </form>

          {notice && (
            <p className="animate-toast-in mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
              {lang === 'hi'
                ? 'तब तक फीस या हाज़िरी की जानकारी के लिए कोच को व्हाट्सएप करें।'
                : 'For now, message Coach Raj Yadav on WhatsApp for fee or attendance updates.'}
            </p>
          )}

          <div className="mt-6 flex flex-col gap-3 border-t border-slate-200 pt-5 sm:flex-row">
            <a
              href={buildWhatsAppLink(whatsapp, 'Hi Coach Raj Yadav, I need an update on my child’s fee / attendance status.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-cricket-green px-5 text-sm font-bold text-white hover:bg-cricket-green-dark"
            >
              <MessageCircle className="h-4 w-4" />
              {t.common.whatsappUs}
            </a>
            <Link
              href="/admin/login"
              className="inline-flex h-12 items-center justify-center rounded-xl border border-slate-300 bg-white px-5 text-sm font-bold text-navy-900 hover:bg-slate-50"
            >
              {t.nav.admin}
            </Link>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-surface-canvas p-5 sm:p-6">
          <h2 className="font-heading text-xl font-bold text-navy-900">{t.parent.previewHeading}</h2>
          <ul className="mt-5 space-y-3">
            {t.parent.features.map((feat) => (
              <li key={feat} className="flex items-start gap-2.5 text-base text-slate-700">
                <Check className="mt-1 h-4 w-4 shrink-0 text-cricket-green" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

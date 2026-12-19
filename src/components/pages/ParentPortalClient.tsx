'use client';

import { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, Lock, MessageCircle, Smartphone } from 'lucide-react';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import { buildWhatsAppLink } from '@/lib/security';

export default function ParentPortalClient({ whatsapp }: { whatsapp: string }) {
  const { lang, t } = useLanguage();
  const [phone, setPhone] = useState('');
  const [notice, setNotice] = useState(false);

  return (
    <div className="bg-surface-canvas pb-20">
      <section className="bg-navy-900 py-14 text-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-cricket-orange/40 bg-cricket-orange/15 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-cricket-orange">
            <Lock className="h-3.5 w-3.5" />
            {t.parent.phaseBadge}
          </span>
          <h1 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">{t.parent.title}</h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">{t.parent.sub}</p>
        </div>
      </section>

      <div className="mx-auto grid max-w-5xl gap-8 px-4 pt-10 md:grid-cols-12 sm:px-6">
        <div className="card-surface p-6 md:col-span-6 sm:p-8">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-100 text-navy-800">
            <Smartphone className="h-6 w-6" />
          </div>
          <h2 className="mt-4 text-xl font-extrabold text-navy-900">
            {lang === 'hi' ? 'मोबाइल नंबर और OTP से लॉगिन' : 'Parent Sign-In (Phone + OTP)'}
          </h2>
          <p className="mt-1.5 text-sm text-slate-600">
            {lang === 'hi'
              ? 'यह सुरक्षित OTP लॉगिन फ़ेज़ 2 में Razorpay ऑनलाइन फीस भुगतान और PDF रसीदों के साथ सक्रिय होगा।'
              : 'Secure SMS/WhatsApp OTP sign-in activates in Phase 2 together with live Razorpay/UPI fee payments and PDF receipts.'}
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
            <button type="submit" className="btn-navy w-full">
              {t.parent.sendOtp}
            </button>
          </form>

          {notice && (
            <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900">
              {lang === 'hi'
                ? 'पैरेंट पोर्टल OTP सेवा फ़ेज़ 2 में चालू होगी। तब तक फीस या उपस्थिति की जानकारी के लिए कोच राज यादव को व्हाट्सएप करें।'
                : 'Parent Portal OTP authentication launches in Phase 2. Meanwhile, message Coach Raj Yadav directly on WhatsApp for fee statements, receipts, or attendance updates.'}
            </div>
          )}

          <div className="mt-6 flex flex-wrap gap-3 border-t border-surface-border pt-5">
            <a
              href={buildWhatsAppLink(whatsapp, 'Hi Coach Raj Yadav, I would like an update on my child’s fee / attendance status.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp flex-1"
            >
              <MessageCircle className="h-4 w-4" />
              {t.common.whatsappUs}
            </a>
            <Link href="/admission" className="btn-outline-navy">
              {t.nav.join}
            </Link>
          </div>
        </div>

        <div className="card-surface p-6 md:col-span-6 sm:p-8">
          <h2 className="text-lg font-extrabold text-navy-900">{t.parent.previewHeading}</h2>
          <ul className="mt-5 space-y-3.5">
            {t.parent.features.map((feat) => (
              <li key={feat} className="flex items-start gap-3 text-sm text-slate-700">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cricket-green" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 rounded-2xl bg-navy-50 p-4 text-xs text-slate-600">
            <strong className="text-navy-900">
              {lang === 'hi' ? 'क्या आप कोच / एडमिन हैं?' : 'Are you Coach / Admin?'}
            </strong>{' '}
            {lang === 'hi' ? 'डैशबोर्ड पर जाने के लिए ' : 'Open the isolated '}
            <Link href="/admin/login" className="font-bold text-cricket-orange-dark underline">
              {t.nav.admin}
            </Link>
            .
          </div>
        </div>
      </div>
    </div>
  );
}

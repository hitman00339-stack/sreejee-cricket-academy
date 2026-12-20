'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import { buildWhatsAppLink } from '@/lib/security';

export default function FloatingActions({
  phone,
  whatsapp,
}: {
  phone: string;
  whatsapp: string;
}) {
  const pathname = usePathname();
  const { lang, t } = useLanguage();
  const [keyboardOpen, setKeyboardOpen] = useState(false);

  // Condense / hide mobile bottom dock when user types in a form input or virtual keyboard opens
  useEffect(() => {
    const isEditable = (el: EventTarget | null) => {
      if (!(el instanceof HTMLElement)) return false;
      const tag = el.tagName;
      return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable;
    };
    const onFocusIn = (e: FocusEvent) => {
      if (isEditable(e.target)) setKeyboardOpen(true);
    };
    const onFocusOut = () => setKeyboardOpen(false);
    document.addEventListener('focusin', onFocusIn);
    document.addEventListener('focusout', onFocusOut);

    const vv = window.visualViewport;
    const onResize = () => {
      if (!vv) return;
      setKeyboardOpen(window.innerHeight - vv.height > 140);
    };
    vv?.addEventListener('resize', onResize);

    return () => {
      document.removeEventListener('focusin', onFocusIn);
      document.removeEventListener('focusout', onFocusOut);
      vv?.removeEventListener('resize', onResize);
    };
  }, []);

  const waText =
    lang === 'hi'
      ? 'नमस्ते राज यादव सर, मुझे श्री जी क्रिकेट अकादमी (डे/हॉस्टल प्रवेश) के बारे में जानकारी चाहिए।'
      : 'Hi Coach Raj Yadav, I would like to enquire about Sree Jee Cricket Academy (Day / Hostel admission).';
  const waHref = buildWhatsAppLink(whatsapp, waText);

  // On /admission, the AdmissionWizard renders its own sticky step CTA footer on mobile.
  const hideMobileDock = pathname === '/admission' || keyboardOpen;

  return (
    <>
      {/* Desktop-only Floating WhatsApp Pill (zero mobile conflict) */}
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Coach Raj Yadav"
        className="pressable fixed bottom-6 right-6 z-40 hidden items-center gap-2 rounded-full bg-cricket-green px-5 py-3.5 text-sm font-extrabold text-white shadow-whatsapp transition hover:-translate-y-1 hover:bg-cricket-green-dark lg:inline-flex"
      >
        <MessageCircle className="h-5 w-5 fill-current" />
        <span>{t.common.whatsappUs}</span>
      </a>

      {/* Swiggy / Blinkit style Sticky Mobile Bottom Action Dock (safe-area aware) */}
      <div
        className={`mobile-bottom-dock safe-bottom fixed inset-x-0 bottom-0 z-40 border-t border-slate-200/80 bg-white/95 px-3 pt-2 shadow-[0_-8px_24px_-14px_rgba(11,31,58,0.24)] backdrop-blur-xl transition-all duration-200 lg:hidden ${
          hideMobileDock ? 'pointer-events-none translate-y-[120%] opacity-0' : 'translate-y-0 opacity-100'
        }`}
        aria-hidden={hideMobileDock}
      >
        <div className="mx-auto flex max-w-md items-center gap-2">
          <a
            href={`tel:${phone.replace(/\s+/g, '')}`}
            aria-label={t.common.callNow}
            className="pressable inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-navy-50 text-navy-900"
          >
            <Phone className="h-[18px] w-[18px]" />
          </a>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.common.whatsappUs}
            className="pressable inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cricket-green text-white shadow-whatsapp"
          >
            <MessageCircle className="h-[18px] w-[18px] fill-current" />
          </a>

          <Link
            href="/admission"
            className="btn-primary h-11 flex-1 rounded-xl px-4 py-0 text-sm font-extrabold"
          >
            <span>{lang === 'hi' ? 'अकादमी जॉइन करें' : 'Join Academy'}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </>
  );
}

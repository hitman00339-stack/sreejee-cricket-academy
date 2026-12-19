'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, Shield, X } from 'lucide-react';
import { useLanguage } from '@/lib/i18n/LanguageContext';

export default function SiteHeader({
  academyName,
  academyNameHi,
}: {
  academyName: string;
  academyNameHi: string;
}) {
  const pathname = usePathname();
  const { lang, setLang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (open) {
      document.body.dataset.sheetOpen = 'true';
    } else if (document.body.dataset.sheetOpen === 'true') {
      delete document.body.dataset.sheetOpen;
    }
    return () => {
      if (document.body.dataset.sheetOpen === 'true') delete document.body.dataset.sheetOpen;
    };
  }, [open]);

  const navItems = [
    { href: '/', label: t.nav.home },
    { href: '/about', label: t.nav.about },
    { href: '/programs', label: t.nav.programs },
    { href: '/hostel', label: t.nav.hostel },
    { href: '/gallery', label: t.nav.gallery },
    { href: '/achievements', label: t.nav.achievements },
    { href: '/contact', label: t.nav.contact },
  ];

  const brandDisplay = lang === 'hi' ? academyNameHi : academyName;

  const LanguagePill = () => (
    <div
      className="relative inline-grid grid-cols-2 items-center rounded-full border border-slate-200/90 bg-slate-100/90 p-0.5 text-[11px] font-extrabold"
      role="group"
      aria-label="Language switch"
    >
      <span
        className={`pointer-events-none absolute inset-y-0.5 left-0.5 w-[calc(50%-2px)] rounded-full bg-white shadow-sm transition-transform duration-200 ${
          lang === 'hi' ? 'translate-x-full' : 'translate-x-0'
        }`}
        aria-hidden="true"
      />
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className={`relative z-10 min-h-[30px] rounded-full px-2.5 transition-colors ${
          lang === 'en' ? 'text-navy-900' : 'text-slate-500'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang('hi')}
        aria-pressed={lang === 'hi'}
        className={`relative z-10 min-h-[30px] rounded-full px-2.5 transition-colors ${
          lang === 'hi' ? 'text-navy-900' : 'text-slate-500'
        }`}
      >
        हिंदी
      </button>
    </div>
  );

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-xl transition-all duration-200 ${
        scrolled
          ? 'border-slate-200/90 bg-white/90 shadow-[0_8px_24px_-16px_rgba(11,31,58,0.28)]'
          : 'border-slate-200/60 bg-white/80'
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-2.5 px-4 transition-all duration-200 sm:px-6 lg:px-8 ${
          scrolled ? 'py-2' : 'py-3'
        }`}
      >
        <Link href="/" className="pressable flex min-w-0 items-center gap-2.5" onClick={() => setOpen(false)}>
          <div
            className={`flex shrink-0 items-center justify-center rounded-xl bg-navy-900 text-white shadow-sm ring-2 ring-cricket-orange/30 transition-all duration-200 ${
              scrolled ? 'h-9 w-9' : 'h-10 w-10'
            }`}
          >
            <Shield className={scrolled ? 'h-4 w-4 text-cricket-orange' : 'h-5 w-5 text-cricket-orange'} />
          </div>
          <div className="min-w-0 leading-tight">
            <div className="truncate font-heading text-sm font-extrabold text-navy-900 sm:text-[15px]">
              {brandDisplay}
            </div>
            <div className="truncate text-[10px] font-bold uppercase tracking-wider text-cricket-orange">
              {t.brand.coach}
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main Navigation">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`pressable rounded-xl px-3 py-2 text-xs font-bold transition ${
                  active
                    ? 'bg-navy-900 text-white shadow-sm'
                    : 'text-slate-700 hover:bg-navy-50 hover:text-navy-900'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Right Actions */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <LanguagePill />
          <Link
            href="/parent"
            className="pressable rounded-xl px-2.5 py-2 text-xs font-bold text-navy-800 hover:bg-navy-50"
          >
            {t.nav.parentPortal}
          </Link>
          <Link
            href="/admission"
            className="btn-primary px-4 py-2.5 text-xs"
          >
            {t.nav.join}
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <LanguagePill />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="pressable inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200/90 bg-white text-navy-900 shadow-sm"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {open ? (
        <div className="fixed inset-x-0 bottom-0 top-[60px] z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-navy-950/35 backdrop-blur-[2px]"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <nav
            className="sheet-scroll animate-page-enter relative max-h-[calc(100dvh-70px)] overflow-y-auto border-t border-slate-200 bg-white px-4 pb-8 pt-3 shadow-2xl"
            aria-label="Mobile Navigation"
          >
            <div className="flex flex-col gap-1">
              {navItems.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`pressable flex min-h-[48px] items-center rounded-2xl px-4 text-sm font-bold ${
                      active ? 'bg-navy-900 text-white' : 'text-slate-700 hover:bg-navy-50'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/trial"
                onClick={() => setOpen(false)}
                className="pressable flex min-h-[48px] items-center rounded-2xl px-4 text-sm font-bold text-cricket-green-dark hover:bg-green-50"
              >
                {t.nav.trial}
              </Link>
              <Link
                href="/parent"
                onClick={() => setOpen(false)}
                className="pressable flex min-h-[48px] items-center rounded-2xl px-4 text-sm font-bold text-navy-800 hover:bg-navy-50"
              >
                {t.nav.parentPortal}
              </Link>
              <Link
                href="/admin/login"
                onClick={() => setOpen(false)}
                className="pressable flex min-h-[44px] items-center rounded-2xl px-4 text-xs font-semibold text-slate-500 hover:bg-slate-50"
              >
                {t.nav.admin}
              </Link>
              <div className="pt-3">
                <Link href="/admission" onClick={() => setOpen(false)} className="btn-primary min-h-[48px] w-full">
                  {t.nav.join}
                </Link>
              </div>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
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
    const onScroll = () => setScrolled(window.scrollY > 12);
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
    { href: '/admission', label: t.nav.admission },
    { href: '/contact', label: t.nav.contact },
  ];

  const brandDisplay = lang === 'hi' ? academyNameHi : academyName;

  const LanguagePill = () => (
    <div
      className="relative inline-grid grid-cols-2 items-center rounded-full border border-slate-200 bg-slate-100 p-0.5 text-xs font-bold"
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
      className={`sticky top-0 z-40 border-b backdrop-blur-md transition-all duration-200 ${
        scrolled
          ? 'border-slate-200 bg-white/90 shadow-md'
          : 'border-slate-200/80 bg-white/95'
      }`}
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2.5 px-4 sm:px-6 md:h-16 md:gap-3 lg:px-8">
        <Link href="/" className="flex min-w-0 items-center gap-2 md:gap-2.5" onClick={() => setOpen(false)}>
          <img
            src="/images/sjca-logo.svg"
            alt="Sree Jee Cricket Academy crest"
            width={40}
            height={40}
            className="h-9 w-9 shrink-0 object-contain md:h-10 md:w-10"
          />
          <div className="min-w-0 leading-tight">
            <span className="block truncate font-heading text-[13px] font-extrabold text-navy-900 sm:text-[15px]">
              {brandDisplay}
            </span>
            <span className="hidden text-[11px] font-medium text-slate-500 sm:block">
              {t.brand.taglineShort}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main Navigation">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`bail-pop rounded-lg px-3 py-2 text-sm font-semibold transition ${
                  active
                    ? 'bg-slate-100 text-navy-900'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-navy-900'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Right */}
        <div className="hidden items-center gap-3 lg:flex">
          <LanguagePill />
          <Link
            href="/admission"
            className="btn-seam inline-flex h-10 items-center justify-center rounded-xl bg-cricket-orange px-4 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-cricket-orange-dark active:scale-[0.98]"
          >
            {t.nav.join}
          </Link>
        </div>

        {/* Mobile Right */}
        <div className="flex shrink-0 items-center gap-1.5 lg:hidden">
          <LanguagePill />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-navy-900"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open ? (
        <div className="fixed inset-x-0 bottom-0 top-14 z-50 md:top-16 lg:hidden">
          <div
            className="fixed inset-0 bg-navy-950/30"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <nav
            className="sheet-scroll animate-drawer-down relative max-h-[calc(100dvh-56px)] overflow-y-auto border-t border-slate-200 bg-white px-4 pb-8 pt-2 shadow-xl md:max-h-[calc(100dvh-64px)]"
            aria-label="Mobile Navigation"
          >
            <div className="flex flex-col divide-y divide-slate-100">
              {navItems.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`flex min-h-[50px] items-center px-2 text-base font-semibold ${
                      active ? 'text-cricket-orange-dark' : 'text-navy-900'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/achievements"
                onClick={() => setOpen(false)}
                className="flex min-h-[50px] items-center px-2 text-base font-semibold text-navy-900"
              >
                {t.nav.achievements}
              </Link>
              <Link
                href="/trial"
                onClick={() => setOpen(false)}
                className="flex min-h-[50px] items-center px-2 text-base font-semibold text-cricket-green-dark"
              >
                {t.nav.trial}
              </Link>
              <Link
                href="/parent"
                onClick={() => setOpen(false)}
                className="flex min-h-[50px] items-center px-2 text-base font-medium text-slate-600"
              >
                {t.nav.parentPortal}
              </Link>
              <Link
                href="/admin/login"
                onClick={() => setOpen(false)}
                className="flex min-h-[48px] items-center px-2 text-sm text-slate-500"
              >
                {t.nav.admin}
              </Link>
            </div>
            <div className="pt-4">
              <Link
                href="/admission"
                onClick={() => setOpen(false)}
                className="btn-seam inline-flex h-12 w-full items-center justify-center rounded-xl bg-cricket-orange text-base font-bold text-white transition active:scale-[0.98]"
              >
                {t.common.joinAcademy}
              </Link>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

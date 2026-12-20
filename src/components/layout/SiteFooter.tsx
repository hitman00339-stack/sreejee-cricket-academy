'use client';

import Link from 'next/link';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import type { AcademySettings } from '@/lib/types';

export default function SiteFooter({ settings }: { settings: AcademySettings }) {
  const { lang, t } = useLanguage();
  const name = lang === 'hi' ? settings.academy_name_hi : settings.academy_name;
  const address = lang === 'hi' ? settings.address_hi : settings.address;
  const hours = lang === 'hi' ? settings.working_hours_hi : settings.working_hours;

  return (
    <footer className="border-t border-navy-800 bg-navy-950 pb-24 pt-10 text-slate-300 md:pt-14 lg:pb-12">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 sm:px-6 md:grid-cols-3 md:gap-10 lg:px-8">
        <div>
          <div className="flex items-center gap-3.5">
            <img
              src="/images/sjca-logo.svg"
              alt="Sree Jee Cricket Academy Logo"
              width={64}
              height={64}
              className="h-16 w-16 shrink-0 object-contain"
            />
            <div>
              <span className="block font-heading text-base font-extrabold text-white">{name}</span>
              <span className="block text-xs font-medium text-slate-400">{t.brand.taglineShort}</span>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            {t.brand.coach}
          </p>
          <p className="mt-1 text-sm text-slate-400">{t.footer.hostelLine}</p>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div>
            <h3 className="text-sm font-bold text-white">{t.footer.quickLinks}</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              <li><Link href="/about" className="bail-pop inline-block hover:text-white">{t.nav.about}</Link></li>
              <li><Link href="/programs" className="bail-pop inline-block hover:text-white">{t.nav.programs}</Link></li>
              <li><Link href="/hostel" className="bail-pop inline-block hover:text-white">{t.nav.hostel}</Link></li>
              <li><Link href="/gallery" className="bail-pop inline-block hover:text-white">{t.nav.gallery}</Link></li>
              <li><Link href="/achievements" className="bail-pop inline-block hover:text-white">{t.nav.achievements}</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">More</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              <li><Link href="/admission" className="bail-pop inline-block hover:text-white">{t.nav.admission}</Link></li>
              <li><Link href="/trial" className="bail-pop inline-block hover:text-white">{t.nav.trial}</Link></li>
              <li><Link href="/parent" className="bail-pop inline-block hover:text-white">{t.nav.parentPortal}</Link></li>
              <li><Link href="/faq" className="bail-pop inline-block hover:text-white">{t.nav.faq}</Link></li>
              <li><Link href="/privacy" className="bail-pop inline-block hover:text-white">Privacy</Link></li>
              <li><Link href="/terms" className="bail-pop inline-block hover:text-white">Terms</Link></li>
              <li><Link href="/admin/login" className="bail-pop inline-block hover:text-white">{t.nav.admin}</Link></li>
            </ul>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold text-white">{t.footer.contactTitle}</h3>
          <div className="mt-3 space-y-2 text-sm text-slate-400">
            <div>
              <a href={`tel:${settings.phone.replace(/\s+/g, '')}`} className="font-semibold text-white hover:underline">
                {settings.phone}
              </a>
            </div>
            <div>
              <a href={`mailto:${settings.email}`} className="break-all hover:text-white">
                {settings.email}
              </a>
            </div>
            <p className="leading-relaxed">{address}</p>
            <p className="text-slate-500">{hours}</p>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-6xl border-t border-white/10 px-4 pt-6 text-sm text-slate-500 sm:px-6 lg:px-8">
        &copy; {new Date().getFullYear()} {name}. {t.footer.rights}
      </div>
    </footer>
  );
}

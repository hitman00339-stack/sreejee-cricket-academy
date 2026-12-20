'use client';

import Link from 'next/link';
import { Shield } from 'lucide-react';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import type { AcademySettings } from '@/lib/types';

export default function SiteFooter({ settings }: { settings: AcademySettings }) {
  const { lang, t } = useLanguage();
  const name = lang === 'hi' ? settings.academy_name_hi : settings.academy_name;
  const address = lang === 'hi' ? settings.address_hi : settings.address;
  const hours = lang === 'hi' ? settings.working_hours_hi : settings.working_hours;

  return (
    <footer className="border-t border-navy-800 bg-navy-950 pb-28 pt-14 text-slate-300 lg:pb-12">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
              <Shield className="h-4 w-4 text-cricket-orange" />
            </div>
            <span className="font-heading text-base font-extrabold text-white">{name}</span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            {t.brand.coach}
          </p>
          <p className="mt-1 text-sm text-slate-400">{t.footer.hostelLine}</p>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div>
            <h3 className="text-sm font-bold text-white">{t.footer.quickLinks}</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              <li><Link href="/about" className="hover:text-white">{t.nav.about}</Link></li>
              <li><Link href="/programs" className="hover:text-white">{t.nav.programs}</Link></li>
              <li><Link href="/hostel" className="hover:text-white">{t.nav.hostel}</Link></li>
              <li><Link href="/gallery" className="hover:text-white">{t.nav.gallery}</Link></li>
              <li><Link href="/achievements" className="hover:text-white">{t.nav.achievements}</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">More</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              <li><Link href="/admission" className="hover:text-white">{t.nav.admission}</Link></li>
              <li><Link href="/trial" className="hover:text-white">{t.nav.trial}</Link></li>
              <li><Link href="/parent" className="hover:text-white">{t.nav.parentPortal}</Link></li>
              <li><Link href="/faq" className="hover:text-white">{t.nav.faq}</Link></li>
              <li><Link href="/privacy" className="hover:text-white">Privacy</Link></li>
              <li><Link href="/terms" className="hover:text-white">Terms</Link></li>
              <li><Link href="/admin/login" className="hover:text-white">{t.nav.admin}</Link></li>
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

'use client';

import Link from 'next/link';
import { Clock, Mail, MapPin, Phone, Shield } from 'lucide-react';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import type { AcademySettings } from '@/lib/types';

export default function SiteFooter({ settings }: { settings: AcademySettings }) {
  const { lang, t } = useLanguage();
  const name = lang === 'hi' ? settings.academy_name_hi : settings.academy_name;
  const tagline = lang === 'hi' ? settings.tagline_hi : settings.tagline;
  const address = lang === 'hi' ? settings.address_hi : settings.address;
  const hours = lang === 'hi' ? settings.working_hours_hi : settings.working_hours;

  return (
    <footer className="bg-navy-950 pb-28 pt-14 text-slate-300 lg:pb-12">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
              <Shield className="h-5 w-5 text-cricket-orange" />
            </div>
            <div>
              <div className="font-heading text-base font-extrabold text-white">{name}</div>
              <div className="text-xs font-semibold text-cricket-orange">{t.brand.coach}</div>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-slate-400">{tagline}</p>
          <div className="mt-4 inline-flex rounded-full border border-cricket-green/30 bg-cricket-green/10 px-3 py-1 text-xs font-bold text-green-300">
            {t.footer.hostelLine}
          </div>
        </div>

        <div>
          <h3 className="mb-4 font-heading text-sm font-extrabold uppercase tracking-wider text-white">
            {t.footer.quickLinks}
          </h3>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/about" className="hover:text-white">{t.nav.about}</Link></li>
            <li><Link href="/programs" className="hover:text-white">{t.nav.programs}</Link></li>
            <li><Link href="/hostel" className="hover:text-white">{t.nav.hostel}</Link></li>
            <li><Link href="/gallery" className="hover:text-white">{t.nav.gallery}</Link></li>
            <li><Link href="/achievements" className="hover:text-white">{t.nav.achievements}</Link></li>
            <li><Link href="/admission" className="font-bold text-cricket-orange hover:underline">{t.nav.join}</Link></li>
            <li><Link href="/trial" className="hover:text-white">{t.nav.trial}</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-heading text-sm font-extrabold uppercase tracking-wider text-white">
            {t.nav.parentPortal} &amp; Policy
          </h3>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/parent" className="hover:text-white">{t.nav.parentPortal}</Link></li>
            <li><Link href="/faq" className="hover:text-white">{t.nav.faq}</Link></li>
            <li><Link href="/privacy" className="hover:text-white">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-white">Terms &amp; Conditions</Link></li>
            <li><Link href="/admin/login" className="text-slate-400 hover:text-white">{t.nav.admin}</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-heading text-sm font-extrabold uppercase tracking-wider text-white">
            {t.footer.contactTitle}
          </h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-cricket-orange" />
              <a href={`tel:${settings.phone.replace(/\s+/g, '')}`} className="hover:text-white">{settings.phone}</a>
            </li>
            <li className="flex items-start gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-cricket-orange" />
              <a href={`mailto:${settings.email}`} className="break-all hover:text-white">{settings.email}</a>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cricket-orange" />
              <span>{address}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-cricket-green" />
              <span>{hours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-7xl flex-col items-center justify-between gap-2 border-t border-white/10 px-4 pt-6 text-xs text-slate-400 sm:flex-row sm:px-6 lg:px-8">
        <span>&copy; {new Date().getFullYear()} {name}. {t.footer.rights}</span>
        <span>Independent Academy Platform &bull; sreejee.niranshtechnologies.com</span>
      </div>
    </footer>
  );
}

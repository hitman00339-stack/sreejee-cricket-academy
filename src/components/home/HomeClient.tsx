'use client';

import Link from 'next/link';
import { Award, Bed, Check, MessageCircle, Trophy, Users } from 'lucide-react';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import { buildWhatsAppLink } from '@/lib/security';
import type { PublicSiteData } from '@/lib/data';

const WHY_ICONS = [Award, Users, Bed, Trophy];

export default function HomeClient({ data }: { data: PublicSiteData }) {
  const { lang, t } = useLanguage();
  const { settings, gallery, testimonials } = data;
  const waHref = buildWhatsAppLink(
    settings.whatsapp,
    lang === 'hi'
      ? 'नमस्ते राज यादव सर, मुझे श्री जी क्रिकेट अकादमी के बारे में जानकारी चाहिए।'
      : 'Hi Coach Raj Yadav, I would like to know more about Sree Jee Cricket Academy.'
  );

  return (
    <div className="bg-white">
      {/* HERO: Clean 2-column layout */}
      <section className="border-b border-slate-200/80 bg-surface-canvas py-14 md:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <div>
            <span className="inline-flex items-center rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-cricket-green-dark">
              {t.home.heroBadge}
            </span>
            <h1 className="mt-4 font-heading text-3xl font-extrabold leading-tight tracking-tight text-navy-900 sm:text-4xl md:text-5xl">
              {t.home.heroTitle}
            </h1>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-600">
              {t.home.heroSub}
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/admission"
                className="inline-flex h-12 items-center justify-center rounded-xl bg-cricket-orange px-6 text-sm font-bold text-white transition hover:bg-cricket-orange-dark"
              >
                {t.common.joinAcademy}
              </Link>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-cricket-green px-6 text-sm font-bold text-white transition hover:bg-cricket-green-dark"
              >
                <MessageCircle className="h-4 w-4" />
                {t.common.whatsappUs}
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-navy-900 shadow-sm">
            <img
              src="/images/coach.jpg"
              alt='Coach Raj Yadav ("Sherra") inside Sree Jee Cricket Academy nets'
              className="aspect-[4/3] w-full object-cover object-[50%_24%] md:aspect-[5/4]"
            />
          </div>
        </div>

        {/* Clean 4-item Stats Strip */}
        <div className="mx-auto mt-10 max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 divide-y divide-slate-200/80 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm md:grid-cols-4 md:divide-x md:divide-y-0">
            {t.home.stats.map((s) => (
              <div key={s.label} className="p-5 text-center sm:p-6">
                <div className="font-heading text-2xl font-extrabold tabular-nums text-navy-900 md:text-3xl">
                  {s.value}
                </div>
                <div className="mt-1 text-sm text-slate-500">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US: 4 clean cards (2x2 desktop, 1-col mobile) */}
      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <h2 className="font-heading text-2xl font-bold tracking-tight text-navy-900 md:text-3xl">
              {t.home.whyTitle}
            </h2>
            <p className="mt-2 text-base leading-relaxed text-slate-600">{t.home.whySub}</p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
            {t.home.whyPoints.map((pt, idx) => {
              const Icon = WHY_ICONS[idx] || Award;
              return (
                <div
                  key={pt.title}
                  className="flex flex-col rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy-900">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-heading text-lg font-bold text-navy-900">{pt.title}</h3>
                  </div>
                  <p className="mt-3 text-base leading-relaxed text-slate-600">{pt.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROGRAMS PREVIEW: 3 clean short cards */}
      <section className="border-y border-slate-200/80 bg-surface-canvas py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-heading text-2xl font-bold tracking-tight text-navy-900 md:text-3xl">
                {t.home.programsTitle}
              </h2>
              <p className="mt-2 text-base text-slate-600">{t.home.programsSub}</p>
            </div>
            <Link
              href="/programs"
              className="inline-flex h-12 shrink-0 items-center justify-center rounded-xl border border-slate-300 bg-white px-5 text-sm font-bold text-navy-900 hover:bg-slate-50"
            >
              {t.common.viewAll}
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
            {t.home.programCards.map((card) => (
              <div
                key={card.title}
                className="flex flex-col rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6"
              >
                <h3 className="font-heading text-lg font-bold text-navy-900">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{card.desc}</p>
                <div className="mt-4 space-y-1 text-sm text-slate-500">
                  <div>{card.meta}</div>
                  <div className="font-bold tabular-nums text-navy-900">{card.fee}</div>
                </div>
                <Link
                  href={card.href}
                  className="mt-5 inline-flex h-12 w-full items-center justify-center rounded-xl bg-navy-900 px-4 text-sm font-bold text-white transition hover:bg-navy-800"
                >
                  {t.common.joinAcademy}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOSTEL PREVIEW: 2-column split */}
      <section className="py-14 md:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 sm:px-6 md:grid-cols-2 md:gap-12 lg:px-8">
          <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-navy-900 shadow-sm">
            <img
              src="/images/hostel.svg"
              alt="Sree Jee Cricket Academy student hostel"
              loading="lazy"
              decoding="async"
              className="aspect-[16/10] w-full object-cover"
            />
          </div>

          <div>
            <h2 className="font-heading text-2xl font-bold tracking-tight text-navy-900 md:text-3xl">
              {t.home.hostelTitle}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">{t.home.hostelSub}</p>
            <ul className="mt-5 space-y-3 text-base text-slate-700">
              {t.home.hostelHighlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-cricket-green" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7">
              <Link
                href="/hostel"
                className="inline-flex h-12 items-center justify-center rounded-xl bg-navy-900 px-6 text-sm font-bold text-white transition hover:bg-navy-800"
              >
                {t.common.viewHostel}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY PREVIEW: 2-col mobile, 3-col desktop, caption below */}
      <section className="border-y border-slate-200/80 bg-surface-canvas py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-heading text-2xl font-bold tracking-tight text-navy-900 md:text-3xl">
                {t.home.galleryTitle}
              </h2>
              <p className="mt-2 text-base text-slate-600">{t.home.gallerySub}</p>
            </div>
            <Link
              href="/gallery"
              className="inline-flex h-12 shrink-0 items-center justify-center rounded-xl border border-slate-300 bg-white px-5 text-sm font-bold text-navy-900 hover:bg-slate-50"
            >
              {t.common.viewAll}
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-5">
            {gallery.slice(0, 6).map((item) => {
              const caption = lang === 'hi' ? item.caption_hi || item.caption : item.caption;
              return (
                <Link
                  key={item.id}
                  href="/gallery"
                  className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-navy-900">
                    <img
                      src={item.url}
                      alt={caption}
                      loading="lazy"
                      decoding="async"
                      className={`h-full w-full object-cover transition duration-300 group-hover:scale-105 ${
                        item.url.includes('coach.jpg') ? 'object-[50%_24%]' : 'object-center'
                      }`}
                    />
                  </div>
                  <p className="truncate px-3 py-2.5 text-sm font-medium text-slate-700">
                    {caption}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS: 2 clean quote cards */}
      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold tracking-tight text-navy-900 md:text-3xl">
            {t.home.testimonialsTitle}
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
            {testimonials.slice(0, 2).map((item) => (
              <article
                key={item.id}
                className="flex flex-col rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6"
              >
                <p className="flex-1 text-base leading-relaxed text-slate-700">
                  &ldquo;{lang === 'hi' ? item.quote_hi || item.quote : item.quote}&rdquo;
                </p>
                <div className="mt-4 text-sm font-bold text-navy-900">
                  {lang === 'hi' ? item.author_name_hi || item.author_name : item.author_name}
                  <span className="ml-2 font-normal text-slate-500">
                    {item.role === 'parent'
                      ? lang === 'hi' ? '• अभिभावक' : '• Parent'
                      : lang === 'hi' ? '• खिलाड़ी' : '• Student'}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA: Simple deep blue band */}
      <section className="bg-navy-900 py-14 text-white md:py-20">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <h2 className="font-heading text-2xl font-bold tracking-tight text-white md:text-3xl">
              {t.home.ctaTitle}
            </h2>
            <p className="mt-2 text-base text-slate-300">{t.home.ctaSub}</p>
          </div>
          <Link
            href="/trial"
            className="inline-flex h-12 shrink-0 items-center justify-center rounded-xl bg-cricket-orange px-7 text-sm font-bold text-white transition hover:bg-cricket-orange-dark"
          >
            {t.common.bookFreeTrial}
          </Link>
        </div>
      </section>
    </div>
  );
}

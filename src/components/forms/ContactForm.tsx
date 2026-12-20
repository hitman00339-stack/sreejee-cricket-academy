'use client';

import { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import CricketLoader from '@/components/cricket/CricketLoader';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import { buildWhatsAppLink } from '@/lib/security';
import type { AcademySettings } from '@/lib/types';

export default function ContactForm({ settings, isLiveDb }: { settings: AcademySettings; isLiveDb: boolean }) {
  const { lang, t } = useLanguage();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [hp, setHp] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (name.trim().length < 2 || phone.replace(/\D/g, '').length < 10) {
      setError(lang === 'hi' ? 'कृपया नाम और 10 अंकों का मोबाइल नंबर लिखें।' : 'Please enter your name and valid mobile number.');
      return;
    }
    setSubmitting(true);
    try {
      const resp = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, message, website_hp: hp }),
      });
      const json = (await resp.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!resp.ok || !json.ok) {
        setError(json.error || 'Could not send enquiry.');
        return;
      }
      setSent(true);
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-surface-canvas pb-20">
      <section className="border-b border-slate-200/80 bg-surface-canvas py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading text-3xl font-extrabold leading-tight tracking-tight text-navy-900 sm:text-4xl md:text-5xl">
            {t.contact.title}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">{t.contact.sub}</p>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 pt-12 sm:px-6 md:grid-cols-2 lg:px-8">
        <div className="space-y-5">
          <div className="space-y-5 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
            <a
              href={`tel:${settings.phone.replace(/\s+/g, '')}`}
              className="flex items-start gap-3.5 rounded-xl p-2 transition hover:bg-navy-50"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-white">
                <Phone className="h-5 w-5" />
              </span>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">{t.common.callNow}</div>
                <div className="text-base font-extrabold text-navy-900">{settings.phone}</div>
              </div>
            </a>

            <a
              href={buildWhatsAppLink(settings.whatsapp, 'Hi Coach Raj Yadav, I want information about Sree Jee Cricket Academy.')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3.5 rounded-xl p-2 transition hover:bg-green-50"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cricket-green text-white">
                <MessageCircle className="h-5 w-5" />
              </span>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">{t.common.whatsappUs}</div>
                <div className="text-base font-extrabold text-navy-900">+{settings.whatsapp}</div>
              </div>
            </a>

            <div className="flex items-start gap-3.5 p-2">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-cricket-orange-dark">
                <Mail className="h-5 w-5" />
              </span>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Email</div>
                <div className="break-all text-sm font-bold text-navy-900">{settings.email}</div>
              </div>
            </div>

            <div className="flex items-start gap-3.5 p-2">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-100 text-navy-800">
                <Clock className="h-5 w-5" />
              </span>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">{t.contact.hoursLabel}</div>
                <div className="text-sm font-medium text-slate-700">
                  {lang === 'hi' ? settings.working_hours_hi || settings.working_hours : settings.working_hours}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3.5 p-2">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-100 text-navy-800">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">{t.contact.addressLabel}</div>
                <div className="text-sm font-medium text-slate-700">
                  {lang === 'hi' ? settings.address_hi || settings.address : settings.address}
                </div>
                {settings.map_link && (
                  <a
                    href={settings.map_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-xs font-bold text-cricket-orange-dark underline"
                  >
                    Open in Google Maps →
                  </a>
                )}
              </div>
            </div>
          </div>

          {settings.map_embed_url && (
            <div className="card-surface overflow-hidden">
              <iframe
                title="Sree Jee Cricket Academy Location"
                src={settings.map_embed_url}
                className="h-56 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          )}
        </div>

        <div>
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="font-heading text-xl font-bold text-navy-900">{t.contact.formTitle}</h2>
            {!isLiveDb && (
              <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
                {t.common.demoNotice}
              </div>
            )}

            {sent ? (
              <div className="animate-hero-enter mt-6 rounded-2xl bg-green-50 p-6 text-center">
                <CheckCircle2 className="animate-check-pop mx-auto h-10 w-10 text-cricket-green" />
                <p className="mt-3 text-sm font-bold text-navy-900">{t.contact.sentOk}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <input
                  type="text"
                  tabIndex={-1}
                  className="hidden"
                  aria-hidden="true"
                  value={hp}
                  onChange={(e) => setHp(e.target.value)}
                />
                {error && (
                  <div className="animate-toast-in rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
                    {error}
                  </div>
                )}
                <div>
                  <label htmlFor="contact_name" className="field-label">
                    Name *
                  </label>
                  <input
                    id="contact_name"
                    className="field-input"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Parent or Player Name"
                  />
                </div>
                <div>
                  <label htmlFor="contact_phone" className="field-label">
                    Mobile / WhatsApp *
                  </label>
                  <input
                    id="contact_phone"
                    type="tel"
                    inputMode="numeric"
                    className="field-input"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="98XXXXXXXX"
                  />
                </div>
                <div>
                  <label htmlFor="contact_message" className="field-label">
                    Message
                  </label>
                  <textarea
                    id="contact_message"
                    rows={4}
                    className="field-input"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Ask about hostel availability, batch timings, or free trial..."
                  />
                </div>
                <button type="submit" disabled={submitting} className="btn-primary min-h-[50px] w-full">
                  {submitting ? (
                    <CricketLoader size="compact" label={t.common.submitting} />
                  ) : lang === 'hi' ? (
                    'संदेश भेजें'
                  ) : (
                    'Send Message'
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Calendar, CheckCircle2, Clock, MessageCircle } from 'lucide-react';
import CricketLoader from '@/components/cricket/CricketLoader';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import { buildWhatsAppLink } from '@/lib/security';

const SLOTS = [
  '6:00 AM – 8:00 AM (Morning Nets)',
  '3:30 PM – 5:30 PM (Afternoon Nets)',
  'Sunday Morning Practice Match Trial',
];

export default function TrialForm({ whatsapp, isLiveDb }: { whatsapp: string; isLiveDb: boolean }) {
  const { lang, t } = useLanguage();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState<{ mode: string } | null>(null);

  const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];

  const [form, setForm] = useState({
    student_name: '',
    parent_name: '',
    phone: '',
    age: '',
    playing_role: 'All-Rounder',
    date: tomorrow,
    slot: SLOTS[0],
    notes: '',
    website_hp: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (form.student_name.trim().length < 2 || form.parent_name.trim().length < 2) {
      setError(lang === 'hi' ? 'कृपया छात्र और अभिभावक का नाम लिखें।' : 'Please enter both student and parent names.');
      return;
    }
    if (form.phone.replace(/\D/g, '').length < 10) {
      setError(lang === 'hi' ? 'कृपया 10 अंकों का सही मोबाइल नंबर लिखें।' : 'Please enter a valid 10-digit mobile number.');
      return;
    }

    setSubmitting(true);
    try {
      const resp = await fetch('/api/trials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const json = (await resp.json().catch(() => ({}))) as { ok?: boolean; mode?: string; error?: string };
      if (!resp.ok || !json.ok) {
        setError(json.error || 'Could not submit trial request.');
        return;
      }
      setDone({ mode: json.mode || (isLiveDb ? 'live' : 'demo') });
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (done) {
    return (
      <div className="bg-surface-canvas px-4 py-16 sm:px-6">
        <div className="card-surface mx-auto max-w-xl p-8 text-center sm:p-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-cricket-green/15 text-cricket-green">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <h1 className="mt-5 text-2xl font-extrabold text-navy-900">{t.trial.successTitle}</h1>
          <p className="mt-2 text-sm text-slate-600">{t.trial.successCopy}</p>
          <div className="mt-4 rounded-xl bg-navy-50 px-4 py-3 text-xs font-bold text-navy-800">
            {form.student_name} • {form.date} • {form.slot}
          </div>
          {done.mode === 'demo' && (
            <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
              {t.common.demoNotice}
            </div>
          )}
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href={buildWhatsAppLink(
                whatsapp,
                `Hi Coach Raj Yadav, I booked a free trial for ${form.student_name} on ${form.date} (${form.slot}).`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <MessageCircle className="h-4 w-4" />
              {t.common.whatsappUs}
            </a>
            <Link href="/" className="btn-outline-navy">
              {t.nav.home}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-surface-canvas pb-20">
      <section className="bg-navy-900 py-12 text-white sm:py-14">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-cricket-orange">
            {t.nav.trial}
          </span>
          <h1 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">{t.trial.title}</h1>
          <p className="mt-2 text-sm text-slate-300">{t.trial.sub}</p>
        </div>
      </section>

      <div className="mx-auto max-w-2xl px-4 pt-8 sm:px-6">
        <form onSubmit={handleSubmit} className="card-surface space-y-4 p-6 sm:p-8">
          <input
            type="text"
            tabIndex={-1}
            className="hidden"
            aria-hidden="true"
            value={form.website_hp}
            onChange={(e) => setForm({ ...form, website_hp: e.target.value })}
          />
          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
              {error}
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="trial_student" className="field-label">
                {t.admission.fields.studentName} *
              </label>
              <input
                id="trial_student"
                className="field-input"
                required
                value={form.student_name}
                onChange={(e) => setForm({ ...form, student_name: e.target.value })}
              />
            </div>
            <div>
              <label htmlFor="trial_parent" className="field-label">
                {t.admission.fields.parentName} *
              </label>
              <input
                id="trial_parent"
                className="field-input"
                required
                value={form.parent_name}
                onChange={(e) => setForm({ ...form, parent_name: e.target.value })}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label htmlFor="trial_phone" className="field-label">
                {t.admission.fields.phone} *
              </label>
              <input
                id="trial_phone"
                type="tel"
                inputMode="numeric"
                className="field-input"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="98XXXXXXXX"
              />
            </div>
            <div>
              <label htmlFor="trial_age" className="field-label">
                {t.admission.fields.age}
              </label>
              <input
                id="trial_age"
                type="number"
                min={5}
                max={28}
                className="field-input"
                value={form.age}
                onChange={(e) => setForm({ ...form, age: e.target.value })}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="trial_date" className="field-label">
                <Calendar className="mr-1 inline h-3.5 w-3.5" />
                {t.trial.dateLabel} *
              </label>
              <input
                id="trial_date"
                type="date"
                min={new Date().toISOString().split('T')[0]}
                className="field-input"
                required
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
              />
            </div>
            <div>
              <label htmlFor="trial_slot" className="field-label">
                <Clock className="mr-1 inline h-3.5 w-3.5" />
                {t.trial.slotLabel} *
              </label>
              <select
                id="trial_slot"
                className="field-input"
                value={form.slot}
                onChange={(e) => setForm({ ...form, slot: e.target.value })}
              >
                {SLOTS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="trial_notes" className="field-label">
              {t.admission.fields.message}
            </label>
            <textarea
              id="trial_notes"
              rows={2}
              className="field-input"
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              placeholder="Bringing own bat / interested in hostel visit..."
            />
          </div>

          <button type="submit" disabled={submitting} className="btn-primary min-h-[50px] w-full">
            {submitting ? (
              <CricketLoader size="compact" label={t.common.submitting} />
            ) : (
              t.common.bookFreeTrial
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ImagePlus,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import CricketLoader from '@/components/cricket/CricketLoader';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import { buildWhatsAppLink } from '@/lib/security';
import type { Batch } from '@/lib/types';

interface Props {
  batches: Batch[];
  hostelFee: number;
  dayFee: number;
  whatsapp: string;
  isLiveDb: boolean;
  defaultProgram?: 'day' | 'hostel';
}

export default function AdmissionWizard({
  batches,
  hostelFee,
  dayFee,
  whatsapp,
  isLiveDb,
  defaultProgram = 'day',
}: Props) {
  const { lang, t } = useLanguage();
  const [step, setStep] = useState(0);
  const [stepDir, setStepDir] = useState<'next' | 'prev'>('next');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<{ refCode: string; mode: string; studentName: string } | null>(null);

  const [form, setForm] = useState({
    student_name: '',
    dob: '',
    age: '',
    playing_role: 'All-Rounder',
    experience: 'Beginner',
    parent_name: '',
    phone: '',
    whatsapp: '',
    same_as_phone: true,
    email: '',
    address: '',
    program_type: defaultProgram as 'day' | 'hostel',
    preferred_batch: batches[0]?.name || 'Morning Foundation (Ages 8–13)',
    referral_code_used: '',
    lead_source: 'Website',
    message: '',
    consent_terms: false,
    consent_comms: false,
    consent_ai_calls: false,
    website_hp: '', // honeypot spam field
  });
  const [photo, setPhoto] = useState<File | null>(null);

  const setField = <K extends keyof typeof form>(key: K, val: (typeof form)[K]) => {
    setError('');
    setForm((prev) => ({ ...prev, [key]: val }));
  };

  const validateStep = (s: number): string | null => {
    if (s === 0) {
      if (form.student_name.trim().length < 2) {
        return lang === 'hi' ? 'कृपया छात्र का पूरा नाम लिखें।' : 'Please enter the student’s full name.';
      }
      const ageNum = Number(form.age);
      if (!form.age || Number.isNaN(ageNum) || ageNum < 5 || ageNum > 28) {
        return lang === 'hi' ? 'कृपया सही आयु (5–28 वर्ष) दर्ज करें।' : 'Please enter a valid age between 5 and 28.';
      }
    }
    if (s === 1) {
      if (form.parent_name.trim().length < 2) {
        return lang === 'hi' ? 'कृपया माता-पिता/अभिभावक का नाम लिखें।' : 'Please enter the parent/guardian name.';
      }
      if (form.phone.replace(/\D/g, '').length < 10) {
        return lang === 'hi' ? 'कृपया 10 अंकों का सही मोबाइल नंबर लिखें।' : 'Please enter a valid 10-digit mobile number.';
      }
    }
    if (s === 3) {
      if (!form.consent_terms || !form.consent_comms) {
        return lang === 'hi'
          ? 'कृपया नियम एवं शर्तें और संपर्क सहमति चुनें।'
          : 'Please accept the Terms & Conditions and communication permission to continue.';
      }
    }
    return null;
  };

  const handleNext = () => {
    const err = validateStep(step);
    if (err) {
      setError(err);
      return;
    }
    setStepDir('next');
    setStep((s) => Math.min(3, s + 1));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const err = validateStep(3);
    if (err) {
      setError(err);
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      const fd = new FormData();
      fd.append('student_name', form.student_name.trim());
      fd.append('dob', form.dob);
      fd.append('age', form.age);
      fd.append('playing_role', form.playing_role);
      fd.append('experience', form.experience);
      fd.append('parent_name', form.parent_name.trim());
      fd.append('phone', form.phone.trim());
      fd.append('whatsapp', (form.same_as_phone ? form.phone : form.whatsapp).trim());
      fd.append('email', form.email.trim());
      fd.append('address', form.address.trim());
      fd.append('program_type', form.program_type);
      fd.append('preferred_batch', form.preferred_batch);
      fd.append('referral_code_used', form.referral_code_used.trim());
      fd.append('lead_source', form.lead_source);
      fd.append('message', form.message.trim());
      fd.append('consent_terms', String(form.consent_terms));
      fd.append('consent_comms', String(form.consent_comms));
      fd.append('consent_ai_calls', String(form.consent_ai_calls));
      fd.append('website_hp', form.website_hp);
      if (photo) fd.append('photo', photo);

      const resp = await fetch('/api/enquiries', { method: 'POST', body: fd });
      const json = (await resp.json().catch(() => ({}))) as {
        ok?: boolean;
        ref_code?: string;
        mode?: string;
        error?: string;
      };

      if (!resp.ok || !json.ok) {
        setError(json.error || 'Could not submit application. Please try again.');
        return;
      }

      setResult({
        refCode: json.ref_code || `SJCA-${Date.now().toString().slice(-6)}`,
        mode: json.mode || (isLiveDb ? 'live' : 'demo'),
        studentName: form.student_name.trim(),
      });
    } catch {
      setError('Network error. Please check your connection and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (result) {
    return (
      <div className="bg-surface-canvas px-4 py-16 sm:px-6">
        <div className="card-surface mx-auto max-w-2xl p-8 text-center sm:p-12">
          <div className="animate-check-pop mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-cricket-green/15 text-cricket-green">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <h1 className="mt-5 text-2xl font-extrabold text-navy-900 sm:text-3xl">{t.admission.thankYouTitle}</h1>
          <p className="mt-2 text-sm text-slate-600">{t.admission.thankYouCopy}</p>

          <div className="mt-6 rounded-2xl border border-navy-200 bg-navy-50 px-6 py-4">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500">{t.admission.refLabel}</div>
            <div className="mt-1 font-heading text-2xl font-extrabold tracking-wider text-navy-900">{result.refCode}</div>
            <div className="mt-1 text-xs text-slate-500">{result.studentName}</div>
          </div>

          {result.mode === 'demo' && (
            <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
              {t.common.demoNotice}
            </div>
          )}

          <p className="mt-4 text-xs text-slate-500">{t.admission.payNote}</p>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a
              href={buildWhatsAppLink(
                whatsapp,
                `Hi Coach Raj Yadav, I submitted the admission form for ${result.studentName}. Reference ID: ${result.refCode}.`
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
    <div className="bg-surface-canvas pb-28 sm:pb-20">
      <section className="border-b border-slate-200/80 bg-surface-canvas py-7 md:py-16">
        <div className="mx-auto max-w-md px-4 sm:px-6 md:max-w-2xl">
          <h1 className="font-heading text-[28px] font-extrabold leading-[1.15] tracking-tight text-navy-900 sm:text-4xl">
            {t.admission.title}
          </h1>
          <p className="mt-1.5 text-[15px] text-slate-600 md:mt-2 md:text-base">{t.admission.sub}</p>
        </div>
      </section>

      <div className="mx-auto max-w-md px-4 pt-5 sm:px-6 md:max-w-2xl md:pt-8">
        {!isLiveDb && (
          <div className="mb-4 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs font-medium text-amber-900 md:mb-5 md:px-4 md:py-3">
            {t.common.demoNotice}
          </div>
        )}

        {/* Stepper */}
        <ol className="mb-5 grid grid-cols-4 gap-1.5 md:mb-7 md:gap-2">
          {t.admission.steps.map((label, idx) => {
            const done = idx < step;
            const active = idx === step;
            return (
              <li key={label} className="text-center">
                <div
                  className={`mx-auto flex h-8 w-8 items-center justify-center rounded-full text-xs font-extrabold transition md:h-9 md:w-9 ${
                    done
                      ? 'bg-cricket-green text-white'
                      : active
                      ? 'bg-cricket-orange text-white shadow-cta'
                      : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {done ? <Check className="h-4 w-4" /> : idx + 1}
                </div>
                <div
                  className={`mt-1 truncate text-[10px] font-bold sm:text-xs md:mt-1.5 ${
                    active ? 'text-navy-900' : 'text-slate-500'
                  }`}
                >
                  {label}
                </div>
              </li>
            );
          })}
        </ol>

        <form onSubmit={handleSubmit} className="overflow-x-clip rounded-2xl border border-slate-200/80 bg-white p-4 pb-6 shadow-sm sm:p-6" noValidate>
          {/* Honeypot */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="website_hp">Website</label>
            <input
              id="website_hp"
              name="website_hp"
              tabIndex={-1}
              autoComplete="off"
              value={form.website_hp}
              onChange={(e) => setField('website_hp', e.target.value)}
            />
          </div>

          {error && (
            <div className="animate-toast-in mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
              {error}
            </div>
          )}

          <div key={step} className={stepDir === 'next' ? 'animate-step-next' : 'animate-step-prev'}>
          {step === 0 && (
            <div className="space-y-4">
              <div>
                <label htmlFor="student_name" className="field-label">
                  {t.admission.fields.studentName} *
                </label>
                <input
                  id="student_name"
                  className="field-input"
                  required
                  value={form.student_name}
                  onChange={(e) => setField('student_name', e.target.value)}
                  placeholder="e.g. Aarav Sharma"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="dob" className="field-label">
                    {t.admission.fields.dob}
                  </label>
                  <input
                    id="dob"
                    type="date"
                    className="field-input"
                    value={form.dob}
                    onChange={(e) => {
                      const val = e.target.value;
                      setField('dob', val);
                      if (val) {
                        const diff = new Date().getFullYear() - new Date(val).getFullYear();
                        if (diff >= 5 && diff <= 28) setField('age', String(diff));
                      }
                    }}
                  />
                </div>
                <div>
                  <label htmlFor="age" className="field-label">
                    {t.admission.fields.age} *
                  </label>
                  <input
                    id="age"
                    type="number"
                    min={5}
                    max={28}
                    className="field-input"
                    required
                    value={form.age}
                    onChange={(e) => setField('age', e.target.value)}
                    placeholder="14"
                  />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="playing_role" className="field-label">
                    {t.admission.fields.playingRole}
                  </label>
                  <select
                    id="playing_role"
                    className="field-input"
                    value={form.playing_role}
                    onChange={(e) => setField('playing_role', e.target.value)}
                  >
                    <option value="Batter">Batter</option>
                    <option value="Fast Bowler">Fast Bowler</option>
                    <option value="Spin Bowler">Spin Bowler</option>
                    <option value="All-Rounder">All-Rounder</option>
                    <option value="Wicket-Keeper">Wicket-Keeper</option>
                    <option value="New to Cricket">New to Cricket</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="experience" className="field-label">
                    {t.admission.fields.experience}
                  </label>
                  <select
                    id="experience"
                    className="field-input"
                    value={form.experience}
                    onChange={(e) => setField('experience', e.target.value)}
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="School Team">School Team</option>
                    <option value="Club / District">Club / District</option>
                    <option value="State Level">State Level</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4">
              <div>
                <label htmlFor="parent_name" className="field-label">
                  {t.admission.fields.parentName} *
                </label>
                <input
                  id="parent_name"
                  className="field-input"
                  required
                  value={form.parent_name}
                  onChange={(e) => setField('parent_name', e.target.value)}
                  placeholder="e.g. Rajesh Sharma"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="phone" className="field-label">
                    {t.admission.fields.phone} *
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    inputMode="numeric"
                    maxLength={13}
                    className="field-input"
                    required
                    value={form.phone}
                    onChange={(e) => setField('phone', e.target.value)}
                    placeholder="98XXXXXXXX"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="field-label">
                    {t.admission.fields.email}
                  </label>
                  <input
                    id="email"
                    type="email"
                    className="field-input"
                    value={form.email}
                    onChange={(e) => setField('email', e.target.value)}
                    placeholder="parent@example.com"
                  />
                </div>
              </div>
              <label className="flex items-center gap-2.5 text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={form.same_as_phone}
                  onChange={(e) => setField('same_as_phone', e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-navy-900 focus:ring-navy-500"
                />
                {lang === 'hi' ? 'व्हाट्सएप नंबर मोबाइल नंबर जैसा ही है' : 'WhatsApp number is same as mobile number'}
              </label>
              {!form.same_as_phone && (
                <div>
                  <label htmlFor="whatsapp" className="field-label">
                    {t.admission.fields.whatsapp}
                  </label>
                  <input
                    id="whatsapp"
                    type="tel"
                    inputMode="numeric"
                    className="field-input"
                    value={form.whatsapp}
                    onChange={(e) => setField('whatsapp', e.target.value)}
                    placeholder="98XXXXXXXX"
                  />
                </div>
              )}
              <div>
                <label htmlFor="address" className="field-label">
                  {t.admission.fields.address}
                </label>
                <textarea
                  id="address"
                  rows={2}
                  className="field-input"
                  value={form.address}
                  onChange={(e) => setField('address', e.target.value)}
                  placeholder="City / Village / Area"
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <div>
                <span className="field-label">{t.admission.fields.programType} *</span>
                <div className="mt-2 grid gap-3 sm:grid-cols-2">
                  {[
                    {
                      id: 'day' as const,
                      title: lang === 'hi' ? 'डे स्कॉलर ट्रेनिंग' : 'Day Scholar Training',
                      sub: `₹${dayFee.toLocaleString('en-IN')}/mo`,
                    },
                    {
                      id: 'hostel' as const,
                      title: lang === 'hi' ? 'हॉस्टल + फुल ट्रेनिंग' : 'Hostel + Full Training',
                      sub: `₹${hostelFee.toLocaleString('en-IN')}/mo (~25 beds)`,
                    },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setField('program_type', opt.id)}
                      className={`rounded-2xl border-2 p-4 text-left transition ${
                        form.program_type === opt.id
                          ? 'border-cricket-orange bg-orange-50'
                          : 'border-slate-200 bg-white hover:border-navy-300'
                      }`}
                    >
                      <div className="text-sm font-extrabold text-navy-900">{opt.title}</div>
                      <div className="mt-1 text-xs font-bold text-cricket-orange-dark">{opt.sub}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="preferred_batch" className="field-label">
                  {t.admission.fields.preferredBatch}
                </label>
                <select
                  id="preferred_batch"
                  className="field-input"
                  value={form.preferred_batch}
                  onChange={(e) => setField('preferred_batch', e.target.value)}
                >
                  {batches.map((b) => (
                    <option key={b.id} value={b.name}>
                      {lang === 'hi' ? b.name_hi || b.name : b.name} ({b.start_time}–{b.end_time})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="referral_code_used" className="field-label">
                    {t.admission.fields.referralCode}
                  </label>
                  <input
                    id="referral_code_used"
                    className="field-input"
                    value={form.referral_code_used}
                    onChange={(e) => setField('referral_code_used', e.target.value)}
                    placeholder="Optional"
                  />
                </div>
                <div>
                  <label htmlFor="lead_source" className="field-label">
                    {t.admission.fields.leadSource}
                  </label>
                  <select
                    id="lead_source"
                    className="field-input"
                    value={form.lead_source}
                    onChange={(e) => setField('lead_source', e.target.value)}
                  >
                    <option value="Website">Website / Google</option>
                    <option value="Instagram">Instagram</option>
                    <option value="YouTube">YouTube</option>
                    <option value="Parent Referral">Friend / Parent Referral</option>
                    <option value="Walk-in">Ground Visit</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="field-label">
                  {t.admission.fields.message}
                </label>
                <textarea
                  id="message"
                  rows={2}
                  className="field-input"
                  value={form.message}
                  onChange={(e) => setField('message', e.target.value)}
                  placeholder="Any fitness note, question, or preferred start date..."
                />
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5">
              <div>
                <label htmlFor="student_photo" className="field-label">
                  {t.admission.fields.photo}
                </label>
                <label className="mt-1 flex cursor-pointer items-center gap-3 rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 px-4 py-4 transition hover:border-navy-400">
                  <ImagePlus className="h-6 w-6 shrink-0 text-navy-700" />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-bold text-navy-900">
                      {photo ? photo.name : lang === 'hi' ? 'फ़ोटो चुनें (वैकल्पिक)' : 'Choose student photo (optional)'}
                    </div>
                    <div className="text-xs text-slate-500">JPG, PNG or WebP — max 3 MB</div>
                  </div>
                  <input
                    id="student_photo"
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    className="sr-only"
                    onChange={(e) => {
                      const file = e.target.files?.[0] || null;
                      if (file && file.size > 3 * 1024 * 1024) {
                        setError('Photo must be smaller than 3 MB.');
                        return;
                      }
                      setPhoto(file);
                      setError('');
                    }}
                  />
                </label>
              </div>

              <div className="space-y-3 rounded-2xl border border-surface-border bg-navy-50/70 p-4">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-navy-900">
                  <ShieldCheck className="h-4 w-4 text-cricket-green" />
                  {lang === 'hi' ? 'अभिभावक सहमति' : 'Parent / Guardian Consent'}
                </div>

                <label className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
                  <input
                    type="checkbox"
                    checked={form.consent_terms}
                    onChange={(e) => setField('consent_terms', e.target.checked)}
                    className="mt-1 h-4 w-4 shrink-0 rounded border-slate-300"
                  />
                  <span>
                    {t.admission.fields.consentTerms}{' '}
                    <Link href="/terms" className="font-bold text-navy-900 underline" target="_blank">
                      Terms
                    </Link>{' '}
                    &amp;{' '}
                    <Link href="/privacy" className="font-bold text-navy-900 underline" target="_blank">
                      Privacy
                    </Link>
                    . *
                  </span>
                </label>

                <label className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
                  <input
                    type="checkbox"
                    checked={form.consent_comms}
                    onChange={(e) => setField('consent_comms', e.target.checked)}
                    className="mt-1 h-4 w-4 shrink-0 rounded border-slate-300"
                  />
                  <span>{t.admission.fields.consentComms} *</span>
                </label>

                <label className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  <input
                    type="checkbox"
                    checked={form.consent_ai_calls}
                    onChange={(e) => setField('consent_ai_calls', e.target.checked)}
                    className="mt-1 h-4 w-4 shrink-0 rounded border-slate-300"
                  />
                  <span>{t.admission.fields.consentAiCalls}</span>
                </label>
              </div>
            </div>
          )}
          </div>

          {/* Desktop inline navigation */}
          <div className="mt-8 hidden items-center justify-between gap-3 border-t border-surface-border pt-6 sm:flex">
            {step > 0 ? (
              <button
                type="button"
                onClick={() => {
                  setStepDir('prev');
                  setStep((s) => s - 1);
                }}
                className="btn-outline-navy"
              >
                <ArrowLeft className="h-4 w-4" />
                {t.common.back}
              </button>
            ) : (
              <span />
            )}

            {step < 3 ? (
              <button type="button" onClick={handleNext} className="btn-primary">
                {t.common.next}
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button type="submit" disabled={submitting} className="btn-primary">
                {submitting ? (
                  <CricketLoader size="compact" label={t.common.submitting} />
                ) : (
                  t.common.submit
                )}
              </button>
            )}
          </div>

          {/* Sticky Mobile Step CTA Dock (replaces global mobile dock on /admission) */}
          <div className="safe-bottom fixed inset-x-0 bottom-0 z-40 border-t border-slate-200/90 bg-white/95 px-4 pt-2.5 shadow-[0_-10px_28px_-14px_rgba(11,31,58,0.25)] backdrop-blur-xl sm:hidden">
            <div className="mx-auto flex max-w-md items-center gap-2.5">
              {step > 0 ? (
                <button
                  type="button"
                  onClick={() => {
                    setStepDir('prev');
                    setStep((s) => s - 1);
                  }}
                  className="btn-outline-navy h-12 shrink-0 px-4 py-0"
                  aria-label={t.common.back}
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
              ) : null}

              {step < 3 ? (
                <button type="button" onClick={handleNext} className="btn-primary h-12 flex-1 py-0">
                  <span>
                    {t.common.next} ({step + 1}/4)
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <button type="submit" disabled={submitting} className="btn-primary h-12 flex-1 py-0">
                  {submitting ? (
                    <CricketLoader size="compact" label={t.common.submitting} />
                  ) : (
                    t.common.submit
                  )}
                </button>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

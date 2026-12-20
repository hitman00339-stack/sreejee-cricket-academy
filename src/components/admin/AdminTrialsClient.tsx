'use client';

import { useState } from 'react';
import { Calendar, Check, Clock, MessageCircle, Phone, RefreshCw, X } from 'lucide-react';
import { AdminListSkeleton } from '@/components/ui/Skeleton';
import { buildWhatsAppLink } from '@/lib/security';
import type { TrialSessionRecord, TrialStatus } from '@/lib/types';

const STATUS_BADGE: Record<TrialStatus, string> = {
  Requested: 'bg-orange-100 text-cricket-orange-dark',
  Confirmed: 'bg-blue-100 text-blue-800',
  Completed: 'bg-green-100 text-cricket-green-dark',
  Cancelled: 'bg-red-100 text-red-700',
};

export default function AdminTrialsClient({
  initialTrials,
  isLiveDb,
}: {
  initialTrials: TrialSessionRecord[];
  isLiveDb: boolean;
}) {
  const [rows, setRows] = useState<TrialSessionRecord[]>(initialTrials);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [toast, setToast] = useState('');

  const refreshRows = async () => {
    setRefreshing(true);
    try {
      const resp = await fetch('/api/admin/trials', { cache: 'no-store' });
      const json = (await resp.json().catch(() => ({}))) as {
        ok?: boolean;
        trials?: TrialSessionRecord[];
        error?: string;
      };
      if (!resp.ok || !json.ok) {
        setToast(json.error || 'Could not refresh trials.');
        return;
      }
      setRows(json.trials || []);
      setToast('Trials refreshed.');
      setTimeout(() => setToast(''), 2500);
    } catch {
      setToast('Network error refreshing trials.');
    } finally {
      setRefreshing(false);
    }
  };

  const updateStatus = async (id: string, status: TrialStatus) => {
    setBusyId(id);
    try {
      const resp = await fetch(`/api/admin/trials/${id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      const json = (await resp.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!resp.ok || !json.ok) {
        setToast(json.error || 'Could not update trial status.');
        return;
      }
      setRows((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
      setToast(`Trial marked ${status}.`);
      setTimeout(() => setToast(''), 3000);
    } catch {
      setToast('Network error updating trial.');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-heading text-2xl font-extrabold text-navy-900 md:text-3xl">Free Trials</h1>
          <p className="mt-1 text-base text-slate-600">Confirm slots and mark trials done.</p>
        </div>
        {isLiveDb && (
          <button
            type="button"
            disabled={refreshing}
            onClick={refreshRows}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 text-sm font-bold text-navy-900 hover:bg-slate-50"
          >
            <RefreshCw className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        )}
      </div>

      {refreshing && <AdminListSkeleton rows={4} embedded />}

      {toast && (
        <div className="animate-toast-in rounded-xl bg-navy-900 px-4 py-3 text-xs font-bold text-white shadow">{toast}</div>
      )}

      {!isLiveDb && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900">
          Connect Supabase environment variables to manage live free trial bookings.
        </div>
      )}

      {!refreshing && (
      <div className="space-y-4">
        {rows.length === 0 ? (
          <div className="card-surface p-10 text-center text-sm text-slate-500">
            No trial requests yet. Bookings from <code className="font-mono">/trial</code> show up here.
          </div>
        ) : (
          rows.map((tr) => {
            const busy = busyId === tr.id;
            return (
              <article key={tr.id} className="animate-hero-enter card-surface flex flex-col gap-3 p-4 transition md:p-5 sm:flex-row sm:items-center sm:justify-between md:hover:shadow-md">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5 md:gap-2">
                    <h2 className="font-heading text-base font-extrabold text-navy-900">{tr.student_name}</h2>
                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold md:px-2.5 md:text-[11px] ${STATUS_BADGE[tr.status]}`}>
                      {tr.status}
                    </span>
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs font-medium text-slate-600 md:gap-x-4">
                    <span>{tr.parent_name}</span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-cricket-orange" />
                      {tr.date}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-navy-700" />
                      {tr.slot}
                    </span>
                  </div>
                  {tr.notes && <p className="mt-1.5 line-clamp-1 text-xs text-slate-500 md:mt-2 md:line-clamp-none">Note: {tr.notes}</p>}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={`tel:+${tr.phone}`}
                    className="inline-flex h-10 items-center gap-1 rounded-xl border border-slate-200 px-3 text-xs font-bold text-navy-900 hover:bg-navy-50"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    Call
                  </a>
                  <a
                    href={buildWhatsAppLink(
                      tr.whatsapp || tr.phone,
                      `Namaste ${tr.parent_name}, your free trial for ${tr.student_name} at Sree Jee Cricket Academy on ${tr.date} (${tr.slot}) is confirmed!`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-1 rounded-xl bg-cricket-green px-3 text-xs font-bold text-white hover:bg-cricket-green-dark"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    WhatsApp
                  </a>
                  {tr.status === 'Requested' && (
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => updateStatus(tr.id, 'Confirmed')}
                      className="inline-flex h-10 items-center gap-1 rounded-xl bg-navy-900 px-3.5 text-xs font-bold text-white hover:bg-navy-800 disabled:opacity-60"
                    >
                      <Check className="h-3.5 w-3.5" />
                      Confirm
                    </button>
                  )}
                  {(tr.status === 'Requested' || tr.status === 'Confirmed') && (
                    <>
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => updateStatus(tr.id, 'Completed')}
                        className="inline-flex h-10 items-center gap-1 rounded-xl bg-emerald-600 px-3 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-60"
                      >
                        Done
                      </button>
                      <button
                        type="button"
                        disabled={busy}
                        aria-label="Cancel trial"
                        onClick={() => updateStatus(tr.id, 'Cancelled')}
                        className="inline-flex h-10 items-center gap-1 rounded-xl border border-red-200 bg-red-50 px-3 text-xs font-bold text-red-700 hover:bg-red-100 disabled:opacity-60"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </>
                  )}
                </div>
              </article>
            );
          })
        )}
      </div>
      )}
    </div>
  );
}

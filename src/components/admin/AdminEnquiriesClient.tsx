'use client';

import { useMemo, useState } from 'react';
import { Check, MessageCircle, Phone, RefreshCw, Search, X } from 'lucide-react';
import { AdminListSkeleton } from '@/components/ui/Skeleton';
import { buildWhatsAppLink } from '@/lib/security';
import type { EnquiryRecord, EnquiryStatus } from '@/lib/types';

const STATUSES: Array<'All' | EnquiryStatus> = [
  'All',
  'New',
  'Contacted',
  'Trial Booked',
  'Approved',
  'Joined',
  'Rejected',
];

const STATUS_BADGE: Record<EnquiryStatus, string> = {
  New: 'bg-orange-100 text-cricket-orange-dark',
  Contacted: 'bg-blue-100 text-blue-800',
  'Trial Booked': 'bg-purple-100 text-purple-800',
  Approved: 'bg-green-100 text-cricket-green-dark',
  Joined: 'bg-emerald-100 text-emerald-800',
  Rejected: 'bg-red-100 text-red-700',
};

export default function AdminEnquiriesClient({
  initialEnquiries,
  isLiveDb,
}: {
  initialEnquiries: EnquiryRecord[];
  isLiveDb: boolean;
}) {
  const [rows, setRows] = useState<EnquiryRecord[]>(initialEnquiries);
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | EnquiryStatus>('All');
  const [programFilter, setProgramFilter] = useState<'all' | 'day' | 'hostel'>('all');
  const [busyId, setBusyId] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [toast, setToast] = useState('');
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});

  const refreshRows = async () => {
    setRefreshing(true);
    try {
      const resp = await fetch('/api/admin/enquiries', { cache: 'no-store' });
      const json = (await resp.json().catch(() => ({}))) as {
        ok?: boolean;
        enquiries?: EnquiryRecord[];
        error?: string;
      };
      if (!resp.ok || !json.ok) {
        showToast(json.error || 'Could not refresh enquiries.');
        return;
      }
      setRows(json.enquiries || []);
      showToast('Enquiries refreshed.');
    } catch {
      showToast('Network error refreshing enquiries.');
    } finally {
      setRefreshing(false);
    }
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((r) => {
      if (statusFilter !== 'All' && r.status !== statusFilter) return false;
      if (programFilter !== 'all' && r.program_type !== programFilter) return false;
      if (!q) return true;
      return (
        r.student_name.toLowerCase().includes(q) ||
        r.parent_name.toLowerCase().includes(q) ||
        r.phone.includes(q) ||
        (r.ref_code || '').toLowerCase().includes(q)
      );
    });
  }, [rows, query, statusFilter, programFilter]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3500);
  };

  const runAction = async (
    id: string,
    payload: { action: 'approve' | 'reject' | 'status' | 'notes'; status?: EnquiryStatus; notes?: string }
  ) => {
    setBusyId(id);
    try {
      const resp = await fetch(`/api/admin/enquiries/${id}/action`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = (await resp.json().catch(() => ({}))) as {
        ok?: boolean;
        status?: EnquiryStatus;
        error?: string;
      };
      if (!resp.ok || !json.ok) {
        showToast(json.error || 'Action failed.');
        return;
      }

      setRows((prev) =>
        prev.map((row) =>
          row.id === id
            ? {
                ...row,
                status: json.status || row.status,
                notes: payload.notes !== undefined ? payload.notes : row.notes,
              }
            : row
        )
      );
      showToast(
        payload.action === 'approve'
          ? 'Approved! Student & parent records created.'
          : payload.action === 'reject'
          ? 'Enquiry marked Rejected.'
          : 'Updated successfully.'
      );
    } catch {
      showToast('Network error updating enquiry.');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-heading text-2xl font-extrabold text-navy-900 md:text-3xl">Enquiries</h1>
          <p className="mt-1 text-base text-slate-600">Call parents, add notes, or approve admissions.</p>
        </div>
        <div className="flex items-center gap-3">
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
          <span className="text-sm font-bold tabular-nums text-slate-500">{filtered.length} total</span>
        </div>
      </div>

      {refreshing && <AdminListSkeleton rows={4} embedded />}

      {toast && (
        <div className="animate-toast-in rounded-xl border border-navy-200 bg-navy-900 px-4 py-3 text-xs font-bold text-white shadow">
          {toast}
        </div>
      )}

      {!isLiveDb && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900">
          Connect Supabase environment variables to view &amp; approve live enquiries.
        </div>
      )}

      {/* Search & filters */}
      <div className="card-surface flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search student, parent, mobile, or ref code..."
            className="field-input pl-10"
          />
        </div>
        <select
          className="field-input sm:w-44"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as 'All' | EnquiryStatus)}
        >
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              Status: {s}
            </option>
          ))}
        </select>
        <select
          className="field-input sm:w-40"
          value={programFilter}
          onChange={(e) => setProgramFilter(e.target.value as 'all' | 'day' | 'hostel')}
        >
          <option value="all">All Programs</option>
          <option value="hostel">Hostel (₹7k)</option>
          <option value="day">Day Scholar</option>
        </select>
      </div>

      {/* Responsive card list (mobile-first, zero horizontal overflow) */}
      {!refreshing && (
      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="card-surface p-10 text-center text-sm text-slate-500">
            No matching enquiries found.
          </div>
        ) : (
          filtered.map((row) => {
            const busy = busyId === row.id;
            const draft = noteDrafts[row.id] ?? row.notes ?? '';
            return (
              <article key={row.id} className="animate-hero-enter card-surface p-4 transition md:p-6 md:hover:shadow-md">
                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-start sm:justify-between">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5 md:gap-2">
                      <h2 className="font-heading text-base font-extrabold text-navy-900 md:text-lg">{row.student_name}</h2>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold md:px-2.5 md:text-[11px] ${
                          STATUS_BADGE[row.status]
                        }`}
                      >
                        {row.status}
                      </span>
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-700 md:px-2.5 md:text-[11px]">
                        {row.program_type === 'hostel' ? 'Hostel' : 'Day'}
                      </span>
                    </div>
                    <p className="mt-1 truncate text-xs font-medium text-slate-500">
                      {row.parent_name} • {row.ref_code} • Age {row.age ?? '—'}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center">
                    <a
                      href={`tel:+${row.phone}`}
                      className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-xs font-bold text-navy-900 hover:bg-navy-50"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      Call
                    </a>
                    <a
                      href={buildWhatsAppLink(
                        row.whatsapp || row.phone,
                        `Namaste ${row.parent_name}, this is Coach Raj Yadav from Sree Jee Cricket Academy regarding ${row.student_name}'s enquiry (${row.ref_code}).`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-cricket-green px-3 text-xs font-bold text-white hover:bg-cricket-green-dark"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      WhatsApp
                    </a>
                  </div>
                </div>

                {row.message && (
                  <p className="mt-2.5 line-clamp-2 rounded-xl bg-slate-50 px-3 py-2 text-xs text-slate-700 md:mt-3 md:line-clamp-none md:px-3.5 md:py-2.5">
                    “{row.message}”
                  </p>
                )}

                <div className="mt-3 grid gap-2.5 border-t border-surface-border pt-3 md:mt-4 md:gap-3 md:pt-4 lg:grid-cols-12 lg:items-center">
                  <div className="flex gap-2 lg:col-span-6">
                    <input
                      type="text"
                      value={draft}
                      onChange={(e) => setNoteDrafts((prev) => ({ ...prev, [row.id]: e.target.value }))}
                      placeholder="Coach notes..."
                      className="field-input py-2 text-xs"
                    />
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => runAction(row.id, { action: 'notes', notes: draft })}
                      className="btn-outline-navy shrink-0 px-3 py-2 text-xs"
                    >
                      Save
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 sm:justify-end lg:col-span-6">
                    <select
                      disabled={busy}
                      value={row.status}
                      onChange={(e) =>
                        runAction(row.id, { action: 'status', status: e.target.value as EnquiryStatus })
                      }
                      className="field-input w-32 py-2 text-xs font-bold md:w-36"
                    >
                      {STATUSES.filter((s) => s !== 'All').map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>

                    <div className="flex items-center gap-2">
                      {row.status !== 'Approved' && row.status !== 'Joined' && (
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => runAction(row.id, { action: 'approve' })}
                          className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-cricket-green px-4 text-xs font-extrabold text-white hover:bg-cricket-green-dark disabled:opacity-60"
                        >
                          <Check className="h-4 w-4" />
                          Approve
                        </button>
                      )}
                      {row.status !== 'Rejected' && (
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => runAction(row.id, { action: 'reject' })}
                          aria-label="Reject enquiry"
                          className="inline-flex h-10 items-center gap-1 rounded-xl border border-red-200 bg-red-50 px-3 text-xs font-extrabold text-red-700 hover:bg-red-100 disabled:opacity-60"
                        >
                          <X className="h-4 w-4" />
                          <span className="hidden sm:inline">Reject</span>
                        </button>
                      )}
                    </div>
                  </div>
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

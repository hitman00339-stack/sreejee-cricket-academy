'use client';

import Link from 'next/link';
import {
  AlertCircle,
  ArrowRight,
  BedDouble,
  CalendarCheck,
  CheckCircle2,
  UserPlus,
  Users,
} from 'lucide-react';
import type { EnquiryRecord, TrialSessionRecord } from '@/lib/types';

interface Props {
  isLiveDb: boolean;
  stats: {
    newEnquiries: number;
    pendingTrials: number;
    activeStudents: number;
    hostelStudents: number;
  };
  recentEnquiries: EnquiryRecord[];
  upcomingTrials: TrialSessionRecord[];
}

export default function AdminDashboardClient({
  isLiveDb,
  stats,
  recentEnquiries,
  upcomingTrials,
}: Props) {
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">Coach Dashboard</h1>
          <p className="mt-1 text-sm text-slate-600">
            Daily admissions, free trials, and squad snapshot for Sree Jee Cricket Academy.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Link href="/admin/enquiries" className="btn-primary">
            <UserPlus className="h-4 w-4" />
            Review Enquiries
          </Link>
          <Link href="/admin/trials" className="btn-outline-navy">
            <CalendarCheck className="h-4 w-4" />
            Free Trials
          </Link>
        </div>
      </div>

      {!isLiveDb && (
        <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
          <div>
            <strong>Setup Pending (Preview Mode):</strong> Connect Sree Jee’s dedicated Supabase URL, Anon Key,
            and Service Role Key inside <code className="font-mono">.env.local</code> and run{' '}
            <code className="font-mono">supabase/migrations/001_sreejee_schema.sql</code> to enable live data.
          </div>
        </div>
      )}

      {/* KPI cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'New Enquiries', value: stats.newEnquiries, icon: UserPlus, tone: 'text-cricket-orange-dark bg-orange-50' },
          { label: 'Pending Trials', value: stats.pendingTrials, icon: CalendarCheck, tone: 'text-navy-800 bg-navy-100' },
          { label: 'Active Players', value: stats.activeStudents, icon: Users, tone: 'text-cricket-green-dark bg-green-50' },
          { label: 'Hostel Residents', value: `${stats.hostelStudents} / 25`, icon: BedDouble, tone: 'text-navy-900 bg-slate-100' },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.label} className="card-surface p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  {card.label}
                </span>
                <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${card.tone}`}>
                  <Icon className="h-4 w-4" />
                </span>
              </div>
              <div className="mt-3 font-heading text-3xl font-extrabold text-navy-900">{card.value}</div>
            </div>
          );
        })}
      </div>

      {/* Attention lists */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="card-surface p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-extrabold text-navy-900">Recent Enquiries</h2>
            <Link
              href="/admin/enquiries"
              className="inline-flex items-center gap-1 text-xs font-extrabold text-cricket-orange-dark hover:underline"
            >
              Open All <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          {recentEnquiries.length === 0 ? (
            <div className="mt-6 flex flex-col items-center rounded-2xl bg-slate-50 px-4 py-8 text-center">
              <CheckCircle2 className="h-8 w-8 text-slate-300" />
              <p className="mt-2 text-sm font-bold text-slate-700">No enquiries waiting right now</p>
              <p className="text-xs text-slate-500">
                Submissions from <code className="font-mono">/admission</code> &amp;{' '}
                <code className="font-mono">/contact</code> appear here instantly.
              </p>
            </div>
          ) : (
            <ul className="mt-4 divide-y divide-surface-border">
              {recentEnquiries.map((e) => (
                <li key={e.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <div className="truncate text-sm font-extrabold text-navy-900">{e.student_name}</div>
                    <div className="truncate text-xs text-slate-500">
                      Parent: {e.parent_name} • {e.program_type === 'hostel' ? 'Hostel (₹7k)' : 'Day Scholar'}
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full bg-orange-100 px-2.5 py-1 text-[11px] font-bold text-cricket-orange-dark">
                    {e.status}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="card-surface p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-extrabold text-navy-900">Upcoming Free Trials</h2>
            <Link
              href="/admin/trials"
              className="inline-flex items-center gap-1 text-xs font-extrabold text-cricket-orange-dark hover:underline"
            >
              Manage <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          {upcomingTrials.length === 0 ? (
            <div className="mt-6 flex flex-col items-center rounded-2xl bg-slate-50 px-4 py-8 text-center">
              <CalendarCheck className="h-8 w-8 text-slate-300" />
              <p className="mt-2 text-sm font-bold text-slate-700">No upcoming trial bookings</p>
              <p className="text-xs text-slate-500">
                Requests from <code className="font-mono">/trial</code> appear here for confirmation.
              </p>
            </div>
          ) : (
            <ul className="mt-4 divide-y divide-surface-border">
              {upcomingTrials.map((tr) => (
                <li key={tr.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <div className="truncate text-sm font-extrabold text-navy-900">{tr.student_name}</div>
                    <div className="truncate text-xs text-slate-500">
                      {tr.date} • {tr.slot}
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full bg-navy-100 px-2.5 py-1 text-[11px] font-bold text-navy-800">
                    {tr.status}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

'use client';

import Link from 'next/link';
import { AlertCircle } from 'lucide-react';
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
    <div className="mx-auto max-w-5xl space-y-5 md:space-y-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between md:gap-4">
        <div>
          <h1 className="font-heading text-[22px] font-extrabold text-navy-900 md:text-3xl">Dashboard</h1>
          <p className="mt-0.5 text-sm text-slate-600 md:mt-1 md:text-base">Enquiries, trials, and player counts.</p>
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-row sm:gap-3">
          <Link
            href="/admin/enquiries"
            className="inline-flex h-11 items-center justify-center rounded-xl bg-cricket-orange px-4 text-sm font-bold text-white hover:bg-cricket-orange-dark md:h-12 md:px-5"
          >
            Enquiries
          </Link>
          <Link
            href="/admin/trials"
            className="inline-flex h-11 items-center justify-center rounded-xl border border-slate-300 bg-white px-4 text-sm font-bold text-navy-900 hover:bg-slate-50 md:h-12 md:px-5"
          >
            Trials
          </Link>
        </div>
      </div>

      {!isLiveDb && (
        <div className="flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900 md:gap-3 md:p-4 md:text-sm">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 md:h-5 md:w-5" />
          <span>Database not connected yet. Add Supabase keys in environment settings.</span>
        </div>
      )}

      {/* 4 clean stats */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {[
          { label: 'New Enquiries', value: stats.newEnquiries },
          { label: 'Pending Trials', value: stats.pendingTrials },
          { label: 'Active Players', value: stats.activeStudents },
          { label: 'Hostel Beds', value: `${stats.hostelStudents}/25` },
        ].map((card) => (
          <div
            key={card.label}
            className="animate-hero-enter rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition md:p-5 md:hover:-translate-y-0.5 md:hover:shadow-md"
          >
            <div className="font-heading text-2xl font-extrabold tabular-nums text-navy-900 md:text-3xl">
              {card.value}
            </div>
            <div className="mt-0.5 text-xs text-slate-500 md:mt-1 md:text-sm">{card.label}</div>
          </div>
        ))}
      </div>

      {/* 2 simple lists */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
        <section className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm md:p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-lg font-bold text-navy-900">Recent Enquiries</h2>
            <Link href="/admin/enquiries" className="text-sm font-bold text-cricket-orange-dark hover:underline">
              All
            </Link>
          </div>
          {recentEnquiries.length === 0 ? (
            <p className="mt-4 text-sm text-slate-500">No enquiries yet.</p>
          ) : (
            <ul className="mt-4 divide-y divide-slate-200">
              {recentEnquiries.map((e) => (
                <li key={e.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <div className="truncate text-base font-bold text-navy-900">{e.student_name}</div>
                    <div className="truncate text-sm text-slate-500">
                      {e.parent_name} • {e.program_type === 'hostel' ? 'Hostel' : 'Day'}
                    </div>
                  </div>
                  <span className="shrink-0 text-sm font-semibold text-slate-600">{e.status}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm md:p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-lg font-bold text-navy-900">Upcoming Trials</h2>
            <Link href="/admin/trials" className="text-sm font-bold text-cricket-orange-dark hover:underline">
              All
            </Link>
          </div>
          {upcomingTrials.length === 0 ? (
            <p className="mt-4 text-sm text-slate-500">No trial bookings yet.</p>
          ) : (
            <ul className="mt-4 divide-y divide-slate-200">
              {upcomingTrials.map((tr) => (
                <li key={tr.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <div className="truncate text-base font-bold text-navy-900">{tr.student_name}</div>
                    <div className="truncate text-sm text-slate-500">{tr.date} • {tr.slot}</div>
                  </div>
                  <span className="shrink-0 text-sm font-semibold text-slate-600">{tr.status}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

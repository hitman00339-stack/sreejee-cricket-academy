import { redirect } from 'next/navigation';
import AdminShell from '@/components/admin/AdminShell';
import AdminDashboardClient from '@/components/admin/AdminDashboardClient';
import { getCurrentAdminServer } from '@/lib/admin-auth';
import { createServiceSupabase } from '@/lib/supabase/admin';
import type { EnquiryRecord, TrialSessionRecord } from '@/lib/types';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const { configured, admin } = await getCurrentAdminServer();

  if (configured && !admin) {
    redirect('/admin/login');
  }

  let stats = { newEnquiries: 0, pendingTrials: 0, activeStudents: 0, hostelStudents: 0 };
  let recentEnquiries: EnquiryRecord[] = [];
  let upcomingTrials: TrialSessionRecord[] = [];

  if (configured && admin) {
    const db = createServiceSupabase();
    if (db) {
      const [enqCount, trialCount, stuCount, hostelCount, recEnq, recTrials] = await Promise.all([
        db.from('enquiries').select('id', { count: 'exact', head: true }).eq('status', 'New'),
        db.from('trial_sessions').select('id', { count: 'exact', head: true }).eq('status', 'Requested'),
        db.from('students').select('id', { count: 'exact', head: true }).eq('status', 'active'),
        db.from('students').select('id', { count: 'exact', head: true }).eq('status', 'active').eq('type', 'hostel'),
        db.from('enquiries').select('*').order('created_at', { ascending: false }).limit(5),
        db.from('trial_sessions').select('*').in('status', ['Requested', 'Confirmed']).order('date', { ascending: true }).limit(5),
      ]);
      stats = {
        newEnquiries: enqCount.count ?? 0,
        pendingTrials: trialCount.count ?? 0,
        activeStudents: stuCount.count ?? 0,
        hostelStudents: hostelCount.count ?? 0,
      };
      recentEnquiries = (recEnq.data as EnquiryRecord[] | null) || [];
      upcomingTrials = (recTrials.data as TrialSessionRecord[] | null) || [];
    }
  }

  return (
    <AdminShell admin={admin} isLiveDb={configured}>
      <AdminDashboardClient
        isLiveDb={configured}
        stats={stats}
        recentEnquiries={recentEnquiries}
        upcomingTrials={upcomingTrials}
      />
    </AdminShell>
  );
}

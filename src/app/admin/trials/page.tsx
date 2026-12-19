import { redirect } from 'next/navigation';
import AdminShell from '@/components/admin/AdminShell';
import AdminTrialsClient from '@/components/admin/AdminTrialsClient';
import { getCurrentAdminServer } from '@/lib/admin-auth';
import { createServiceSupabase } from '@/lib/supabase/admin';
import type { TrialSessionRecord } from '@/lib/types';

export const dynamic = 'force-dynamic';

export default async function AdminTrialsPage() {
  const { configured, admin } = await getCurrentAdminServer();
  if (configured && !admin) redirect('/admin/login');

  let trials: TrialSessionRecord[] = [];
  if (configured && admin) {
    const db = createServiceSupabase();
    if (db) {
      const { data } = await db
        .from('trial_sessions')
        .select('*')
        .order('date', { ascending: true })
        .order('created_at', { ascending: false })
        .limit(200);
      trials = (data as TrialSessionRecord[] | null) || [];
    }
  }

  return (
    <AdminShell admin={admin} isLiveDb={configured}>
      <AdminTrialsClient initialTrials={trials} isLiveDb={configured} />
    </AdminShell>
  );
}

import { redirect } from 'next/navigation';
import AdminShell from '@/components/admin/AdminShell';
import AdminEnquiriesClient from '@/components/admin/AdminEnquiriesClient';
import { getCurrentAdminServer } from '@/lib/admin-auth';
import { createServiceSupabase } from '@/lib/supabase/admin';
import type { EnquiryRecord } from '@/lib/types';

export const dynamic = 'force-dynamic';

export default async function AdminEnquiriesPage() {
  const { configured, admin } = await getCurrentAdminServer();
  if (configured && !admin) redirect('/admin/login');

  let enquiries: EnquiryRecord[] = [];
  if (configured && admin) {
    const db = createServiceSupabase();
    if (db) {
      const { data } = await db
        .from('enquiries')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(200);
      enquiries = (data as EnquiryRecord[] | null) || [];
    }
  }

  return (
    <AdminShell admin={admin} isLiveDb={configured}>
      <AdminEnquiriesClient initialEnquiries={enquiries} isLiveDb={configured} />
    </AdminShell>
  );
}

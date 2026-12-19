import { NextRequest, NextResponse } from 'next/server';
import { requireAdminApi } from '@/lib/admin-auth';
import { createServiceSupabase } from '@/lib/supabase/admin';
import { createServerSupabase } from '@/lib/supabase/server';

export async function GET(req: NextRequest) {
  const auth = await requireAdminApi(['owner', 'assistant']);
  if (!auth.ok) return auth.response!;

  const db = createServiceSupabase() || (await createServerSupabase());
  if (!db) {
    return NextResponse.json({ ok: false, error: 'Database unavailable.' }, { status: 503 });
  }

  const status = req.nextUrl.searchParams.get('status') || '';
  const program = req.nextUrl.searchParams.get('program') || '';

  let query = db
    .from('enquiries')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(200);

  if (status && status !== 'All') {
    query = query.eq('status', status);
  }
  if (program === 'day' || program === 'hostel') {
    query = query.eq('program_type', program);
  }

  const { data, error } = await query;
  if (error) {
    console.error('[GET /api/admin/enquiries]', error.message);
    return NextResponse.json({ ok: false, error: 'Failed to load enquiries.' }, { status: 500 });
  }

  return NextResponse.json({ ok: true, enquiries: data || [] });
}

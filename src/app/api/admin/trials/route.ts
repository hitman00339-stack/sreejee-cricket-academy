import { NextResponse } from 'next/server';
import { requireAdminApi } from '@/lib/admin-auth';
import { createServiceSupabase } from '@/lib/supabase/admin';
import { createServerSupabase } from '@/lib/supabase/server';

export async function GET() {
  const auth = await requireAdminApi(['owner', 'assistant']);
  if (!auth.ok) return auth.response!;

  const db = createServiceSupabase() || (await createServerSupabase());
  if (!db) return NextResponse.json({ ok: false, error: 'Database unavailable.' }, { status: 503 });

  const { data, error } = await db
    .from('trial_sessions')
    .select('*')
    .order('date', { ascending: true })
    .order('created_at', { ascending: false })
    .limit(200);

  if (error) {
    console.error('[GET /api/admin/trials]', error.message);
    return NextResponse.json({ ok: false, error: 'Failed to load trials.' }, { status: 500 });
  }

  return NextResponse.json({ ok: true, trials: data || [] });
}

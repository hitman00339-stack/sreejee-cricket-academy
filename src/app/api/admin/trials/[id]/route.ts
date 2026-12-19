import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { requireAdminApi } from '@/lib/admin-auth';
import { createServiceSupabase } from '@/lib/supabase/admin';
import { createServerSupabase } from '@/lib/supabase/server';

const trialUpdateSchema = z.object({
  status: z.enum(['Requested', 'Confirmed', 'Completed', 'Cancelled']),
  notes: z.string().max(500).optional(),
});

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi(['owner', 'assistant']);
  if (!auth.ok) return auth.response!;

  const { id } = await context.params;
  try {
    const body = (await req.json()) as Record<string, unknown>;
    const parsed = trialUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ ok: false, error: 'Invalid trial update.' }, { status: 400 });
    }

    const db = createServiceSupabase() || (await createServerSupabase());
    if (!db) return NextResponse.json({ ok: false, error: 'Database unavailable.' }, { status: 503 });

    const payload: Record<string, string> = { status: parsed.data.status };
    if (parsed.data.notes !== undefined) payload.notes = parsed.data.notes;

    const { error } = await db.from('trial_sessions').update(payload).eq('id', id);
    if (error) {
      return NextResponse.json({ ok: false, error: 'Failed to update trial session.' }, { status: 500 });
    }

    return NextResponse.json({ ok: true, status: parsed.data.status });
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON payload.' }, { status: 400 });
  }
}

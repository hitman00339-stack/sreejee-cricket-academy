import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { createServiceSupabase } from '@/lib/supabase/admin';
import { sendWhatsAppMessage } from '@/lib/adapters/whatsapp';
import { checkRateLimit, normalizeIndianPhone } from '@/lib/security';

const trialSchema = z.object({
  student_name: z.string().trim().min(2).max(120),
  parent_name: z.string().trim().min(2).max(120),
  phone: z.string().trim().min(10).max(20),
  age: z.coerce.number().int().min(5).max(30).optional().nullable(),
  playing_role: z.string().trim().max(60).optional().default(''),
  date: z.string().trim().min(8).max(20),
  slot: z.string().trim().min(3).max(120),
  notes: z.string().trim().max(500).optional().default(''),
  website_hp: z.string().optional().default(''),
});

export async function POST(req: NextRequest) {
  const rl = checkRateLimit(req, 'trials', 10, 10 * 60 * 1000);
  if (!rl.ok) {
    return NextResponse.json({ ok: false, error: 'Too many requests. Please wait a few minutes.' }, { status: 429 });
  }

  try {
    const body = (await req.json()) as Record<string, unknown>;
    const parsed = trialSchema.safeParse({
      ...body,
      age: body.age ? Number(body.age) : null,
    });
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message || 'Please check the trial form fields.' },
        { status: 400 }
      );
    }

    const data = parsed.data;
    if (data.website_hp) return NextResponse.json({ ok: true, mode: 'live' });

    const cleanPhone = normalizeIndianPhone(data.phone);
    const service = createServiceSupabase();
    if (!service) {
      console.info('[Trial DEMO MODE]', { student: data.student_name, date: data.date, slot: data.slot });
      return NextResponse.json({ ok: true, mode: 'demo' });
    }

    const { data: trial, error } = await service
      .from('trial_sessions')
      .insert({
        student_name: data.student_name,
        parent_name: data.parent_name,
        phone: cleanPhone,
        whatsapp: cleanPhone,
        age: data.age ?? null,
        playing_role: data.playing_role,
        date: data.date,
        slot: data.slot,
        status: 'Requested',
        notes: data.notes,
      })
      .select('id')
      .single();

    if (error) {
      console.error('[Trial insert error]', error.message);
      return NextResponse.json({ ok: false, error: 'Could not save trial request.' }, { status: 500 });
    }

    await service.from('notifications').insert({
      user_role: 'admin',
      title: `Free Trial Request: ${data.student_name}`,
      body: `${data.date} • ${data.slot} • +${cleanPhone}`,
      link: '/admin/trials',
      is_read: false,
    });

    const waRes = await sendWhatsAppMessage({
      toPhone: cleanPhone,
      templateKey: 'trial_requested_v1',
      variables: { student_name: data.student_name, date: data.date, slot: data.slot },
      textFallback: `Namaste ${data.parent_name}, your free trial request for ${data.student_name} on ${data.date} (${data.slot}) is logged. Coach Raj Yadav will confirm shortly.`,
      bypassQuietHours: true,
    });

    await service.from('messages_log').insert({
      recipient_type: 'enquiry',
      recipient_id: trial.id,
      phone: cleanPhone,
      channel: 'whatsapp',
      template_key: 'trial_requested_v1',
      payload: { date: data.date, slot: data.slot },
      status: waRes.status,
      provider_id: waRes.providerId || '',
      error: waRes.error || '',
    });

    return NextResponse.json({ ok: true, mode: 'live', id: trial.id });
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request body.' }, { status: 400 });
  }
}

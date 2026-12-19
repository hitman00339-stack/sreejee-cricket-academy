import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { createServiceSupabase } from '@/lib/supabase/admin';
import { checkRateLimit, normalizeIndianPhone } from '@/lib/security';

const contactSchema = z.object({
  name: z.string().trim().min(2).max(120),
  phone: z.string().trim().min(10).max(20),
  message: z.string().trim().max(1000).optional().default(''),
  website_hp: z.string().optional().default(''),
});

export async function POST(req: NextRequest) {
  const rl = checkRateLimit(req, 'contact', 10, 10 * 60 * 1000);
  if (!rl.ok) {
    return NextResponse.json({ ok: false, error: 'Too many requests. Please wait a few minutes.' }, { status: 429 });
  }

  try {
    const body = (await req.json()) as Record<string, unknown>;
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message || 'Please check your input.' },
        { status: 400 }
      );
    }

    const data = parsed.data;
    if (data.website_hp) return NextResponse.json({ ok: true, mode: 'live' });

    const cleanPhone = normalizeIndianPhone(data.phone);
    const service = createServiceSupabase();
    if (!service) {
      console.info('[Contact DEMO MODE]', { name: data.name, phone: cleanPhone });
      return NextResponse.json({ ok: true, mode: 'demo' });
    }

    const refCode = `SJ-C${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
    const { error } = await service.from('enquiries').insert({
      ref_code: refCode,
      student_name: data.name,
      parent_name: data.name,
      phone: cleanPhone,
      whatsapp: cleanPhone,
      program_type: 'day',
      message: data.message,
      lead_source: 'contact_form',
      status: 'New',
      consent_terms: false,
      consent_comms: true,
      consent_timestamp: new Date().toISOString(),
    });

    if (error) {
      console.error('[Contact insert error]', error.message);
      return NextResponse.json({ ok: false, error: 'Could not save message.' }, { status: 500 });
    }

    await service.from('notifications').insert({
      user_role: 'admin',
      title: `Quick Contact Enquiry: ${data.name}`,
      body: `+${cleanPhone} — ${data.message.slice(0, 80) || 'Callback requested'}`,
      link: '/admin/enquiries',
      is_read: false,
    });

    return NextResponse.json({ ok: true, mode: 'live', ref_code: refCode });
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid payload.' }, { status: 400 });
  }
}

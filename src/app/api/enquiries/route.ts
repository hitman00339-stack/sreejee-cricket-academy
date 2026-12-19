import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { createServiceSupabase } from '@/lib/supabase/admin';
import { buildBrandedEmailHtml, sendEmail } from '@/lib/adapters/email';
import { sendWhatsAppMessage } from '@/lib/adapters/whatsapp';
import { checkRateLimit, normalizeIndianPhone, verifyTurnstileToken } from '@/lib/security';

const enquirySchema = z.object({
  student_name: z.string().trim().min(2, 'Student name is required').max(120),
  dob: z.string().trim().optional().or(z.literal('')),
  age: z.coerce.number().int().min(5).max(30).optional().nullable(),
  playing_role: z.string().trim().max(60).default('All-Rounder'),
  experience: z.string().trim().max(60).default('Beginner'),
  parent_name: z.string().trim().min(2, 'Parent/guardian name is required').max(120),
  phone: z.string().trim().min(10, 'Valid 10-digit mobile number is required').max(20),
  whatsapp: z.string().trim().max(20).optional().or(z.literal('')),
  email: z.string().trim().email('Invalid email').optional().or(z.literal('')),
  address: z.string().trim().max(400).optional().or(z.literal('')),
  program_type: z.enum(['day', 'hostel']).default('day'),
  preferred_batch: z.string().trim().max(120).optional().or(z.literal('')),
  referral_code_used: z.string().trim().max(60).optional().or(z.literal('')),
  lead_source: z.string().trim().max(60).default('website'),
  message: z.string().trim().max(1000).optional().or(z.literal('')),
  consent_terms: z.boolean().refine((v) => v === true, 'Terms acceptance is required'),
  consent_comms: z.boolean().refine((v) => v === true, 'Communication permission is required'),
  consent_ai_calls: z.boolean().default(false),
  website_hp: z.string().optional().default(''),
  turnstile_token: z.string().optional(),
});

const ALLOWED_IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const MAX_PHOTO_BYTES = 3 * 1024 * 1024;

function parseBool(v: unknown): boolean {
  if (typeof v === 'boolean') return v;
  return String(v).toLowerCase() === 'true' || String(v) === '1' || String(v) === 'on';
}

export async function POST(req: NextRequest) {
  const rl = checkRateLimit(req, 'enquiries', 10, 10 * 60 * 1000);
  if (!rl.ok) {
    return NextResponse.json(
      { ok: false, error: 'Too many submissions. Please wait a few minutes and try again.' },
      { status: 429 }
    );
  }

  try {
    const contentType = req.headers.get('content-type') || '';
    let rawPayload: Record<string, unknown> = {};
    let photoFile: File | null = null;

    if (contentType.includes('multipart/form-data')) {
      const fd = await req.formData();
      fd.forEach((value: FormDataEntryValue, key: string) => {
        if (key === 'photo' && value instanceof File && value.size > 0) {
          photoFile = value;
        } else {
          rawPayload[key] = value;
        }
      });
    } else {
      rawPayload = (await req.json()) as Record<string, unknown>;
    }

    const parsed = enquirySchema.safeParse({
      student_name: rawPayload.student_name,
      dob: rawPayload.dob || '',
      age: rawPayload.age ? Number(rawPayload.age) : null,
      playing_role: rawPayload.playing_role || 'All-Rounder',
      experience: rawPayload.experience || 'Beginner',
      parent_name: rawPayload.parent_name,
      phone: rawPayload.phone,
      whatsapp: rawPayload.whatsapp || '',
      email: rawPayload.email || '',
      address: rawPayload.address || '',
      program_type: rawPayload.program_type === 'hostel' ? 'hostel' : 'day',
      preferred_batch: rawPayload.preferred_batch || '',
      referral_code_used: rawPayload.referral_code_used || '',
      lead_source: rawPayload.lead_source || 'website',
      message: rawPayload.message || '',
      consent_terms: parseBool(rawPayload.consent_terms),
      consent_comms: parseBool(rawPayload.consent_comms),
      consent_ai_calls: parseBool(rawPayload.consent_ai_calls),
      website_hp: String(rawPayload.website_hp || ''),
      turnstile_token: rawPayload.turnstile_token ? String(rawPayload.turnstile_token) : undefined,
    });

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message || 'Please check the form fields.' },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // Honeypot silent success to frustrate bots
    if (data.website_hp) {
      return NextResponse.json({ ok: true, ref_code: 'SJ-RECEIVED', mode: 'live' });
    }

    const captchaOk = await verifyTurnstileToken(data.turnstile_token);
    if (!captchaOk) {
      return NextResponse.json({ ok: false, error: 'Security verification failed. Please retry.' }, { status: 400 });
    }

    const cleanPhone = normalizeIndianPhone(data.phone);
    if (cleanPhone.length < 10) {
      return NextResponse.json({ ok: false, error: 'Please provide a valid 10-digit mobile number.' }, { status: 400 });
    }
    const cleanWhatsApp = normalizeIndianPhone(data.whatsapp || data.phone);

    if (photoFile) {
      const f = photoFile as File;
      if (!ALLOWED_IMAGE_TYPES.has(f.type)) {
        return NextResponse.json({ ok: false, error: 'Only JPG, PNG, or WebP photos are allowed.' }, { status: 400 });
      }
      if (f.size > MAX_PHOTO_BYTES) {
        return NextResponse.json({ ok: false, error: 'Photo must be smaller than 3 MB.' }, { status: 400 });
      }
    }

    const refCode = `SJ-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    const service = createServiceSupabase();

    if (!service) {
      // Safe demo mode before Supabase keys are wired
      console.info('[Enquiry DEMO MODE]', { refCode, student: data.student_name, program: data.program_type });
      return NextResponse.json({
        ok: true,
        mode: 'demo',
        ref_code: refCode,
        message: 'Validated cleanly in demo mode (connect Supabase env keys for live DB storage).',
      });
    }

    let photoUrl = '';
    if (photoFile) {
      const f = photoFile as File;
      const ext = f.type === 'image/png' ? 'png' : f.type === 'image/webp' ? 'webp' : 'jpg';
      const storagePath = `enquiries/${refCode.toLowerCase()}-${Date.now()}.${ext}`;
      const buf = Buffer.from(await f.arrayBuffer());
      const { error: uploadErr } = await service.storage
        .from('student-photos')
        .upload(storagePath, buf, { contentType: f.type, upsert: false });
      if (!uploadErr) {
        photoUrl = storagePath; // Stored privately; admin retrieves via signed URL
      } else {
        console.warn('[Photo upload warning]', uploadErr.message);
      }
    }

    const { data: inserted, error: insertErr } = await service
      .from('enquiries')
      .insert({
        ref_code: refCode,
        student_name: data.student_name,
        dob: data.dob || null,
        age: data.age ?? null,
        playing_role: data.playing_role,
        experience: data.experience,
        parent_name: data.parent_name,
        phone: cleanPhone,
        whatsapp: cleanWhatsApp,
        email: data.email || '',
        address: data.address || '',
        program_type: data.program_type,
        preferred_batch: data.preferred_batch || '',
        referral_code_used: data.referral_code_used || '',
        lead_source: data.lead_source || 'website',
        message: data.message || '',
        photo_url: photoUrl,
        consent_terms: data.consent_terms,
        consent_comms: data.consent_comms,
        consent_ai_calls: data.consent_ai_calls,
        consent_timestamp: new Date().toISOString(),
        status: 'New',
      })
      .select('id, ref_code')
      .single();

    if (insertErr) {
      console.error('[Enquiry insert error]', insertErr.message);
      return NextResponse.json({ ok: false, error: 'Failed to save enquiry. Please try again.' }, { status: 500 });
    }

    // Create internal Coach notification
    await service.from('notifications').insert({
      user_role: 'admin',
      title: `New ${data.program_type === 'hostel' ? 'Hostel' : 'Day'} Enquiry: ${data.student_name}`,
      body: `Parent: ${data.parent_name} (+${cleanPhone}) • Ref: ${inserted.ref_code}`,
      link: '/admin/enquiries',
      is_read: false,
    });

    // Safe mock-ready parent confirmation (instant reply bypasses quiet hours)
    const waRes = await sendWhatsAppMessage({
      toPhone: cleanWhatsApp,
      templateKey: 'enquiry_received_v1',
      variables: {
        parent_name: data.parent_name,
        student_name: data.student_name,
        ref_code: inserted.ref_code,
      },
      textFallback: `Namaste ${data.parent_name}, Sree Jee Cricket Academy has received ${data.student_name}'s admission form (Ref: ${inserted.ref_code}). Coach Raj Yadav ("Sherra") will contact you shortly.`,
      bypassQuietHours: true,
    });

    await service.from('messages_log').insert({
      recipient_type: 'enquiry',
      recipient_id: inserted.id,
      phone: cleanWhatsApp,
      channel: 'whatsapp',
      template_key: 'enquiry_received_v1',
      payload: { ref_code: inserted.ref_code, student_name: data.student_name },
      status: waRes.status,
      provider_id: waRes.providerId || '',
      error: waRes.error || '',
    });

    if (data.email) {
      const emailRes = await sendEmail({
        to: data.email,
        subject: `Admission Enquiry Received — ${inserted.ref_code} | Sree Jee Cricket Academy`,
        html: buildBrandedEmailHtml('Admission Enquiry Received', [
          `Namaste ${data.parent_name},`,
          `Thank you for applying for <strong>${data.student_name}</strong> (${data.program_type === 'hostel' ? 'Hostel + Full Training' : 'Day Scholar Training'}).`,
          `Your Reference ID is <strong>${inserted.ref_code}</strong>. Coach Raj Yadav ("Sherra") will review your application and connect with you personally.`,
        ]),
      });
      await service.from('messages_log').insert({
        recipient_type: 'enquiry',
        recipient_id: inserted.id,
        email: data.email,
        channel: 'email',
        template_key: 'enquiry_received_email',
        payload: { ref_code: inserted.ref_code },
        status: emailRes.status,
        provider_id: emailRes.providerId || '',
        error: emailRes.error || '',
      });
    }

    // Coach alert email if configured
    const coachEmail =
      process.env.COACH_ALERT_EMAIL ||
      process.env.COACH_EMAIL ||
      process.env.NEXT_PUBLIC_ACADEMY_EMAIL;
    if (coachEmail) {
      await sendEmail({
        to: coachEmail,
        subject: `New Enquiry (${inserted.ref_code}): ${data.student_name}`,
        html: buildBrandedEmailHtml('New Admission Enquiry', [
          `<strong>Student:</strong> ${data.student_name} (Age: ${data.age ?? 'N/A'}, ${data.playing_role})`,
          `<strong>Parent:</strong> ${data.parent_name} &bull; Phone: +${cleanPhone}`,
          `<strong>Program:</strong> ${data.program_type === 'hostel' ? 'Hostel (₹7,000/mo)' : 'Day Scholar'}`,
          `<strong>Batch:</strong> ${data.preferred_batch || 'Not specified'}`,
        ]),
      });
    }

    return NextResponse.json({
      ok: true,
      mode: 'live',
      id: inserted.id,
      ref_code: inserted.ref_code,
    });
  } catch (err) {
    console.error('[POST /api/enquiries error]', err);
    return NextResponse.json({ ok: false, error: 'Invalid request payload.' }, { status: 400 });
  }
}

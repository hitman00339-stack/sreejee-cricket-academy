import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { requireAdminApi } from '@/lib/admin-auth';
import { createServiceSupabase } from '@/lib/supabase/admin';
import { createServerSupabase } from '@/lib/supabase/server';
import { sendWhatsAppMessage } from '@/lib/adapters/whatsapp';
import { buildBrandedEmailHtml, sendEmail } from '@/lib/adapters/email';

const actionSchema = z.object({
  action: z.enum(['approve', 'reject', 'status', 'notes']),
  status: z.enum(['New', 'Contacted', 'Trial Booked', 'Approved', 'Joined', 'Rejected']).optional(),
  notes: z.string().max(1500).optional(),
});

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi(['owner', 'assistant']);
  if (!auth.ok) return auth.response!;

  const { id } = await context.params;
  if (!id || id.length < 10) {
    return NextResponse.json({ ok: false, error: 'Invalid enquiry ID.' }, { status: 400 });
  }

  try {
    const body = (await req.json()) as Record<string, unknown>;
    const parsed = actionSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ ok: false, error: 'Invalid action payload.' }, { status: 400 });
    }

    const db = createServiceSupabase() || (await createServerSupabase());
    if (!db) return NextResponse.json({ ok: false, error: 'Database unavailable.' }, { status: 503 });

    const { data: enquiry, error: fetchErr } = await db
      .from('enquiries')
      .select('*')
      .eq('id', id)
      .maybeSingle();

    if (fetchErr || !enquiry) {
      return NextResponse.json({ ok: false, error: 'Enquiry not found.' }, { status: 404 });
    }

    const { action, status, notes } = parsed.data;

    if (action === 'notes') {
      const { error: updErr } = await db
        .from('enquiries')
        .update({ notes: notes ?? '' })
        .eq('id', id);
      if (updErr) return NextResponse.json({ ok: false, error: 'Failed to save notes.' }, { status: 500 });
      return NextResponse.json({ ok: true, status: enquiry.status, notes: notes ?? '' });
    }

    if (action === 'status' && status) {
      const { error: updErr } = await db.from('enquiries').update({ status }).eq('id', id);
      if (updErr) return NextResponse.json({ ok: false, error: 'Failed to update status.' }, { status: 500 });
      return NextResponse.json({ ok: true, status });
    }

    if (action === 'reject') {
      const { error: updErr } = await db
        .from('enquiries')
        .update({ status: 'Rejected', notes: notes !== undefined ? notes : enquiry.notes })
        .eq('id', id);
      if (updErr) return NextResponse.json({ ok: false, error: 'Failed to reject enquiry.' }, { status: 500 });
      return NextResponse.json({ ok: true, status: 'Rejected' });
    }

    // APPROVE -> Create Parent + Student (idempotent if already converted)
    let studentId: string | null = enquiry.converted_student_id || null;

    if (!studentId) {
      // Find existing parent by phone or create one
      const { data: existingParent } = await db
        .from('parents')
        .select('id')
        .eq('phone', enquiry.phone)
        .limit(1)
        .maybeSingle();

      let parentId: string | null = existingParent?.id || null;

      if (!parentId) {
        const { data: newParent, error: pErr } = await db
          .from('parents')
          .insert({
            name: enquiry.parent_name,
            phone: enquiry.phone,
            whatsapp: enquiry.whatsapp || enquiry.phone,
            email: enquiry.email || '',
            address: enquiry.address || '',
            consent_records: [
              {
                type: 'admission_form',
                terms: enquiry.consent_terms,
                comms: enquiry.consent_comms,
                ai_calls: enquiry.consent_ai_calls,
                timestamp: enquiry.consent_timestamp || new Date().toISOString(),
              },
            ],
          })
          .select('id')
          .single();

        if (pErr || !newParent) {
          console.error('[Approve parent create error]', pErr?.message);
          return NextResponse.json({ ok: false, error: 'Failed to create parent record.' }, { status: 500 });
        }
        parentId = newParent.id;
      }

      // Generate unique student referral code
      const referralCode = `SREE-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;

      const { data: newStudent, error: sErr } = await db
        .from('students')
        .insert({
          full_name: enquiry.student_name,
          dob: enquiry.dob || null,
          age: enquiry.age || null,
          playing_role: enquiry.playing_role || 'All-Rounder',
          experience_level: enquiry.experience || 'Beginner',
          type: enquiry.program_type === 'hostel' ? 'hostel' : 'day',
          photo_url: enquiry.photo_url || '',
          status: 'active',
          parent_id: parentId,
          referral_code_used: enquiry.referral_code_used || '',
          referral_code: referralCode,
          lead_source: enquiry.lead_source || 'website',
          notes: enquiry.message || '',
        })
        .select('id')
        .single();

      if (sErr || !newStudent) {
        console.error('[Approve student create error]', sErr?.message);
        return NextResponse.json({ ok: false, error: 'Failed to create student record.' }, { status: 500 });
      }
      studentId = newStudent.id;
    }

    const { error: finalErr } = await db
      .from('enquiries')
      .update({
        status: 'Approved',
        converted_student_id: studentId,
        notes: notes !== undefined ? notes : enquiry.notes,
      })
      .eq('id', id);

    if (finalErr) {
      return NextResponse.json({ ok: false, error: 'Student created, but failed to update enquiry.' }, { status: 500 });
    }

    // Send mock-safe welcome message
    const targetPhone = enquiry.whatsapp || enquiry.phone;
    if (targetPhone && enquiry.consent_comms !== false) {
      const waRes = await sendWhatsAppMessage({
        toPhone: targetPhone,
        templateKey: 'admission_approved_v1',
        variables: {
          parent_name: enquiry.parent_name,
          student_name: enquiry.student_name,
          program: enquiry.program_type === 'hostel' ? 'Hostel + Full Training' : 'Day Scholar',
        },
        textFallback: `Congratulations ${enquiry.parent_name}! ${enquiry.student_name}'s admission at Sree Jee Cricket Academy (${enquiry.program_type === 'hostel' ? 'Hostel' : 'Day Scholar'}) is approved. Coach Raj Yadav will share batch & fee details shortly.`,
        bypassQuietHours: true,
      });

      await db.from('messages_log').insert({
        recipient_type: 'student',
        recipient_id: studentId,
        phone: targetPhone,
        channel: 'whatsapp',
        template_key: 'admission_approved_v1',
        payload: { ref_code: enquiry.ref_code },
        status: waRes.status,
        provider_id: waRes.providerId || '',
        error: waRes.error || '',
      });
    }

    if (enquiry.email) {
      await sendEmail({
        to: enquiry.email,
        subject: `Welcome to Sree Jee Cricket Academy — ${enquiry.student_name} Approved!`,
        html: buildBrandedEmailHtml('Admission Approved!', [
          `Namaste ${enquiry.parent_name},`,
          `We are delighted to welcome <strong>${enquiry.student_name}</strong> to <strong>Sree Jee Cricket Academy</strong> under Coach Raj Yadav ("Sherra").`,
          `Program: <strong>${enquiry.program_type === 'hostel' ? 'Hostel + Full Training (₹7,000/month)' : 'Day Scholar Training'}</strong>. Fee & batch onboarding instructions will follow shortly.`,
        ]),
      });
    }

    return NextResponse.json({
      ok: true,
      status: 'Approved',
      converted_student_id: studentId,
    });
  } catch (err) {
    console.error('[POST /api/admin/enquiries/[id]/action]', err);
    return NextResponse.json({ ok: false, error: 'Server error processing action.' }, { status: 500 });
  }
}

import { NextResponse } from 'next/server';
import { isServerSupabaseConfigured } from '@/lib/supabase/server';

export async function GET() {
  const configured = isServerSupabaseConfigured();
  return NextResponse.json({
    ok: true,
    service: 'sree-jee-cricket-academy',
    mode: configured ? 'live' : 'setup_pending',
    whatsapp_provider: process.env.WHATSAPP_PROVIDER || 'mock',
    email_configured: Boolean(process.env.RESEND_API_KEY),
    timestamp: new Date().toISOString(),
  });
}

import { NextResponse } from 'next/server';
import { createServerSupabase, isServerSupabaseConfigured } from './supabase/server';
import { createServiceSupabase } from './supabase/admin';
import type { AdminUser } from './types';

export interface AdminAuthResult {
  ok: boolean;
  admin?: AdminUser;
  response?: NextResponse;
}

/**
 * Verifies the caller has a valid isolated `sjca-auth` Supabase session AND an active
 * row inside `public.admin_users` (RBAC: 'owner' | 'assistant').
 */
export async function requireAdminApi(allowedRoles: Array<'owner' | 'assistant'> = ['owner', 'assistant']): Promise<AdminAuthResult> {
  if (!isServerSupabaseConfigured()) {
    return {
      ok: false,
      response: NextResponse.json(
        { ok: false, error: 'Supabase is not configured yet. Add Sree Jee env variables first.' },
        { status: 503 }
      ),
    };
  }

  const supabase = await createServerSupabase();
  if (!supabase) {
    return {
      ok: false,
      response: NextResponse.json({ ok: false, error: 'Database unavailable.' }, { status: 503 }),
    };
  }

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return {
      ok: false,
      response: NextResponse.json({ ok: false, error: 'Unauthorized — please sign in.' }, { status: 401 }),
    };
  }

  const service = createServiceSupabase();
  const db = service || supabase;

  const { data: adminRow, error: roleError } = await db
    .from('admin_users')
    .select('id, email, full_name, role, phone, active')
    .eq('id', user.id)
    .eq('active', true)
    .maybeSingle();

  if (roleError || !adminRow) {
    return {
      ok: false,
      response: NextResponse.json(
        { ok: false, error: 'Forbidden — account is not an active academy admin.' },
        { status: 403 }
      ),
    };
  }

  const admin = adminRow as AdminUser;
  if (!allowedRoles.includes(admin.role)) {
    return {
      ok: false,
      response: NextResponse.json({ ok: false, error: 'Forbidden — insufficient role permissions.' }, { status: 403 }),
    };
  }

  return { ok: true, admin };
}

/**
 * Helper for Admin Server Components to load the current admin profile cleanly.
 */
export async function getCurrentAdminServer(): Promise<{
  configured: boolean;
  admin: AdminUser | null;
}> {
  if (!isServerSupabaseConfigured()) return { configured: false, admin: null };
  const supabase = await createServerSupabase();
  if (!supabase) return { configured: false, admin: null };

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { configured: true, admin: null };

  const service = createServiceSupabase();
  const db = service || supabase;
  const { data } = await db
    .from('admin_users')
    .select('id, email, full_name, role, phone, active')
    .eq('id', user.id)
    .eq('active', true)
    .maybeSingle();

  return { configured: true, admin: (data as AdminUser | null) || null };
}

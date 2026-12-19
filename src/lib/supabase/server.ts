import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export function isServerSupabaseConfigured(): boolean {
  return Boolean(url && anonKey && !url.includes('your-sreejee-project-ref'));
}

export async function createServerSupabase() {
  if (!isServerSupabaseConfigured()) return null;
  const cookieStore = await cookies();

  return createServerClient(url, anonKey, {
    cookieOptions: {
      name: 'sjca-auth',
      sameSite: 'lax',
      path: '/',
    },
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet: Array<{ name: string; value: string; options?: Record<string, unknown> }>) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options)
          );
        } catch {
          // Server Components cannot always set cookies; middleware/route handlers handle refresh.
        }
      },
    },
  });
}

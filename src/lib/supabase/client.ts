import { createBrowserClient } from '@supabase/ssr';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export function isSupabaseConfigured(): boolean {
  return Boolean(url && anonKey && !url.includes('your-sreejee-project-ref'));
}

/**
 * Browser Supabase client isolated strictly to Sree Jee Cricket Academy
 * via custom cookie name `sjca-auth` so sessions never clash with any other app.
 */
export function createClient() {
  if (!isSupabaseConfigured()) return null;
  return createBrowserClient(url, anonKey, {
    cookieOptions: {
      name: 'sjca-auth',
      sameSite: 'lax',
      path: '/',
    },
  });
}

import { createClient } from '@supabase/supabase-js';

/**
 * Server-only privileged Supabase client using SUPABASE_SERVICE_ROLE_KEY.
 * NEVER import this module into any Client Component.
 */
export function createServiceSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';

  if (!url || !serviceKey || url.includes('your-sreejee-project-ref')) {
    return null;
  }

  return createClient(url, serviceKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });
}

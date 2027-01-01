import { getSupabasePublicConfig } from '@/lib/supabase/env';

/**
 * Whether the auth service answers at all. OAuth leaves the site, so when the
 * project is paused or offline the person would land on a browser error page.
 * Any HTTP answer counts as reachable; the sign-in itself reports real errors.
 */
export async function isAuthReachable(timeoutMs = 5000): Promise<boolean> {
  const { url, key } = getSupabasePublicConfig();
  try {
    await fetch(`${url}/auth/v1/health`, {
      headers: { apikey: key },
      cache: 'no-store',
      signal: AbortSignal.timeout(timeoutMs),
    });
    return true;
  } catch {
    return false;
  }
}

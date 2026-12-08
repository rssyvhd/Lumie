import { createClient, type SupabaseClient } from '@supabase/supabase-js'

/**
 * Supabase browser client.
 *
 * Only the public anon key ever reaches the bundle. Row Level Security on the
 * `profiles` table decides what a signed-in user may read or write, so the
 * service role key must never appear in frontend code or in Vite env vars.
 *
 * Required environment variables (see `.env.example`):
 *   VITE_SUPABASE_URL
 *   VITE_SUPABASE_ANON_KEY
 */
const url = import.meta.env.VITE_SUPABASE_URL?.trim()
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim()

export const isSupabaseConfigured = Boolean(url && anonKey)

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(url as string, anonKey as string, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
        flowType: 'pkce',
        storageKey: 'lumie-auth',
      },
    })
  : null

export const SUPABASE_SETUP_MESSAGE =
  'اتصال به Supabase هنوز تنظیم نشده است. مقدارهای VITE_SUPABASE_URL و VITE_SUPABASE_ANON_KEY را در متغیرهای محیطی قرار دهید تا ثبت‌نام و ورود فعال شود.'

export function requireSupabase(): SupabaseClient {
  if (!supabase) throw new Error(SUPABASE_SETUP_MESSAGE)
  return supabase
}

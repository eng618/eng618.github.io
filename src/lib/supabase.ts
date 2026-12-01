import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || '';

/**
 * True only when real Supabase credentials are present. When false (e.g. during
 * a static build without the Supabase env vars), the client below is built with
 * a placeholder URL so the module loads without throwing at prerender time.
 * Features that call Supabase will degrade gracefully at runtime instead of
 * crashing the build.
 */
export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey && !supabaseUrl.includes('your-project'));

const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : // Placeholder keeps the module loadable during builds without credentials.
    createClient('https://placeholder.supabase.co', 'placeholder-anon-key');

if (!isSupabaseConfigured && typeof window !== 'undefined') {
  console.warn('⚠️ Supabase credentials are missing or using placeholder values. Please check your .env.local file.');
}

export { supabase };
export default supabase;

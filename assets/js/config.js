export const SUPABASE_URL = globalThis.__ENV__?.SUPABASE_URL || '';
export const SUPABASE_ANON_KEY = globalThis.__ENV__?.SUPABASE_ANON_KEY || '';
export const APP_MODE = SUPABASE_URL && SUPABASE_ANON_KEY ? 'supabase' : 'local';

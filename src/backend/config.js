// مفاتيح عامة فقط (publishable). الحماية من RLS في قاعدة البيانات.
export const SUPABASE_URL = (import.meta.env || {}).VITE_SUPABASE_URL || 'https://arqoyakjeadkaufhwzim.supabase.co'
export const SUPABASE_KEY = (import.meta.env || {}).VITE_SUPABASE_PUBLISHABLE_KEY || 'sb_publishable_h2FlGYZU9Z4GxIQ-R9evTw_lf5iKakq'
export const APP_VERSION = '1.1.0'

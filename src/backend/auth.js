import { createClient } from '@supabase/supabase-js'
import { SUPABASE_URL, SUPABASE_KEY } from './config.js'

// عميل واحد. الجلسة تُحفظ في المتصفح ويُجدَّد الرمز تلقائيًا.
export const sb = createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: 'pkce' },
})

export const POLICY_VERSION = '2026-12-06-draft'

// يحوّل أخطاء Supabase إلى مفاتيح رسائل الواجهة (AERR).
export function errKey(e) {
  const m = String((e && (e.code || e.message)) || '').toLowerCase()
  const st = e && e.status
  if (st === 429 || m.includes('rate') || m.includes('too many')) return 'many'
  if (m.includes('signup') || m.includes('not allowed') || m.includes('user_not_found') || m.includes('otp_disabled')) return 'none'
  if (m.includes('expired')) return 'expired'
  if (m.includes('invalid') || m.includes('token')) return 'wrong'
  if (m.includes('fetch') || m.includes('network')) return 'net'
  return 'send'
}

// يرسل رمزًا من 6 أرقام إلى البريد. create=false: دخول فقط، لا ينشئ حسابًا.
export async function sendCode(email, create) {
  const { error } = await sb.auth.signInWithOtp({ email, options: { shouldCreateUser: !!create } })
  if (error) throw error
}

export async function verifyCode(email, token) {
  const { data, error } = await sb.auth.verifyOtp({ email, token, type: 'email' })
  if (error) throw error
  return data.session
}

export async function googleSignIn() {
  const redirectTo = window.location.origin + window.location.pathname
  const { error } = await sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo } })
  if (error) throw error
}

export async function currentUser() {
  const { data } = await sb.auth.getSession()
  return data && data.session ? data.session.user : null
}

export async function signOut() {
  await sb.auth.signOut()
}

// موافقات التسجيل: حفظ الإجابات + الشروط + الخصوصية، بنسخة السياسة الحالية.
export async function recordConsents(userId) {
  const rows = ['store_answers', 'terms', 'privacy'].map((kind) => ({ user_id: userId, kind, policy_version: POLICY_VERSION }))
  const { error } = await sb.from('khuzama_consents').insert(rows)
  if (error) throw error
}

export async function hasConsent() {
  const { data, error } = await sb.rpc('khuzama_has_consent', { p_kind: 'store_answers' })
  if (error) throw error
  return !!data
}

// نسخة البيانات في الحساب: صف واحد لكل مستخدمة في khuzama_routines (data = بيانات التطبيق المحفوظة).
export async function pullData() {
  const u = await currentUser()
  if (!u) throw new Error('no session')
  const { data, error } = await sb.from('khuzama_routines').select('data, updated_at').eq('user_id', u.id).maybeSingle()
  if (error) throw error
  return data ? { data: data.data || {}, at: data.updated_at } : null
}

export async function pushData(blob) {
  const u = await currentUser()
  if (!u) throw new Error('no session')
  if (!(await hasConsent())) throw new Error('no consent')
  const at = new Date().toISOString()
  const { error } = await sb.from('khuzama_routines').upsert({ user_id: u.id, data: blob, updated_at: at })
  if (error) throw error
  return at
}

export async function deleteAccount() {
  const { error } = await sb.rpc('khuzama_delete_my_account')
  if (error) throw error
  await sb.auth.signOut()
}

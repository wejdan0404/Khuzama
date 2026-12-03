// خُزامى: طبقة الحساب والبيانات على Supabase.
// المفتاح هنا هو publishable (عام بتصميمه). الحماية الحقيقية في RLS داخل قاعدة البيانات.
// لا تضع مفتاح service_role في هذا الملف أبداً.

import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

export const SUPABASE_URL = 'https://arqoyakjeadkaufhwzim.supabase.co';
export const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_h2FlGYZU9Z4GxIQ-R9evTw_lf5iKakq';

export const POLICY_VERSION = '2026-12-03';

const sb = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: { persistSession: true, autoRefreshToken: true },
});

// ---------- الدخول ----------

// تسجيل جديد بالإيميل وكلمة المرور
export async function signUp(email, password) {
  const { data, error } = await sb.auth.signUp({ email, password });
  if (error) throw error;
  if (data.user) await ensureProfile();
  return data.user;
}

// دخول بالإيميل وكلمة المرور
export async function signIn(email, password) {
  const { data, error } = await sb.auth.signInWithPassword({ email, password });
  if (error) throw error;
  await ensureProfile();
  return data.user;
}

export async function signOut() {
  const { error } = await sb.auth.signOut();
  if (error) throw error;
}

export async function currentUser() {
  const { data } = await sb.auth.getUser();
  return data.user ?? null;
}

async function requireUser() {
  const user = await currentUser();
  if (!user) throw new Error('not signed in');
  return user;
}

async function ensureProfile() {
  const user = await requireUser();
  const { error } = await sb
    .from('khuzama_profiles')
    .upsert({ id: user.id }, { onConflict: 'id', ignoreDuplicates: true });
  if (error) throw error;
}

// ---------- الموافقات ----------

// يُستدعى قبل أي حفظ على الخادم. الإجابات لا تُحفظ بدون موافقة صريحة.
export async function recordConsent(kind) {
  const user = await requireUser();
  const { error } = await sb.from('khuzama_consents').insert({
    user_id: user.id,
    kind,
    policy_version: POLICY_VERSION,
  });
  if (error) throw error;
}

// ---------- الموافقة الفعّالة ----------

// يرجع true إذا كانت آخر موافقة على حفظ الإجابات غير مسحوبة.
// RLS يفرض الشرط نفسه في قاعدة البيانات، وهذا الفحص يعطي رسالة واضحة في الواجهة.
export async function hasActiveConsent(kind = 'store_answers') {
  const user = await requireUser();
  const { data, error } = await sb
    .from('khuzama_consents')
    .select('revoked_at')
    .eq('user_id', user.id)
    .eq('kind', kind)
    .order('granted_at', { ascending: false })
    .limit(1)
    .maybeSingle();
  if (error) throw error;
  return !!data && data.revoked_at === null;
}

// سحب الموافقة: يسجل السحب ويحذف الإجابات المحفوظة على الخادم
export async function revokeConsent(kind = 'store_answers') {
  const user = await requireUser();
  const { error: e1 } = await sb
    .from('khuzama_consents')
    .update({ revoked_at: new Date().toISOString() })
    .eq('user_id', user.id)
    .eq('kind', kind)
    .is('revoked_at', null);
  if (e1) throw e1;
  if (kind === 'store_answers') {
    const { error: e2 } = await sb.from('khuzama_answers').delete().eq('user_id', user.id);
    if (e2) throw e2;
  }
}

// ---------- الإجابات ----------

// answers: كائن { question_key: value }
export async function saveAnswers(answers) {
  const user = await requireUser();
  if (!(await hasActiveConsent('store_answers'))) {
    throw new Error('no active consent to store answers');
  }
  const rows = Object.entries(answers).map(([question_key, value]) => ({
    user_id: user.id,
    question_key,
    value,
    updated_at: new Date().toISOString(),
  }));
  if (!rows.length) return;
  const { error } = await sb
    .from('khuzama_answers')
    .upsert(rows, { onConflict: 'user_id,question_key' });
  if (error) throw error;
}

export async function loadAnswers() {
  const { data, error } = await sb.from('khuzama_answers').select('question_key, value');
  if (error) throw error;
  return Object.fromEntries(data.map((r) => [r.question_key, r.value]));
}

// ---------- الروتين ----------

export async function saveRoutine(routineData) {
  const user = await requireUser();
  const { error } = await sb.from('khuzama_routines').upsert(
    { user_id: user.id, data: routineData, updated_at: new Date().toISOString() },
    { onConflict: 'user_id' }
  );
  if (error) throw error;
}

export async function loadRoutine() {
  const { data, error } = await sb.from('khuzama_routines').select('data').maybeSingle();
  if (error) throw error;
  return data?.data ?? null;
}

// ---------- منتجاتي ----------

// items: [{ catalog_product_ref, status }]  status: owned | opened | finished | out
export async function saveMyProducts(items) {
  const user = await requireUser();
  const rows = items.map((i) => ({
    user_id: user.id,
    catalog_product_ref: i.catalog_product_ref,
    status: i.status ?? 'owned',
    updated_at: new Date().toISOString(),
  }));
  if (!rows.length) return;
  const { error } = await sb
    .from('khuzama_my_products')
    .upsert(rows, { onConflict: 'user_id,catalog_product_ref' });
  if (error) throw error;
}

export async function loadMyProducts() {
  const { data, error } = await sb
    .from('khuzama_my_products')
    .select('catalog_product_ref, status, added_at');
  if (error) throw error;
  return data;
}

// ---------- دمج بيانات الضيف عند أول تسجيل ----------
// الافتراضي حسب الوثيقة: ادمج الاثنين. عند تعارض المفتاح نفسه، بيانات الضيف الأحدث تكتب فوق.
export async function mergeGuestData(guest) {
  if (guest.answers) await saveAnswers(guest.answers);
  if (guest.routine) await saveRoutine(guest.routine);
  if (guest.products) await saveMyProducts(guest.products);
}

// ---------- تصدير وحذف ----------

export async function exportMyData() {
  const user = await requireUser();
  const [answers, routine, products] = await Promise.all([
    loadAnswers(),
    loadRoutine(),
    loadMyProducts(),
  ]);
  return {
    exported_at: new Date().toISOString(),
    account: { id: user.id, email: user.email },
    answers,
    routine,
    products,
  };
}

// يحذف الحساب وكل بياناته من الخادم (on delete cascade)، ثم يخرج المستخدم
export async function deleteMyAccount() {
  const { error } = await sb.rpc('khuzama_delete_my_account');
  if (error) throw error;
  await sb.auth.signOut();
}

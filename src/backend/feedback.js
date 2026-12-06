import { SUPABASE_URL, SUPABASE_KEY, APP_VERSION } from './config.js'

const CAT = { sug: 'idea', bug: 'problem', data: 'content', oth: 'other' }

// يرسل الملاحظة فعلًا إلى جدول khuzama_feedback (إدراج فقط، لا قراءة للمجهول).
export async function sendFeedback({ kind, body, attachDevice }) {
  const row = {
    category: CAT[kind] || 'other',
    body: String(body || '').trim().slice(0, 500),
    app_version: attachDevice ? APP_VERSION : null,
    device: attachDevice ? String(navigator.userAgent || '').slice(0, 200) : null,
  }
  const res = await fetch(SUPABASE_URL + '/rest/v1/khuzama_feedback', {
    method: 'POST',
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: 'Bearer ' + SUPABASE_KEY,
      'Content-Type': 'application/json',
      Prefer: 'return=minimal',
    },
    body: JSON.stringify(row),
  })
  if (!res.ok) throw new Error('feedback ' + res.status)
}

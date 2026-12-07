import { SUPABASE_URL, SUPABASE_KEY } from './config.js'

// البحث في كتالوج المنتجات على Supabase (سجلات منشورة، غير مراجَعة).
// يُرسل نص البحث أو الباركود فقط، بدون أي معلومة عن المستخدمة.
async function rpc(body) {
  const res = await fetch(SUPABASE_URL + '/rest/v1/rpc/khuzama_catalog_search', {
    method: 'POST',
    headers: { apikey: SUPABASE_KEY, Authorization: 'Bearer ' + SUPABASE_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  if (!res.ok) throw new Error('catalog ' + res.status)
  return res.json()
}

export const searchCatalog = (q) => rpc({ q, lim: 20 })
export const barcodeCatalog = (bc) => rpc({ bc, lim: 1 })

// وسم مكوّن من المصدر (مثل fr:alcohol-denat) إلى اسم مقروء (Alcohol Denat)
const ingName = (t) =>
  String(t || '')
    .replace(/^[a-z]{2}:/, '')
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (m) => m.toUpperCase())
    .trim()

const secOf = (r) => {
  if (r.domain === 'face' || r.domain === 'hair' || r.domain === 'body') return r.domain
  const c = String(r.category || '').toLowerCase()
  if (/hair|shampoo|cheveu/.test(c)) return 'hair'
  if (/face|facial|visage|eye|lip/.test(c)) return 'face'
  return 'body'
}

// يحوّل صف الكتالوج إلى شكل المنتج الذي تستخدمه الواجهة
export function toProduct(r) {
  const id = 'c' + String(r.id).replace(/-/g, '').slice(0, 16)
  const ings = (r.ingredients || []).map(ingName).filter(Boolean)
  return {
    p: { id, n: r.name || 'منتج بلا اسم', b: r.brand || null, s: secOf(r), kw: 'منتج', alt: r.brand ? [String(r.brand)] : [], c: ings.length ? 'part' : 'min', unv: true, url: r.source_url || null, srcName: r.source || null },
    ings,
    barcode: r.barcode || null,
  }
}

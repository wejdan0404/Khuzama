import { SUPABASE_URL, SUPABASE_KEY } from './config.js'

// البحث في كتالوج المنتجات على Supabase (سجلات منشورة، غير مراجَعة).
// يُرسل نص البحث أو الباركود فقط، بدون أي معلومة عن المستخدمة.
// v2 (مهاجرة 0007): ترتيب ثابت، استبعاد غير المنشور قبل القطع، حتى 50 نتيجة.
// إذا ما كانت مطبّقة بعد على قاعدة البيانات نرجع للدالة الحالية مرة وحدة ونتذكّر ذلك.
let V2 = true
async function rpc(body) {
  if (V2 && !body.bc) {
    try {
      const r = await fetch(SUPABASE_URL + '/rest/v1/rpc/khuzama_catalog_search_v2', {
        method: 'POST',
        headers: { apikey: SUPABASE_KEY, Authorization: 'Bearer ' + SUPABASE_KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify({ q: body.q, lim: 50 }),
      })
      if (r.ok) return r.json()
      if (r.status === 404 || r.status === 400) V2 = false
      else throw new Error('catalog ' + r.status)
    } catch (e) {
      if (V2) throw e
    }
  }
  return rpc1(body)
}
async function rpc1(body) {
  const res = await fetch(SUPABASE_URL + '/rest/v1/rpc/khuzama_catalog_search', {
    method: 'POST',
    headers: { apikey: SUPABASE_KEY, Authorization: 'Bearer ' + SUPABASE_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  if (!res.ok) throw new Error('catalog ' + res.status)
  return res.json()
}

// أغلب أسماء الكتالوج إنجليزية؛ كلمات المنتجات العربية الشائعة تُبحث أيضًا بمقابلها الإنجليزي
const AR_EN = [
  [/غسول|منظف|منظّف/, 'cleanser'], [/مرطب|مرطّب/, 'moisturizer'], [/شامبو/, 'shampoo'], [/بلسم/, 'conditioner'],
  [/واقي|واق شمس|صن ?بلوك/, 'sunscreen'], [/سيروم|مصل/, 'serum'], [/تونر/, 'toner'], [/ماسك|قناع/, 'mask'],
  [/لوشن/, 'lotion'], [/كريم/, 'cream'], [/زيت/, 'oil'], [/مقشر|مقشّر|تقشير/, 'exfoliant'], [/صابون/, 'soap'],
  [/جل استحمام|شاور جل/, 'shower gel'], [/مزيل عرق/, 'deodorant'], [/مرطب شفاه|بلسم شفاه/, 'lip balm'],
]
export const enTerm = (q) => { const hit = AR_EN.find(([re]) => re.test(String(q || ''))); return hit ? hit[1] : null }
export async function searchCatalog(q) {
  const en = enTerm(q)
  if (!en) return rpc({ q, lim: 20 })
  const [a, b] = await Promise.allSettled([rpc({ q, lim: 20 }), rpc({ q: en, lim: 20 })])
  if (a.status === 'rejected' && b.status === 'rejected') throw a.reason
  const rows = [...(a.status === 'fulfilled' ? a.value : []), ...(b.status === 'fulfilled' ? b.value : [])]
  const seen = new Set()
  return rows.filter((r) => (seen.has(r.id) ? false : (seen.add(r.id), true)))
}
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

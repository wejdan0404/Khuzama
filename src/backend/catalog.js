import { SUPABASE_URL, SUPABASE_KEY } from './config.js'

// البحث في كتالوج المنتجات على Supabase (سجلات منشورة، غير مراجَعة).
// يُرسل نص البحث أو الباركود فقط، بدون أي معلومة عن المستخدمة.
let hasSearchV2 = true

const apiHeaders = { apikey: SUPABASE_KEY, Authorization: 'Bearer ' + SUPABASE_KEY }

function requestSearch(rpcName, body, signal) {
  return fetch(`${SUPABASE_URL}/rest/v1/rpc/${rpcName}`, {
    method: 'POST',
    headers: { ...apiHeaders, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal,
  })
}

async function rpc(body, signal, section) {
  if (hasSearchV2 && !body.bc) {
    const res = await requestSearch('khuzama_catalog_search_v2', {
      q: body.q, dom: departments.includes(section) ? section : null, lim: 50,
    }, signal)
    if (res.ok) return res.json()
    if (res.status !== 404 && res.status !== 400) throw new Error(`catalog ${res.status}`)
    hasSearchV2 = false
  }
  const res = await requestSearch('khuzama_catalog_search', body, signal)
  if (!res.ok) throw new Error('catalog ' + res.status)
  return res.json()
}

export const barcodeCatalog = (bc) => rpc({ bc, lim: 1 })

const typeGroups = {
  غسول: ['cleanser', 'body_cleanser', 'hand_wash', 'foot_wash', 'micellar_water'],
  كريم: ['moisturizer', 'body_cream', 'hand_cream', 'foot_cream', 'eye_cream'],
  مرطب: ['moisturizer', 'body_cream', 'body_lotion', 'hand_cream', 'foot_cream'],
  'واقي الشمس': ['sunscreen', 'body_sunscreen'],
  شامبو: ['shampoo', 'medicated_shampoo'],
  بلسم: ['conditioner'],
  لوشن: ['body_lotion'],
  تونر: ['toner'],
  مقشر: ['exfoliant', 'body_exfoliant', 'hand_exfoliant', 'foot_exfoliant', 'lip_exfoliant', 'scalp_exfoliant'],
  سيروم: ['serum', 'hair_serum'],
  ماسك: ['mask', 'hair_mask', 'lip_mask'],
}

const queryAliases = new Map([
  ['واقي', 'واقي الشمس'], ['واقي شمس', 'واقي الشمس'], ['سكراب', 'مقشر'],
  ['كليرز', 'Klairs'], ['كلارز', 'Klairs'], ['سيرافي', 'CeraVe'], ['سيرا في', 'CeraVe'],
])

const AR_EN = [
  [/غسول|منظف|منظّف/, 'cleanser'], [/مرطب|مرطّب/, 'moisturizer'], [/شامبو/, 'shampoo'], [/بلسم/, 'conditioner'],
  [/واقي|واق شمس|صن ?بلوك/, 'sunscreen'], [/سيروم|مصل/, 'serum'], [/تونر/, 'toner'], [/ماسك|قناع/, 'mask'],
  [/لوشن/, 'lotion'], [/كريم/, 'cream'], [/زيت/, 'oil'], [/مقشر|مقشّر|تقشير/, 'exfoliant'], [/صابون/, 'soap'],
  [/جل استحمام|شاور جل/, 'shower gel'], [/مزيل عرق/, 'deodorant'], [/مرطب شفاه|بلسم شفاه/, 'lip balm'],
]
export const enTerm = (q) => { const hit = AR_EN.find(([re]) => re.test(String(q || ''))); return hit ? hit[1] : null }

const departments = ['face', 'hair', 'body']
const typeFields = 'id,name,domain,category,barcode,ingredients_tags,source_url,verification_status,type:product_types!inner(slug,name_ar),brand:brands(name),source:data_sources(name)'

async function browseCatalog({ section, slugs, limit, offset = 0, signal }) {
  const params = new URLSearchParams({
    select: typeFields,
    visibility: 'eq.published',
    // منتجات «multi» (12,507 منشورة) تخص أكثر من قسم، فتظهر في كل الأقسام
    domain: departments.includes(section) ? `in.(${section},multi)` : `in.(${departments.join(',')},multi)`,
    order: 'name.asc,id.asc',
    limit: String(limit),
    offset: String(offset),
  })
  if (slugs) params.set('type.slug', `in.(${slugs.join(',')})`)
  const response = await fetch(`${SUPABASE_URL}/rest/v1/products?${params}`, {
    headers: { ...apiHeaders, Prefer: 'count=exact' },
    signal,
  })
  if (!response.ok && response.status !== 206) throw new Error(`catalog ${response.status}`)
  // Content-Range: 0-29/299 → العدد الكلي المطابق في الكتالوج
  const total = Number((response.headers.get('content-range') || '').split('/')[1]) || null
  const rows = await response.json()
  return {
    total,
    rows: rows.map(row => ({
      ...row,
      brand: row.brand?.name,
      source: row.source?.name,
      ingredients: row.ingredients_tags,
      productType: row.type.name_ar,
    })),
  }
}

export const PAGE = 30

// يرجع { rows, total, hasMore }. total معروف لتصفّح الأنواع (غسول، شامبو…)، وغير معروف للبحث بالاسم.
export async function searchCatalog(query, { section, signal, offset = 0 } = {}) {
  const normalized = query.replace(/[َ-ْـ]/g, '').replace(/[أإآ]/g, 'ا').trim().replace(/\s+/g, ' ')
  const alias = queryAliases.get(normalized) ?? normalized
  const slugs = Object.hasOwn(typeGroups, alias) ? typeGroups[alias] : null
  const term = queryAliases.get(normalized) ?? query.trim()
  if (term && !slugs) {
    if (term.length < 2 || offset > 0) return { rows: [], total: null, hasMore: false }
    const english = enTerm(term)
    if (!english) { const rows = await rpc({ q: term, lim: 20 }, signal, section); return { rows, total: null, hasMore: false } }
    const responses = await Promise.allSettled([
      rpc({ q: term, lim: 20 }, signal, section), rpc({ q: english, lim: 20 }, signal, section),
    ])
    if (responses.every(result => result.status === 'rejected')) throw responses[0].reason
    const rows = [...new Map(responses.flatMap(result => result.status === 'fulfilled' ? result.value : []).map(row => [row.id, row])).values()]
    return { rows, total: null, hasMore: false }
  }
  const { rows, total } = await browseCatalog({ section, slugs, limit: PAGE, offset, signal })
  return { rows, total, hasMore: total != null ? offset + rows.length < total : rows.length === PAGE }
}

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
    p: { id, n: r.name || 'منتج بلا اسم', b: r.brand || null, s: secOf(r), kw: 'منتج', typeLabel: r.productType || null, alt: r.brand ? [String(r.brand)] : [], c: ings.length ? 'part' : 'min', unv: true, url: r.source_url || null, srcName: r.source || null },
    ings,
    barcode: r.barcode || null,
  }
}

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

export async function barcodeCatalog(bc) {
  return withTaxonomy(await rpc({ bc, lim: 1 }))
}

const normalizeQuery = query => query.replace(/[َ-ْـ]/g, '').replace(/[أإآ]/g, 'ا').trim().replace(/\s+/g, ' ')

const departmentTypes = {
  face: {
    'غسول وجه': 'cleanser', 'مرطب وجه': 'moisturizer', 'واقي شمس للوجه': 'sunscreen',
    'سيروم وجه': 'serum', 'تونر وجه': 'toner', 'ماسك وجه': 'mask', 'مقشر وجه': 'exfoliant',
    'كريم عين': 'eye_cream', 'مرطب شفاه': 'lip_balm', 'ماء ميسيلار': 'micellar_water',
    'مزيل مكياج': 'makeup_remover', 'إيسنس': 'essence',
  },
  hair: {
    شامبو: 'shampoo', بلسم: 'conditioner', 'ماسك شعر': 'hair_mask', 'زيت شعر': 'hair_oil',
    'سيروم شعر': 'hair_serum', 'مثبت شعر': 'hair_spray', 'جل شعر': 'hair_gel',
    'مقشر فروة الرأس': 'scalp_exfoliant', 'واقي حرارة': 'heat_protectant',
  },
  body: {
    'غسول جسم': 'body_cleanser', 'لوشن جسم': 'body_lotion', 'كريم جسم': 'body_cream',
    'كريم يدين': 'hand_cream', 'غسول يدين': 'hand_wash', 'مقشر جسم': 'body_exfoliant',
    'زيت جسم': 'body_oil', 'مزيل عرق': 'deodorant', 'كريم قدمين': 'foot_cream',
    'واقي شمس للجسم': 'body_sunscreen',
  },
}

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

const exactTypes = new Map(Object.values(departmentTypes).flatMap(Object.entries).map(([label, slug]) => [normalizeQuery(label), slug]))
const generalTypeLabels = ['غسول', 'كريم', 'واقي الشمس', 'شامبو', 'بلسم', 'لوشن', 'تونر', 'مقشر', 'سيروم', 'ماسك']

export function catalogTypeLabels(section) {
  return Object.hasOwn(departmentTypes, section) ? Object.keys(departmentTypes[section]).slice(0, 8) : generalTypeLabels
}

const queryAliases = new Map([
  ['واقي', 'واقي الشمس'], ['واقي شمس', 'واقي الشمس'], ['سكراب', 'مقشر'],
  ['منظف', 'غسول'], ['غسول الوجه', 'غسول وجه'], ['غسول للوجه', 'غسول وجه'],
  ['منظف الوجه', 'غسول وجه'], ['غسول الجسم', 'غسول جسم'], ['غسول للجسم', 'غسول جسم'],
  ['شاور جل', 'غسول جسم'], ['جل استحمام', 'غسول جسم'], ['مرطب الوجه', 'مرطب وجه'],
  ['كريم اليدين', 'كريم يدين'], ['كريم يد', 'كريم يدين'], ['مرطب يدين', 'كريم يدين'],
  ['مرطب اليدين', 'كريم يدين'], ['ماسك الشعر', 'ماسك شعر'], ['سيروم الشعر', 'سيروم شعر'],
  ['مرطب الشفاه', 'مرطب شفاه'], ['بلسم شفاه', 'مرطب شفاه'], ['مزيل العرق', 'مزيل عرق'],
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
const typeFields = 'id,name,domain,category,barcode,ingredients_tags,source_url,verification_status,type:product_types!inner(slug,name_ar,domain,area_code),brand:brands(name),source:data_sources(name)'

async function withTaxonomy(rows, signal) {
  const ids = rows.map(row => row.id).filter(id => /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(id))
  if (!ids.length) return rows
  const params = new URLSearchParams({ select: 'id,type:product_types(name_ar,domain,area_code)', id: `in.(${ids.join(',')})` })
  try {
    const timeout = AbortSignal.timeout(4000)
    const response = await fetch(`${SUPABASE_URL}/rest/v1/products?${params}`, {
      headers: apiHeaders, signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
    })
    if (!response.ok) return rows
    const matches = new Map((await response.json()).map(row => [row.id, row.type]))
    return rows.map(row => {
      const type = matches.get(row.id)
      return type ? { ...row, productType: type.name_ar, typeDomain: type.domain, areaCode: type.area_code } : row
    })
  } catch (error) {
    if (signal?.aborted) throw error
    return rows
  }
}

// اسم المكوّن كما في فلتر التطبيق (niacinamide، salicylic acid) → وسم الكتالوج (en:niacinamide، en:salicylic-acid)
export const ingTag = (k) => 'en:' + String(k).trim().toLowerCase().replace(/\s+/g, '-')

async function browseCatalog({ section, slugs, limit, offset = 0, signal, ingredients = [] }) {
  const params = new URLSearchParams({
    select: typeFields,
    visibility: 'eq.published',
    // منتجات «multi» (12,507 منشورة) تخص أكثر من قسم، فتظهر في كل الأقسام
    // قسم محدد = منتجات القسم فقط (منتجات multi تُعرض «غير محدد» فتختفي بفلتر القسم)؛ «الكل» يشمل multi
    domain: departments.includes(section) ? `eq.${section}` : `in.(${departments.join(',')},multi)`,
    order: 'name.asc,id.asc',
    limit: String(limit),
    offset: String(offset),
  })
  if (slugs) params.set('type.slug', `in.(${slugs.join(',')})`)
  // فلتر «يحتوي على» يُطبَّق في الكتالوج كله قبل التقسيم إلى صفحات
  if (ingredients.length) params.set('ingredients_tags', `cs.{${ingredients.map(k => JSON.stringify(ingTag(k))).join(',')}}`)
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
      typeDomain: row.type.domain,
      areaCode: row.type.area_code,
    })),
  }
}

export const PAGE = 30

// يرجع { rows, total, hasMore }. total معروف لتصفّح الأنواع (غسول، شامبو…)، وغير معروف للبحث بالاسم.
export async function searchCatalog(query, { section, signal, offset = 0, ingredients = [] } = {}) {
  const normalized = normalizeQuery(query)
  const alias = queryAliases.get(normalized) ?? normalized
  const exactType = exactTypes.get(alias)
  const slugs = Object.hasOwn(typeGroups, alias) ? typeGroups[alias] : exactType ? [exactType] : null
  const term = queryAliases.get(normalized) ?? query.trim()
  if (term && !slugs) {
    if (term.length < 2 || offset > 0) return { rows: [], total: null, hasMore: false }
    const english = enTerm(term)
    if (!english) {
      const rows = await withTaxonomy(await rpc({ q: term, lim: 20 }, signal, section), signal)
      return { rows, total: null, hasMore: false }
    }
    const responses = await Promise.allSettled([
      rpc({ q: term, lim: 20 }, signal, section), rpc({ q: english, lim: 20 }, signal, section),
    ])
    if (responses.every(result => result.status === 'rejected')) throw responses[0].reason
    const rows = [...new Map(responses.flatMap(result => result.status === 'fulfilled' ? result.value : []).map(row => [row.id, row])).values()]
    return { rows: await withTaxonomy(rows, signal), total: null, hasMore: false }
  }
  const { rows, total } = await browseCatalog({ section, slugs, limit: PAGE, offset, signal, ingredients })
  return { rows, total, hasMore: total != null ? offset + rows.length < total : rows.length === PAGE }
}

// وسم مكوّن من المصدر (مثل fr:alcohol-denat) إلى اسم مقروء (Alcohol Denat)
const ingName = (t) =>
  String(t || '')
    .replace(/^[a-z]{2}:/, '')
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (m) => m.toUpperCase())
    .trim()

const crossSectionUse = /\b(?:(?:face|hair)\s*(?:and|&|\+|\/|et|en|und|y)\s*body|body\s*(?:and|&|\+|\/|et|en|und|y)\s*(?:face|hair)|shampoo\s*(?:and|&|\+|\/)\s*(?:shower gel|body wash))\b|(?:الوجه|الشعر)\s*و\s*(?:لل)?الجسم|الجسم\s*و\s*(?:لل)?(?:الوجه|الشعر)/iu

const secOf = (row) => {
  if (departments.includes(row.domain)) return row.typeDomain && row.typeDomain !== row.domain ? 'unspecified' : row.domain
  const explicitUse = crossSectionUse.test([row.name, row.category].join(' '))
  return row.domain === 'multi' && explicitUse ? 'multi' : 'unspecified'
}

const areaLabels = { hands: 'اليدان', feet: 'القدمان', scalp: 'فروة الرأس', lips: 'الشفاه', eye_area: 'محيط العين' }

// يحوّل صف الكتالوج إلى شكل المنتج الذي تستخدمه الواجهة
export function toProduct(r) {
  const id = 'c' + String(r.id).replace(/-/g, '').slice(0, 16)
  const ings = (r.ingredients || []).map(ingName).filter(Boolean)
  return {
    p: { id, n: r.name || 'منتج بلا اسم', b: r.brand || null, s: secOf(r), catalogDomain: r.domain || 'unspecified', kw: 'منتج', typeLabel: r.productType || null, areaLabel: areaLabels[r.areaCode] || null, alt: r.brand ? [String(r.brand)] : [], c: ings.length ? 'part' : 'min', unv: true, url: r.source_url || null, srcName: r.source || null },
    ings,
    barcode: r.barcode || null,
  }
}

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

const normalizeQuery = query => String(query ?? '').normalize('NFKC').toLowerCase()
  .replace(/[\u0610-\u061a\u064b-\u065f\u0670ـ]/g, '')
  .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي')
  .replace(/[^\p{L}\p{N}]+/gu, ' ').trim()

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
  زيت: ['body_oil', 'hair_oil'],
}

const exactTypes = new Map(Object.values(departmentTypes).flatMap(Object.entries).map(([label, slug]) => [normalizeQuery(label), slug]))
const generalTypeLabels = ['غسول', 'كريم', 'واقي الشمس', 'شامبو', 'بلسم', 'لوشن', 'تونر', 'مقشر', 'سيروم', 'ماسك']

export function catalogTypeLabels(section) {
  return Object.hasOwn(departmentTypes, section) ? Object.keys(departmentTypes[section]).slice(0, 8) : generalTypeLabels
}

const typeAliases = new Map([
  ['واقي', 'واقي الشمس'], ['واقي شمس', 'واقي الشمس'], ['سكراب', 'مقشر'],
  ['منظف', 'غسول'], ['غسول الوجه', 'غسول وجه'], ['غسول للوجه', 'غسول وجه'],
  ['منظف الوجه', 'غسول وجه'], ['غسول الجسم', 'غسول جسم'], ['غسول للجسم', 'غسول جسم'],
  ['شاور جل', 'غسول جسم'], ['جل استحمام', 'غسول جسم'], ['مرطب الوجه', 'مرطب وجه'],
  ['كريم اليدين', 'كريم يدين'], ['كريم يد', 'كريم يدين'], ['مرطب يدين', 'كريم يدين'],
  ['مرطب اليدين', 'كريم يدين'], ['ماسك الشعر', 'ماسك شعر'], ['سيروم الشعر', 'سيروم شعر'],
  ['مرطب الشفاه', 'مرطب شفاه'], ['بلسم شفاه', 'مرطب شفاه'], ['مزيل العرق', 'مزيل عرق'],
  ['cleanser', 'غسول'], ['cleansers', 'غسول'], ['cleansing gel', 'غسول'], ['face wash', 'غسول وجه'], ['facial wash', 'غسول وجه'],
  ['face cleanser', 'غسول وجه'], ['facial cleanser', 'غسول وجه'], ['facial cleansing gel', 'غسول وجه'],
  ['body wash', 'غسول جسم'], ['shower gel', 'غسول جسم'], ['hand wash', 'غسول يدين'], ['hand soap', 'غسول يدين'],
  ['moisturizer', 'مرطب'], ['moisturiser', 'مرطب'], ['face moisturizer', 'مرطب وجه'], ['facial moisturizer', 'مرطب وجه'],
  ['cream', 'كريم'], ['body cream', 'كريم جسم'], ['hand cream', 'كريم يدين'], ['foot cream', 'كريم قدمين'],
  ['eye cream', 'كريم عين'], ['lip balm', 'مرطب شفاه'], ['lotion', 'لوشن'], ['body lotion', 'لوشن جسم'],
  ['sunscreen', 'واقي الشمس'], ['sun screen', 'واقي الشمس'], ['sunblock', 'واقي الشمس'],
  ['face sunscreen', 'واقي شمس للوجه'], ['body sunscreen', 'واقي شمس للجسم'],
  ['shampoo', 'شامبو'], ['conditioner', 'بلسم'], ['hair conditioner', 'بلسم'],
  ['serum', 'سيروم'], ['face serum', 'سيروم وجه'], ['facial serum', 'سيروم وجه'], ['hair serum', 'سيروم شعر'],
  ['toner', 'تونر'], ['face toner', 'تونر وجه'], ['mask', 'ماسك'], ['face mask', 'ماسك وجه'], ['hair mask', 'ماسك شعر'],
  ['exfoliant', 'مقشر'], ['scrub', 'مقشر'], ['face scrub', 'مقشر وجه'], ['body scrub', 'مقشر جسم'],
  ['oil', 'زيت'], ['hair oil', 'زيت شعر'], ['body oil', 'زيت جسم'], ['deodorant', 'مزيل عرق'],
  ['micellar water', 'ماء ميسيلار'], ['makeup remover', 'مزيل مكياج'], ['hair gel', 'جل شعر'],
  ['hair spray', 'مثبت شعر'], ['heat protectant', 'واقي حرارة'],
])

const brandNames = new Map([
  ['CeraVe', ['سيرافي', 'سيرافى', 'سيرا في']], ['Klairs', ['كليرز', 'كلارز']],
  ['La Roche-Posay', ['لاروش بوزيه', 'لا روش بوزيه', 'لاروش بوساي']], ['Bioderma', ['بيوديرما']],
  ['Cetaphil', ['سيتافيل']], ['Neutrogena', ['نيتروجينا', 'نيوتروجينا']],
  ['Nivea', ['نيفيا']], ['Garnier', ['غارنييه', 'جارنييه']], ['Dove', ['دوف']],
  ['Vaseline', ['فازلين']], ['Eucerin', ['يوسيرين', 'اوسيرين']], ['Vichy', ['فيشي']],
  ['The Ordinary', ['ذا اورديناري', 'ذا اوردينري', 'اورديناري']], ['COSRX', ['كوسركس', 'كوس ار اكس']],
  ['Anua', ['انوا']], ['SKIN1004', ['سكن 1004', 'سكين 1004']],
].flatMap(([brand, aliases]) => [brand, ...aliases].map(label => [normalizeQuery(label), brand])))

const slugsFor = label => Object.hasOwn(typeGroups, label) ? typeGroups[label] : exactTypes.get(label) ? [exactTypes.get(label)] : null
const searchableTypes = new Map([...new Set([...Object.keys(typeGroups), ...exactTypes.keys()])].map(label => [label, slugsFor(label)]))
for (const [alias, label] of typeAliases) searchableTypes.set(normalizeQuery(alias), slugsFor(normalizeQuery(label)))

const orderedPhrases = lookup => [...lookup.keys()].sort((a, b) => b.length - a.length)
const typePhrases = orderedPhrases(searchableTypes)
const brandPhrases = orderedPhrases(brandNames)
const hasPhrase = (text, phrase) => ` ${text} `.includes(` ${phrase} `)
const removePhrase = (text, phrase) => ` ${text} `.replace(` ${phrase} `, ' ').trim()

const searchAdjectives = {
  رغوي: ['foaming', 'foam'], رغوة: ['foaming', 'foam'], لطيف: ['gentle', 'mild'],
  مرطب: ['moisturizing', 'moisturising', 'hydrating'], جاف: ['dry'], دهنية: ['oily'],
  حساس: ['sensitive'], خفيف: ['light', 'lightweight'],
}

export function catalogQuery(query) {
  const text = String(query ?? '').trim()
  const normalized = normalizeQuery(text)
  const exact = searchableTypes.get(normalized)
  if (exact) return { slugs: exact, term: '' }
  const explicitMultipleAreas = crossSectionUse.test(text)
  const typePhrase = explicitMultipleAreas ? null : typePhrases.find(phrase => hasPhrase(normalized, phrase))
  const remaining = typePhrase ? removePhrase(normalized, typePhrase) : normalized
  const brandPhrase = brandPhrases.find(phrase => hasPhrase(remaining, phrase))
  if (brandPhrase) return {
    slugs: typePhrase ? searchableTypes.get(typePhrase) : null,
    term: brandNames.get(brandPhrase),
    brand: brandNames.get(brandPhrase),
    remaining: removePhrase(remaining, brandPhrase).split(' ').filter(Boolean),
  }
  if (typePhrase) return { slugs: searchableTypes.get(typePhrase), term: remaining }
  return { slugs: null, term: text }
}

const AR_EN = [
  [/غسول|منظف|منظّف/, 'cleanser'], [/مرطب|مرطّب/, 'moisturizer'], [/شامبو/, 'shampoo'], [/بلسم/, 'conditioner'],
  [/واقي|واق شمس|صن ?بلوك/, 'sunscreen'], [/سيروم|مصل/, 'serum'], [/تونر/, 'toner'], [/ماسك|قناع/, 'mask'],
  [/لوشن/, 'lotion'], [/كريم/, 'cream'], [/زيت/, 'oil'], [/مقشر|مقشّر|تقشير/, 'exfoliant'], [/صابون/, 'soap'],
  [/جل استحمام|شاور جل/, 'shower gel'], [/مزيل عرق/, 'deodorant'], [/مرطب شفاه|بلسم شفاه/, 'lip balm'],
]
export const enTerm = (q) => { const hit = AR_EN.find(([re]) => re.test(String(q || ''))); return hit ? hit[1] : null }

const departments = ['face', 'hair', 'body']
const catalogFields = 'id,name,domain,category,barcode,ingredients_tags,source_url,verification_status,brand:brands(name),source:data_sources(name)'

function toCatalogRow(row) {
  return {
    ...row,
    brand: row.brand?.name,
    source: row.source?.name,
    ingredients: row.ingredients_tags,
    productType: row.type?.name_ar,
    typeSlug: row.type?.slug,
    typeDomain: row.type?.domain,
    areaCode: row.type?.area_code,
  }
}

async function withTaxonomy(rows, signal) {
  const ids = rows.map(row => row.id).filter(id => /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(id))
  if (!ids.length) return rows
  const params = new URLSearchParams({ select: 'id,type:product_types(slug,name_ar,domain,area_code)', id: `in.(${ids.join(',')})` })
  try {
    const timeout = AbortSignal.timeout(4000)
    const response = await fetch(`${SUPABASE_URL}/rest/v1/products?${params}`, {
      headers: apiHeaders, signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
    })
    if (!response.ok) return rows
    const matches = new Map((await response.json()).map(row => [row.id, row.type]))
    return rows.map(row => {
      const type = matches.get(row.id)
      return type ? { ...row, productType: type.name_ar, typeSlug: type.slug, typeDomain: type.domain, areaCode: type.area_code } : row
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
    select: `${catalogFields},type:product_types!inner(slug,name_ar,domain,area_code)`,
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
  const reportedTotal = (response.headers.get('content-range') || '').split('/')[1]
  const total = /^\d+$/.test(reportedTotal) ? Number(reportedTotal) : null
  const rows = await response.json()
  return {
    total,
    rows: rows.map(toCatalogRow),
  }
}

export const PAGE = 30

async function searchArabicNames(term, section, signal) {
  const phrase = term.replace(/[^\p{L}\p{M}\p{N}\s]+/gu, ' ').trim()
  const params = new URLSearchParams({
    select: `${catalogFields},type:product_types(slug,name_ar,domain,area_code)`,
    visibility: 'eq.published', name_ar: `ilike.*${phrase}*`, limit: '20', order: 'name.asc,id.asc',
  })
  if (departments.includes(section)) params.set('domain', `eq.${section}`)
  const response = await fetch(`${SUPABASE_URL}/rest/v1/products?${params}`, { headers: apiHeaders, signal })
  if (!response.ok) throw new Error(`catalog ${response.status}`)
  return (await response.json()).map(toCatalogRow)
}

function matchesCatalogType(row, slugs) {
  if (row.typeSlug) return slugs.includes(row.typeSlug)
  const sourceText = normalizeQuery(`${row.name || ''} ${row.category || ''}`)
  return typePhrases.some(phrase => {
    const types = searchableTypes.get(phrase)
    return types?.every(type => slugs.includes(type)) && hasPhrase(sourceText, phrase)
  })
}

function matchesBrand(row, brand, remaining) {
  const name = normalizeQuery(row.name)
  const registered = normalizeQuery(row.brand)
  const label = `${registered} ${name}`
  return hasPhrase(registered || name, normalizeQuery(brand)) && remaining.every(word => {
    const translations = searchAdjectives[word.replace(/^ال/, '')] || []
    return [word, ...translations].some(option => hasPhrase(label, option))
  })
}

function barcodeFromQuery(query) {
  const digits = String(query ?? '').replace(/[٠-٩۰-۹]/g, digit => {
    const zero = digit >= '۰' ? '۰' : '٠'
    return String(digit.charCodeAt(0) - zero.charCodeAt(0))
  }).replace(/[\s-]/g, '')
  return /^(?:\d{8}|\d{12,14})$/.test(digits) ? digits : null
}

// يرجع { rows, total, hasMore }. total معروف لتصفّح الأنواع (غسول، شامبو…)، وغير معروف للبحث بالاسم.
export async function searchCatalog(query, { section, signal, offset = 0, ingredients = [] } = {}) {
  const barcode = barcodeFromQuery(query)
  if (barcode && !offset) return { rows: await withTaxonomy(await rpc({ bc: barcode, lim: 1 }, signal), signal), total: null, hasMore: false }

  const { slugs, term, brand, remaining } = catalogQuery(query)
  if (term) {
    if (normalizeQuery(term).length < 2 || offset > 0) return { rows: [], total: null, hasMore: false }
    const lookups = [rpc({ q: term, lim: 20 }, signal, section)]
    const original = String(query).trim()
    const normalizedOriginal = normalizeQuery(original)
    const translatedBrandQuery = brand && /\p{Script=Arabic}/u.test(original)
    if (slugs && !translatedBrandQuery && normalizeQuery(term) !== normalizedOriginal) {
      lookups.push(rpc({ q: original, lim: 20 }, signal, section))
    }
    if (/\p{Script=Arabic}/u.test(term)) {
      lookups.push(searchArabicNames(term, section, signal))
      const english = !slugs && enTerm(term)
      if (english) lookups.push(rpc({ q: english, lim: 20 }, signal, section))
    }
    const responses = await Promise.allSettled(lookups)
    if (responses.every(result => result.status === 'rejected')) throw responses[0].reason
    const matches = new Map()
    for (const result of responses) if (result.status === 'fulfilled') {
      for (const row of result.value) matches.set(row.id, { ...matches.get(row.id), ...row, brand: row.brand || matches.get(row.id)?.brand })
    }
    const candidates = [...matches.values()].filter(row => !brand || matchesBrand(row, brand, remaining))
    const rows = (await withTaxonomy(candidates, signal)).filter(row => !slugs ||
      matchesCatalogType(row, slugs) || hasPhrase(normalizeQuery(row.name), normalizedOriginal))
    return { rows, total: null, hasMore: false }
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

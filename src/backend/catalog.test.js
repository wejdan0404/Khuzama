import assert from 'node:assert/strict'
import test from 'node:test'
import { catalogQuery, catalogTypeLabels, enTerm, searchCatalog, toProduct } from './catalog.js'

test('common Arabic product words also search the English catalog name', () => {
  assert.equal(enTerm('غسول للوجه'), 'cleanser')
  assert.equal(enTerm('مرطّب'), 'moisturizer')
  assert.equal(enTerm('شامبو'), 'shampoo')
  assert.equal(enTerm('CeraVe'), null)
})

test('opening the catalog requests published products from all three sections in one page', async (t) => {
  const fetch = t.mock.method(globalThis, 'fetch', async (input) => {
    const url = new URL(input)
    assert.equal(url.searchParams.get('domain'), 'in.(face,hair,body,multi)')
    assert.equal(url.searchParams.get('visibility'), 'eq.published')
    assert.equal(url.searchParams.has('type.slug'), false)
    assert.equal(url.searchParams.get('offset'), '0')
    return Response.json(['face', 'hair', 'body'].map(d => ({ id: d, name: d, domain: d, type: { name_ar: 'منتج' } })))
  })
  const { rows } = await searchCatalog('')
  assert.deepEqual(rows.map(product => product.domain), ['face', 'hair', 'body'])
  assert.equal(fetch.mock.callCount(), 1)
})

test('an Arabic type matches catalog taxonomy even when the English name has no search term', async (t) => {
  const controller = new AbortController()
  t.mock.method(globalThis, 'fetch', async (input, options) => {
    const url = new URL(input)
    assert.equal(url.pathname, '/rest/v1/products')
    assert.equal(url.searchParams.get('domain'), 'eq.face')
    assert.match(url.searchParams.get('type.slug'), /moisturizer/)
    assert.equal(options.signal, controller.signal)
    return Response.json([{ id: 'face-product', name: 'Daily Care', domain: 'face', type: { name_ar: 'مرطب' } }])
  })
  const { rows } = await searchCatalog('مرطّب', { section: 'face', signal: controller.signal })
  assert.equal(rows[0].name, 'Daily Care')
  assert.equal(rows[0].productType, 'مرطب')
})

test('غسول reports the full catalog count and pages beyond the first results', async (t) => {
  const seen = []
  t.mock.method(globalThis, 'fetch', async (input) => {
    const url = new URL(input)
    const off = Number(url.searchParams.get('offset'))
    seen.push(off)
    assert.match(url.searchParams.get('type.slug'), /cleanser/)
    const rows = Array.from({ length: off === 0 ? 30 : 5 }, (_, i) => ({ id: 'p' + (off + i), name: 'test ' + (off + i), domain: 'face', type: { name_ar: 'غسول' } }))
    return Response.json(rows, { status: 206, headers: { 'content-range': `${off}-${off + rows.length - 1}/35` } })
  })
  const first = await searchCatalog('غسول')
  assert.equal(first.total, 35)
  assert.equal(first.hasMore, true)
  const next = await searchCatalog('غسول', { offset: 30 })
  assert.equal(next.rows[0].name, 'test 30')
  assert.equal(next.hasMore, false)
  assert.deepEqual(seen, [0, 30])
})

test('a body section chip and its Arabic spelling alternatives query the same precise type', async (t) => {
  t.mock.method(globalThis, 'fetch', async input => {
    const params = new URL(input).searchParams
    assert.equal(params.get('type.slug'), 'in.(hand_cream)')
    assert.equal(params.get('domain'), 'eq.body')
    return Response.json([{ id: 'hand', name: 'Hand Repair', domain: 'body', type: { name_ar: 'كريم يدين', area_code: 'hands' } }])
  })
  assert.ok(catalogTypeLabels('body').includes('كريم يدين'))
  assert.ok(!catalogTypeLabels('face').includes('كريم يدين'))
  for (const term of ['كريم يدين', 'كريم اليدين']) {
    const { rows } = await searchCatalog(term, { section: 'body' })
    const { p } = toProduct(rows[0])
    assert.equal(p.n, 'Hand Repair')
    assert.equal(p.typeLabel, 'كريم يدين')
    assert.equal(p.areaLabel, 'اليدان')
  }
})

test('an unspecified section and explicit cross-section use never default to the body section', () => {
  const product = { id: 'sample', domain: 'multi', category: 'en:cosmetic-products' }
  assert.equal(toProduct({ ...product, name: 'Daily Care' }).p.s, 'unspecified')
  assert.equal(toProduct({ ...product, name: 'Face & Body Cream' }).p.s, 'multi')
  assert.equal(toProduct({ ...product, name: 'Hand Cream', domain: 'body' }).p.s, 'body')
  assert.equal(toProduct({ ...product, name: 'Hand Cream', domain: 'face', typeDomain: 'body' }).p.s, 'unspecified')
})

test('the "contains" ingredient filter is sent to the catalog so it covers every page', async (t) => {
  t.mock.method(globalThis, 'fetch', async (input) => {
    const url = new URL(input)
    assert.equal(url.searchParams.get('ingredients_tags'), 'cs.{"en:niacinamide","en:salicylic-acid"}')
    return Response.json([], { status: 200, headers: { 'content-range': '*/0' } })
  })
  const res = await searchCatalog('', { ingredients: ['niacinamide', 'salicylic acid'] })
  assert.equal(res.rows.length, 0)
})

test('English and Arabic names for a category use the same catalog filter', async (t) => {
  const requests = []
  t.mock.method(globalThis, 'fetch', async input => {
    const url = new URL(input)
    requests.push(url.searchParams.get('type.slug'))
    return Response.json([], { headers: { 'content-range': '*/0' } })
  })
  for (const term of ['كريم اليدين', 'HAND CREAM', 'غَسُول الوَجه', 'Face-Wash', 'شامبو', 'shampoo']) {
    assert.equal((await searchCatalog(term)).total, 0)
  }
  assert.deepEqual(requests, [
    'in.(hand_cream)', 'in.(hand_cream)', 'in.(cleanser)', 'in.(cleanser)',
    'in.(shampoo,medicated_shampoo)', 'in.(shampoo,medicated_shampoo)',
  ])
})

test('a bilingual brand and category query does not return unrelated products from the brand', async (t) => {
  const queries = []
  t.mock.method(globalThis, 'fetch', async (input, options) => {
    assert.match(new URL(input).pathname, /\/rpc\/khuzama_catalog_search/)
    const request = JSON.parse(options.body)
    queries.push(request.q)
    return Response.json(request.q === 'CeraVe' ? [
      { id: 'cleanser', name: 'Foaming Face Cleanser', brand: 'CeraVe', category: 'face wash' },
      { id: 'sunscreen', name: 'Mineral Sunscreen', brand: 'CeraVe', category: 'sunscreen' },
      { id: 'incorrect', name: 'CeraVe Cleanser', brand: 'Different Brand', category: 'face wash' },
    ] : [])
  })
  for (const term of ['غسول CeraVe', 'CeraVe cleanser', 'غسول سيرافي الرغوي']) {
    const { rows } = await searchCatalog(term)
    assert.deepEqual(rows.map(row => row.id), ['cleanser'])
  }
  assert.deepEqual(queries, ['CeraVe', 'CeraVe', 'CeraVe cleanser', 'CeraVe'])
  assert.equal(catalogQuery('Face & Body Cream').term, 'Face & Body Cream')
  assert.equal(catalogQuery('Face & Body Cream').slugs, null)
})

test('Arabic product names can match the separate Arabic title field', async (t) => {
  t.mock.method(globalThis, 'fetch', async input => {
    const url = new URL(input)
    if (url.pathname.includes('/rpc/')) return Response.json([])
    assert.equal(url.searchParams.get('name_ar'), 'ilike.*عناية يومية*')
    assert.equal(url.searchParams.get('visibility'), 'eq.published')
    return Response.json([{ id: 'arabic-name', name: 'Daily Care', domain: 'body' }])
  })
  assert.equal((await searchCatalog('عناية يومية')).rows[0].name, 'Daily Care')
})

test('an Arabic-digit barcode pasted into the search uses the exact barcode lookup', async (t) => {
  t.mock.method(globalThis, 'fetch', async (input, options) => {
    assert.equal(new URL(input).pathname, '/rest/v1/rpc/khuzama_catalog_search')
    assert.deepEqual(JSON.parse(options.body), { bc: '3560070881673', lim: 1 })
    return Response.json([{ id: 'barcode', name: 'Face & Body Cream' }])
  })
  assert.equal((await searchCatalog('٣٥٦٠٠٧-٠٨٨١٦٧٣')).rows[0].id, 'barcode')
})

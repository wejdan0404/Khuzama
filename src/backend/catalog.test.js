import assert from 'node:assert/strict'
import test from 'node:test'
import { enTerm, searchCatalog } from './catalog.js'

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
    assert.equal(url.searchParams.get('domain'), 'in.(face,multi)')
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

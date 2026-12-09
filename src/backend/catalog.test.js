import assert from 'node:assert/strict'
import test from 'node:test'
import { enTerm, searchCatalog } from './catalog.js'

test('common Arabic product words also search the English catalog name', () => {
  assert.equal(enTerm('غسول للوجه'), 'cleanser')
  assert.equal(enTerm('مرطّب'), 'moisturizer')
  assert.equal(enTerm('شامبو'), 'shampoo')
  assert.equal(enTerm('CeraVe'), null)
})

test('opening the catalog requests published products from all three sections', async (t) => {
  const fetch = t.mock.method(globalThis, 'fetch', async (input) => {
    const url = new URL(input)
    const section = url.searchParams.get('domain').slice(3)
    assert.equal(url.searchParams.get('visibility'), 'eq.published')
    assert.equal(url.searchParams.has('type.slug'), false)
    return Response.json([{ id: section, name: section, domain: section, type: { name_ar: 'منتج' } }])
  })
  const products = await searchCatalog('')
  assert.deepEqual(products.map(product => product.domain), ['face', 'hair', 'body'])
  assert.equal(fetch.mock.callCount(), 3)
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
  const products = await searchCatalog('مرطّب', { section: 'face', signal: controller.signal })
  assert.equal(products[0].name, 'Daily Care')
  assert.equal(products[0].productType, 'مرطب')
})

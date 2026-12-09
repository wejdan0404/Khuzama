import assert from 'node:assert/strict'
import test from 'node:test'
import { enTerm } from './catalog.js'

test('common Arabic product words also search the English catalog name', () => {
  assert.equal(enTerm('غسول للوجه'), 'cleanser')
  assert.equal(enTerm('مرطّب'), 'moisturizer')
  assert.equal(enTerm('شامبو'), 'shampoo')
  assert.equal(enTerm('CeraVe'), null)
})

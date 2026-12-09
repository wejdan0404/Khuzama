import assert from 'node:assert/strict'
import test from 'node:test'
import { getSkinCareChoices, getIngredientOptions } from './skinCareChoices.js'

const base = { symptom: 'no', treatment: 'no', preference: 'simple', hasRoutine: true }

test('recommends checking an existing routine and offers a no-change option', () => {
  const result = getSkinCareChoices(base)
  assert.equal(result.suggested, 'review')
  assert.deepEqual(result.options.map(item => item.id), ['review', 'basics', 'track'])
})

test('recommends the basics without an existing face routine', () => {
  const result = getSkinCareChoices({ ...base, hasRoutine: false })
  assert.equal(result.suggested, 'basics')
  assert.deepEqual(result.options.map(item => item.id), ['basics', 'track'])
})

test('respects an explicit preference for no change', () => {
  assert.equal(getSkinCareChoices({ ...base, preference: 'observe' }).suggested, 'track')
})

test('prioritizes a specialist handoff, even when treatment is already in use', () => {
  const result = getSkinCareChoices({ ...base, symptom: 'yes', treatment: 'yes' })
  assert.deepEqual(result, { handoff: 'specialist', options: [], suggested: null })
})

test('defers changes to prescriber when existing treatment is reported', () => {
  assert.deepEqual(getSkinCareChoices({ ...base, treatment: 'yes' }), { handoff: 'prescriber', options: [], suggested: null })
})

test('offers observation only when symptoms or treatment are unknown', () => {
  for (const change of [{ symptom: 'unsure' }, { treatment: 'unsure' }, { treatment: '' }]) {
    const result = getSkinCareChoices({ ...base, ...change })
    assert.equal(result.handoff, 'uncertain')
    assert.equal(result.suggested, null)
    assert.deepEqual(result.options.map(item => item.id), ['track'])
  }
})

test('offers studied ingredients for a goal covered by the consensus, never as the automatic pick', () => {
  const result = getSkinCareChoices({ ...base, goal: 'spots' })
  assert.deepEqual(result.options.map(item => item.id), ['review', 'basics', 'targeted', 'track'])
  assert.equal(result.suggested, 'review')
  assert.ok(!getSkinCareChoices({ ...base, goal: 'tex' }).options.some(item => item.id === 'targeted'))
})

test('puts an ingredient that serves more of her goals first, and holds retinoids in pregnancy', () => {
  const open = getIngredientOptions({ goal: 'spots', alsoGoals: ['red'], pregnant: 'no' })
  assert.equal(open.shown[0].id, 'niacinamide')
  assert.equal(open.multi.id, 'niacinamide')
  const preg = getIngredientOptions({ goal: 'spots', pregnant: 'unsure' })
  assert.ok(!preg.shown.some(x => x.id === 'retinoid'))
  assert.deepEqual(preg.held.map(x => x.id), ['retinoid'])
})

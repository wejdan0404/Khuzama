import assert from 'node:assert/strict'
import test from 'node:test'
import { describeLayer, level } from './skinReportData.js'

// ناتج فحص ثابت (المؤشرات: المسام، البقع، الاحمرار، الملمس، الخطوط، اللمعان × المناطق: الجبهة، العين، الخدّان، الأنف، الذقن)
const scan = [[4, 1, 6, 8, 3], [3, 2, 5, 1, 2], [1, 2, 6, 4, 2], [5, 1, 4, 3, 5], [4, 7, 1, 0, 1], [6, 1, 3, 8, 4]]
const SHINE = { name: 'اللمعان', obs: 'ظهر اللمعان' }

test('switching to shine and back keeps the scan values unchanged', () => {
  const snapshot = JSON.stringify(scan)
  const first = describeLayer(scan, 5, SHINE)
  describeLayer(scan, 0, { name: 'المسام', obs: 'ظهرت المسام' })
  describeLayer(scan, 2, { name: 'الاحمرار', obs: 'ظهر الاحمرار' })
  const again = describeLayer(scan, 5, SHINE)
  assert.equal(JSON.stringify(scan), snapshot)
  assert.deepEqual(again, first)
})

test('shine highlights the zone with the most marks and says so from the data', () => {
  const d = describeLayer(scan, 5, SHINE)
  assert.equal(d.top.zi, 3)
  assert.match(d.observed, /^ظهر اللمعان أوضح في الأنف في هالصورة/)
})

test('a zone with nothing found reads "not detected", not a level', () => {
  assert.equal(level(0, 7).t, 'لم نرصده')
  const d = describeLayer(scan, 4, { name: 'الخطوط الدقيقة', obs: 'ظهرت الخطوط الدقيقة' })
  assert.match(d.observed, /ولم نرصده في الأنف/)
})

test('a layer with no marks at all says it was not detected', () => {
  const empty = [[0, 0, 0, 0, 0]]
  assert.equal(describeLayer(empty, 0, SHINE).observed, 'لم نرصد اللمعان في هالصورة.')
})

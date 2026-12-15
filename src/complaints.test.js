import test from 'node:test'
import assert from 'node:assert/strict'
import { sortComplaints, validate } from './complaints.js'

test('sorts by priority, then oldest first', () => {
  const list = [
    { id: 1, priority: 'Low', createdAt: 1 },
    { id: 2, priority: 'High', createdAt: 3 },
    { id: 3, priority: 'High', createdAt: 2 },
    { id: 4, priority: 'Medium', createdAt: 4 },
  ]
  assert.deepEqual(sortComplaints(list).map((c) => c.id), [3, 2, 4, 1])
})

test('reports wrong fields and accepts a valid form', () => {
  assert.equal(Object.keys(validate({ room: '', category: '', description: '   ' })).length, 3)
  assert.deepEqual(validate({ room: 'b-204', category: 'Plumbing', description: 'Tap is leaking' }), {})
})

const { test, beforeEach } = require('node:test');
const assert = require('node:assert');
const store = require('../lib/store');

beforeEach(() => store.reset());

test('getAll returns the seeded recipes', () => {
  const all = store.getAll();
  assert.ok(all.length >= 3);
});

test('getById returns a recipe by numeric id', () => {
  const r = store.getById(1);
  assert.ok(r);
  assert.strictEqual(r.id, 1);
});

test('getById returns null for unknown id', () => {
  assert.strictEqual(store.getById(9999), null);
});

test('add assigns an incrementing id', () => {
  const before = store.getAll().length;
  const entry = store.add({ title: 'Test', tags: [], ingredients: [], steps: [] });
  assert.strictEqual(entry.id, before + 1);
});

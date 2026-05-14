const { test, beforeEach } = require('node:test');
const assert = require('node:assert');
const store = require('../lib/store');
const search = require('../lib/search');

beforeEach(() => store.reset());

test('byTag finds recipes with a matching tag', () => {
  const results = search.byTag('quick');
  assert.ok(results.length >= 2);
});

test('byKeyword matches on ingredients', () => {
  const results = search.byKeyword('garlic');
  assert.ok(results.some(r => r.title === 'Weeknight Pasta'));
});

test('quickOnly filters by minutes', () => {
  const results = search.quickOnly(10);
  assert.ok(results.every(r => r.minutes <= 10));
});

test('rankByRelevance returns tag matches first', () => {
  const results = search.rankByRelevance('vegan');
  assert.ok(results.length > 0);
  assert.ok(results[0].tags.includes('vegan'));
});

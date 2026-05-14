const store = require('./store');

function allTags() {
  const set = new Set();
  for (const r of store.getAll()) {
    for (const t of r.tags) set.add(t);
  }
  return [...set].sort();
}

function tagCounts() {
  const counts = {};
  for (const r of store.getAll()) {
    for (const t of r.tags) {
      counts[t] = (counts[t] || 0) + 1;
    }
  }
  return counts;
}

// TODO: support tag aliases (e.g. "vegan" implies "vegetarian").
function related(tag) {
  const needle = String(tag).toLowerCase();
  const co = {};
  for (const r of store.getAll()) {
    if (!r.tags.map(t => t.toLowerCase()).includes(needle)) continue;
    for (const t of r.tags) {
      if (t.toLowerCase() === needle) continue;
      co[t] = (co[t] || 0) + 1;
    }
  }
  return Object.entries(co)
    .sort((a, b) => b[1] - a[1])
    .map(([t]) => t);
}

module.exports = { allTags, tagCounts, related };

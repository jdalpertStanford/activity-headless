const fs = require('fs');
const path = require('path');

const DATA_PATH = path.join(__dirname, '..', 'data', 'recipes.json');

let recipes = null;

function load() {
  if (recipes === null) {
    const raw = fs.readFileSync(DATA_PATH, 'utf8');
    recipes = JSON.parse(raw);
  }
  return recipes;
}

function getAll() {
  return load().slice();
}

function getById(id) {
  return load().find(r => r.id === Number(id)) || null;
}

// TODO: persist writes back to disk — currently in-memory only.
function add(recipe) {
  const all = load();
  const nextId = all.reduce((m, r) => Math.max(m, r.id), 0) + 1;
  const entry = { id: nextId, ...recipe };
  all.push(entry);
  return entry;
}

function remove(id) {
  const all = load();
  const idx = all.findIndex(r => r.id === Number(id));
  if (idx === -1) return false;
  all.splice(idx, 1);
  return true;
}

function reset() {
  recipes = null;
}

module.exports = { getAll, getById, add, remove, reset };

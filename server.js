const express = require('express');
const path = require('path');
const store = require('./lib/store');
const search = require('./lib/search');
const tags = require('./lib/tags');
const format = require('./lib/format');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/recipes', (req, res) => {
  const { tag, q, quick } = req.query;
  if (tag) return res.json(search.byTag(tag).map(format.summarize));
  if (q) return res.json(search.rankByRelevance(q).map(format.summarize));
  if (quick) return res.json(search.quickOnly(quick).map(format.summarize));
  res.json(store.getAll().map(format.summarize));
});

app.get('/api/recipes/:id', (req, res) => {
  const recipe = store.getById(req.params.id);
  if (!recipe) return res.status(404).json({ error: 'not found' });
  res.json(recipe);
});

app.get('/api/recipes/:id/markdown', (req, res) => {
  const recipe = store.getById(req.params.id);
  if (!recipe) return res.status(404).json({ error: 'not found' });
  res.type('text/markdown').send(format.toMarkdown(recipe));
});

app.post('/api/recipes', (req, res) => {
  const { title, tags: t, servings, minutes, ingredients, steps } = req.body || {};
  if (!title || !Array.isArray(ingredients) || !Array.isArray(steps)) {
    return res.status(400).json({ error: 'invalid recipe' });
  }
  const entry = store.add({
    title,
    tags: Array.isArray(t) ? t : [],
    servings: Number(servings) || 1,
    minutes: Number(minutes) || 0,
    ingredients,
    steps,
  });
  res.status(201).json(entry);
});

app.delete('/api/recipes/:id', (req, res) => {
  const ok = store.remove(req.params.id);
  if (!ok) return res.status(404).json({ error: 'not found' });
  res.status(204).end();
});

app.get('/api/tags', (req, res) => {
  res.json({ tags: tags.allTags(), counts: tags.tagCounts() });
});

app.get('/api/tags/:tag/related', (req, res) => {
  res.json({ related: tags.related(req.params.tag) });
});

const PORT = process.env.PORT || 3000;
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Recipe box running at http://localhost:${PORT}`);
  });
}

module.exports = app;

const store = require('./store');

function byTag(tag) {
  const needle = String(tag).toLowerCase();
  return store.getAll().filter(r => r.tags.some(t => t.toLowerCase() === needle));
}

function byKeyword(keyword) {
  const needle = String(keyword).toLowerCase();
  return store.getAll().filter(r => {
    if (r.title.toLowerCase().includes(needle)) return true;
    if (r.ingredients.some(i => i.toLowerCase().includes(needle))) return true;
    return false;
  });
}

// TODO: add fuzzy matching — exact substring is too strict for real users.
function quickOnly(maxMinutes) {
  const limit = Number(maxMinutes);
  return store.getAll().filter(r => r.minutes <= limit);
}

// This function is intentionally long so "find every function over N lines"
// returns something. Do not refactor as part of this activity.
function rankByRelevance(query, options) {
  const needle = String(query || '').toLowerCase().trim();
  if (!needle) return store.getAll();

  const opts = options || {};
  const tagWeight = opts.tagWeight != null ? opts.tagWeight : 3;
  const titleWeight = opts.titleWeight != null ? opts.titleWeight : 2;
  const ingredientWeight = opts.ingredientWeight != null ? opts.ingredientWeight : 1;
  const quickBonus = opts.quickBonus != null ? opts.quickBonus : 0.5;
  const quickThreshold = opts.quickThreshold != null ? opts.quickThreshold : 20;

  const scored = store.getAll().map(recipe => {
    let score = 0;

    for (const tag of recipe.tags) {
      if (tag.toLowerCase() === needle) {
        score += tagWeight;
      } else if (tag.toLowerCase().includes(needle)) {
        score += tagWeight / 2;
      }
    }

    const title = recipe.title.toLowerCase();
    if (title === needle) {
      score += titleWeight * 2;
    } else if (title.includes(needle)) {
      score += titleWeight;
    }

    for (const ingredient of recipe.ingredients) {
      if (ingredient.toLowerCase().includes(needle)) {
        score += ingredientWeight;
      }
    }

    if (recipe.minutes <= quickThreshold) {
      score += quickBonus;
    }

    return { recipe, score };
  });

  return scored
    .filter(s => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .map(s => s.recipe);
}

module.exports = { byTag, byKeyword, quickOnly, rankByRelevance };

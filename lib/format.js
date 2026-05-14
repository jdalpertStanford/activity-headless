function summarize(recipe) {
  return {
    id: recipe.id,
    title: recipe.title,
    tags: recipe.tags,
    minutes: recipe.minutes,
    servings: recipe.servings,
  };
}

function toMarkdown(recipe) {
  const lines = [];
  lines.push(`# ${recipe.title}`);
  lines.push('');
  lines.push(`**Time:** ${recipe.minutes} min · **Servings:** ${recipe.servings}`);
  lines.push(`**Tags:** ${recipe.tags.join(', ')}`);
  lines.push('');
  lines.push('## Ingredients');
  for (const i of recipe.ingredients) lines.push(`- ${i}`);
  lines.push('');
  lines.push('## Steps');
  recipe.steps.forEach((s, i) => lines.push(`${i + 1}. ${s}`));
  return lines.join('\n');
}

// TODO: scale ingredient quantities, not just the servings label.
function scale(recipe, newServings) {
  const factor = newServings / recipe.servings;
  return {
    ...recipe,
    servings: newServings,
    _scaleFactor: factor,
  };
}

module.exports = { summarize, toMarkdown, scale };

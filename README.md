# Activity 6 Lab — Headless in 10

A small recipe-box webapp. **Nothing is broken.** This repo is your *target* — a realistic small codebase you can practice headless Claude Code commands against.

## Your job

You have 10 minutes. Write one `claude -p --output-format json` command, pipe it through `jq`, and do something with the output (count, filter, transform).

See the activity handout for the full drill. Suggested targets in this repo:

- Find every `TODO` comment and return `{file, line, content}` per hit.
- List every function longer than 20 lines.
- Extract the top-level exports from each file in `lib/`.
- Find every route in `server.js` and return `{method, path, handler}`.

Pick one. Start your stopwatch.

## Run it (optional — the repo runs, you don't *have* to boot it)

```
npm install
npm start       # http://localhost:3000
npm test
```

## What's in here

- `server.js` — Express server with CRUD routes for recipes.
- `lib/` — storage, formatting, search, tag logic. Several files, varied function sizes, scattered TODOs.
- `data/recipes.json` — seed data.
- `public/index.html` — minimal UI.
- `tests/` — a handful of node:test cases.

## Where to save your pipeline

When your one-liner works, paste it into `pipeline.sh` at the repo root (create it — gitignored so you don't commit half-finished work). That file is your takeaway from this activity.

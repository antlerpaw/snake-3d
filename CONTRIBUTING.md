# Contributing to Snake 3D 🐍

Snake 3D is an [Antler & Paw Labs](https://github.com/antlerpaw) game.
It has 500+ modes, and we intend to keep growing — but every mode
has to actually work and be explained. Quality is the joke now.

## Ground rules

- **Everything on GitHub is in English** — code, mode names and IDs,
  commit messages, README, issues and PRs.
- **Every update updates the README.** New mode or feature = a News
  entry at the top of `## News` in `README.md`, in the same commit.
- **Every mode is explained.** A mode without a clear `desc` does not
  ship. The full catalog in the README is generated, never hand-edited.
- No build step, no dependencies. The game is `index.html` plus plain
  ES modules; keep it that way.

## Adding a mode

Parametric modes are data, not code. Add an entry to the newest
`modes-batch-*.js` file (or start a new batch file and wire it into
`index.html`'s `EXTRA` and `tools/gen-catalog.mjs`):

```js
"bd-my-mode": {
  "label": "🦌 My Mode",
  "desc": "One or two sentences explaining exactly how it plays.",
  "tick": 120,        // ms per step, 30–400 (lower = faster)
  "obstacles": 10,    // 0–100
  "wrap": true,       // walls wrap instead of killing
  "fog": false,       // limited visibility (or a radius number)
  "mirror": false,    // reversed controls
  "ghost": false,     // pass through your own tail
  "appleValue": 2,    // points per apple, 1–10
  "growth": 1,        // extra segments per apple, 0–5
  "shrink": false,    // arena shrinks over time
  "deer": true,       // deer opponent (boolean or a count)
  "golden": true,     // golden bones
  "shield": false,    // start with a shield
  "intern": false     // the intern randomly turns the snake
}
```

Mode IDs are English kebab-case slugs and must be unique across all
collections. Renaming an ID? Add the old one to `modes-aliases.js` so
old `?mode=` links keep working.

Hand-written mechanic modes (like debil's rounds) live in
`snake-modes.js` with their logic exported and unit-testable.

## Before you push

```sh
node tools/gen-catalog.mjs   # regenerate the README mode catalog
npm test                     # catalog tests: unique IDs, aliases,
                             # valid params, README in sync
```

Both must pass. CI runs the same checks on every push and PR, plus a
syntax check of every script and a catalog-drift check.

## Commits

- Small, focused commits with an English subject line, e.g.
  `Snake 3D: +10 modes (517 total) + README news`.
- Sign your commits if you can — Verified looks good on the orgia.
- Update the README News in the same commit as the change it announces.

## Reporting bugs / suggesting modes

Open an issue with the mode ID (`?mode=...`), what you expected and
what happened. Mode ideas are welcome — the weirder, the better, as
long as they can be explained in one `desc`.

Chaos is a mechanic. 🦌🐾

## Handcrafted packs (100,000 target)

Generated/virtual modes do not count. Counted modes must be explicit entries in data files. New bulk modes go in `packs/handcrafted-NNN.js` (1,000 per pack) via the curated authoring script `tools/author_handcrafted.py`, then import the pack in `modes-handcrafted.js`, regenerate the catalog (`npm run catalog`), add a README News entry, and run `npm test` (uniqueness of IDs/labels/descriptions and count are enforced).

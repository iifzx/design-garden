# Changelog — what the garden learned

Each entry records what design-garden *learned* in that version, not just what changed. Growth is the product.

## Unreleased — 鸿蒙美学 enters the garden (2026-12-17)

**Learned — about a platform aesthetic that is mostly discipline, not decoration**
- HarmonyOS looks the way it does because four numeric systems agree: the 90/60/40/20 ink ladder on `#F1F3F5` snow grey, the Light-display / Bold-title / Medium-label type ladder (56/48/38 → 12/10 vp on phone), the 4→24vp radius ladder, and the 8vp grid with 320/600/840/1440 breakpoints. Drop one and the "鸿蒙感" collapses into generic blue-and-white SaaS.
- Immersive light (沉浸光感) is the accent, not the background: frosted material, touch-point halo and progressive blur belong on 1–2 chrome elements (title bar, floating capsule tab), never on a whole wall of cards. That restraint is the rule the ecosystem's own design skill (dososo/HarmonyOS-Design) leads with, and it doubles as the AI failure mode to name in the recipe.
- Motion is a spring sentence, not a curve table: follow with a responsive spring, release into a spring that inherits velocity, redirect from the live value, let the spring own the duration (150/250/350ms tiers only for non-spring changes). A press only confirms "received" — success marks wait for the real result.
- Sizing lives in vp, type in fp. A HarmonyOS screen verified on a 375px web canvas has not been verified at all; check phone 366×809vp and an unfolded foldable or tablet width, and keep content off the hinge.

**Added**
- `knowledge/styles/harmonyos-design.md` (experimental, 72 lines): palette, type ladder, spacing/grid/radius, signature moves, motion, do/don't, prompt handles — distilled from Huawei's official design guides and the GitHub HarmonyOS-Design skill.
- `examples/styles/harmonyos-design.html` + `specimens.json` row (Mode 21) + re-rendered wall: 21 styles. `knowledge/INDEX.md` row, `SOURCES.md` credits, and the 20 → 21 style count carried through all 11 READMEs.

## Unreleased — three works, and knowledge fused from five sibling skills (2026-12-16)

**Learned — about consent as a layout problem**
- When an ethics board says commitment, compensation and withdrawal must weigh as much as the benefit, equal weight has to be the *layout*: in the sleep-study page five facts sit in one ruled band of five equal cells directly under the hero, with "Any time" set at the same size as "Up to €600". A dark night-chart direction read as a sleep-gadget ad; a form-first screener pushed the facts into a footnote.
- An ineligible answer is not a verdict: it lists its reasons one by one, says "not a judgment about your health", and hands the reader a next step. Validation never moves layout — recolour the legend and choice borders, never pad the fieldset.

**Learned — about measuring the text budget**
- "Text under 20% of the canvas" is a measurement, not a feeling. Summing text-run rectangles (inline-span `getClientRects`) against the 300×250 area put the first draft at 24.6%; headline 52→42px, subline 15→14px, CTA label 17→16px brought it to 17.4% (160×600: 20.5% → 14.9%). The ribbon's stroke was widened afterwards so the shape kept its weight.
- A parametric motif is what lets one art direction survive three ratios without stretching: the same ribbon is redrawn as a corner, an S and a rising arc, and the white "start line" tick only exists where the ribbon meets an edge.

**Learned — about brief-named metaphors**
- The brief names the gear for settings — so the gear stays and gets legible: 8 teeth, tip radius 10, root 6.9, 15° gaps, 32 path points. The 2026-11-16 sliders substitution applies only when the brief leaves the metaphor open.
- The glyphs worth dealing were the ones without a single obvious form: forecasts and alerts, each tried as line/bell, bars/triangle, gauge/badge. The 15-pair 16px sheet is what turns "distinguishable" from a claim into evidence.

**Fused from sibling skills**
- `knowledge/core/motion.md` (+10%): hover styling only behind `@media (hover: hover) and (pointer: fine)`; hover micro-interaction values (card lift 2px, photo zoom 1.02–1.03 inside a clipped frame, underline draw-in); `prefers-reduced-motion` means *less and softer*, not zero (drop movement, keep the explanatory fade); hold-to-confirm 2s linear down / 200ms ease-out back; loops >5s need a pause control; animate SVG children through a `<g>` with `transform-box: fill-box`.
- `knowledge/domains/ui-web.md` (+20%): material budget by page type (software/gaming/hardware may run a shader, loop or scene; café, shop, clinic and studio pages run on photography, flat colour, type and real icons with one photo- or type-led moment); one object never carries the whole page; a palette option must change the product image; interaction compliance distilled from Vercel's Web Interface Guidelines (semantics, autofill/paste, errors beside fields + summary focus, sticky-header `scroll-padding-top`, URL state, destructive confirm/undo, `color-scheme` + theme-color, `Intl` formatting, `min-width: 0`/line-clamp, image dimensions + lazy loading, `touch-action`, `overscroll-behavior`, tap highlight, typeset punctuation).
- `knowledge/domains/ui-mobile.md` (+6%): a 200% text pass (rem/em, min-height + padding, two-line labels, safety copy never truncated, ≥48dp in dense rows), 3–5 bottom-tab destinations, and "don't assume dark-first for low light or older users".
- `knowledge/core/anti-slop.md`: tell #20 — a caption under every image; copy fix — the first screen carries one falsifiable fact, not an adjective. `knowledge/core/typography.md`: typeset punctuation (real ellipsis, curly quotes, number–unit no-break space). `SKILL.md` gains the matching GATE line, an EXECUTE material-budget line, and Never-list #17. `SOURCES.md` credits `web-design-guidelines (Vercel)` and records the design-taste-frontend 2.5.1 / emil additions.
- Growth citations (CONTRIBUTING rule 6): `ui-web.md` +20% cites `learnings/ui-web.md` 2026-12-16 and `learnings/poster-banner.md` 2026-12-16; `motion.md` +10% cites `learnings/poster-banner.md` 2026-12-16 and the Vercel Web Interface Guidelines source.
- Three new learnings: `learnings/ui-web.md` (consent ledger), `learnings/poster-banner.md` (measured text budget), `learnings/icon.md` (brief-named gear).

**Portfolio and bookkeeping**
- 12 → 15 works: `examples/sleep-study/`, `examples/run-the-river/` and `examples/ledgerline-icons/` each ship a README, three DEAL directions + deal sheet, and renders at delivery size; examples/README.md, both main READMEs, `community/featured.json` and ROADMAP carry the new count.

## Unreleased — the last two domains, and a count that stopped lying (2026-12-14)

**Learned — about coverage you can finish**
- `video-motion` and `illustration-art` were the two domains the v0.3.0 notes called "knowledge-only until a real brief asks for them". Two real briefs already sat in `evals/tasks/`; running them closes the set at **11 of 11**, and the portfolio count moves 10 → 12 (the social preview finally enters the grid it had been missing from).
- A coverage claim is only worth what a rendered work proves: each new piece ran its DEAL (three directions, evidence kept), `lint.mjs` 0 red / 0 yellow, a render at delivery size, and a learning note. Both DEAL sheets ship as artifacts, not process footnotes.

**Learned — about seeded illustration**
- Thin generative marks vanish at feed size long before they vanish at delivery size. Judge the plate at 270px: an envelope wash between the extreme passes (8–13% ink) plus a 2px accent keeps the mass, while the 0.9px passes stay fragile on purpose.
- A seed is a parameter object, not a filename: `#seed=` → params → draw. `Math.random` in the draw path is a reproducibility bug; the one legitimate use is the "random seed" button.
- Six mini-registers built from one tuple are six copies. Give each instance its own phase/count/spread/amp/drift/datum, and expose `fontScale` / `labelEvery` so small registers keep their hierarchy.

**Learned — about boarding motion**
- A board reads as a film when exactly one thing moves. Ten frames built from flat planes plus a single light band can carry a match cut; ten "cinematic" stills cannot.
- A hard-edged polygon standing in for dawn reads as cardboard. Blur the fill, keep one crisp edge as the only sharp stroke.
- Production metadata ("shot 10 · 9:16 master") inside a delivered frame is a contamination bug; it belongs on the board. The reduced-motion still is the end card, not a screenshot of the board.

**Learned — about stale state as a truth bug**
- `community/themes.json` still advertised the November theme with `status: "open"` two weeks past its deadline. Monthly state needs a close-on-deadline step: November now sits in `archive` as `closed`, and December opens with "One line, three meanings".
- The examples table had a prose paragraph wedged between rows — fine as Markdown source, broken on GitHub. Prose goes after the table; the table stays contiguous.

## Unreleased — two more ways to hold a page (2026-12-04)

**Learned — about style recipes that earn their place**
- Risograph is print logic, not a duotone filter: at most three inks, a visible halftone screen, and a 2–4px misregistration kept on purpose. The test is "could this be printed as two spot plates?" — smooth gradients and blur fail it.
- Bento is unequal spans, not a card grid: at least three tile sizes, one hero carrying the only display headline, one accent, and every tile answering a different question. Six identical icon-title-copy tiles is the failure mode; the recipe names it.
- Neither recipe ships without a specimen. Both were rendered at 1440×900 on the same Fern brief, passed `lint.mjs` 0 red / 0 yellow, and joined the wall as modes 19–20. `gallery.mjs` now derives its count and mode validation from `specimens.json` instead of hardcoding 18, so the next recipe is a data edit, not a script edit.
- Index and marketing copy moved with them: INDEX marks both `experimental`, README says "20 styles (18 proven + 2 experimental)", and the translated READMEs, tour, beginner site and launch cards carry the same count. A stale count is a truth bug, not a typo.

## v0.3.0 — the rules became tools, and the works proved them (2026-12-04)

**Learned — about coverage you can prove**
- Six works in two days closed gaps the INDEX could not show: a 7-slide member-report deck (slides), the night-run carousel (social-carousel), the rider report (data-viz), the Peso onboarding prototype (ui-mobile), the Percolate brand board (logo-brand), and the 睡债 long-scroll (infographic-long). Nine of the eleven domains now carry a shipped work; video-motion and illustration-art stay knowledge-only until a real brief asks for them — saying so beats faking coverage.
- A domain's knowledge is unproven until it survives a real brief. Each of the six ran DEAL evidence, `lint.mjs`, a rendered GATE and a learning note; the gate's actual catches are listed in `examples/README.md` instead of implied.
- The Perlume store exhibit earns a different test from an eval output: its content area is the real 2979×2016 device capture. Resizing to 1900×1286 is allowed; redrawing the bezel would be forging evidence. Every 132px CJK headline is composited in code — one wrong stroke ruins a 2048×2732 page, so no text went through a generative model.

**Learned — about knowing when to stop**
- The Dunhuang game was rejected twice ("太丑了，我要的是动漫古风") and unlisted from the portfolio at the owner's request; it stays playable at `examples/feitian-game/`. Procedural canvas anime faces have a craft ceiling: when the reference is real donghua art, settle the art source (generated / stock / reference) before building — "the code can draw it" is not "it looks good".
- Two "ugly" verdicts on one work are a stop signal, not a polishing brief. Withdrawal is a delivery decision; grinding is not a strategy.

**Learned — about state you can photograph**
- Mobile: a tap-through prototype needs a hash router (`#s1…#s5`, `#s4f` pre-opens the failure card) plus a `capture.html` that stacks six iframes pinned by hash, because `shoot.mjs` cannot click; one full-page shot then slices into per-state images. Fixed-height action buttons clip two-line labels — min-height + padding on anything that can wrap, and a welcome screen's empty flex region reads as a bug.

**Learned — about marks and long scrolls**
- Logo: a geometric P whose bowl closed the stem read as "D" at heavy weights. Shrink the bowl ring (r15/stroke 12 on a 100 grid) so the descender shows — a P is read by the descender, not the bowl — and back-port the fix into the DEAL evidence file so the kept direction teaches the shape that shipped.
- Longform: content-height sections orphaned every signature at a 1334px window edge. Meter each section to exactly one window (min-height + seam margin = 1334) with the signature at top +88px, and walk the seams from `--screens` slices of the real render, never the DOM. Chart geometry eyeballed at draft time lied (an 8h baseline at 12.5% of a 10h track); recompute from the stated 口径.

**Learned — about decks, carousels, charts**
- Slides: a shared `tokens.css` one directory above the slide files 404s silently on the render server — folio, accent dot and paper ground vanish. Keep tokens beside the slides; reserve fixed SVG text slots (unit top-left, legend right of the headline, annotations `text-anchor:end` at the plot edge); re-read the deck's dates and totals in order, because per-slide gates miss cross-slide drift (a September slide praised an August batch).
- Carousel: the CTA plate must sit above the 200px footer zone or the folio prints on top of it; CJK copy uses 「」, not ASCII quotes; judge the cover at 200px, where a rotated band steals hierarchy from the title stack.
- Report: deal the lead figure by relationship — one annotated line vs weekly small multiples is a structural deal, not a style preference; right-edge annotations grow leftward; one claim per axis caption ("zero omitted, scale starts at 0" contradicts itself).

**Learned — about proving the garden actually grows** (ideas distilled from darwin-skill, see [docs/darwin-benchmark.md](docs/darwin-benchmark.md))
- Verdicts are tallies, not averages: a candidate wins a task by taking strictly more rubric dimensions than it loses with no dimension dropping >0.5 — and a tie fails unless the candidate file is shorter (equal output for fewer loaded tokens). Average scores swing ±8 across judges; win counts do not.
- The evidence ladder (e0 script audit → e1 read review → e2 blind run → e3 real environment) is now explicit: read reviews diagnose and order, only e2 decides keep/revert, and anything that skipped e2 is "unmeasured — not comparable", unquotable as a gain.
- Eval tasks now carry `split: dev` and `doc-derived:` provenance. The honest audit: all 18 existing tasks are doc-derived (their traps quote our own knowledge files), so none can serve as a sole holdout — promotion stays blocked until holdouts are minted from real briefs that never touched knowledge/.
- `evals/results.tsv` records every promotion, demotion, retest and trigger run — reverted hypotheses included, so dead ideas stay dead.
- Honest-eval rules grew from 4 to 8: variant output directories invisible to each other, built-in-skill contamination labeled, provenance stripped before judging, one hypothesis per eval.
- Cost is now stated, not discovered: a promotion eval ≈ 2 runs × dev tasks + 2 × holdout tasks + a render per run + 12 scores per task per voter.
- The router is now testable: `scripts/trigger_test.mjs` (check / kit / tally) runs the description against 11 queries — 3 of the should-trigger queries contain **zero** of the description's 85 extracted trigger words (a 404 screen people smile at, a one-glance board handout, "what would someone with taste change?"), so the description must fire on outcomes, not vocabulary. Verdict: hit <80% or any misfire = needs-work; after a description edit, only the holdout half judges — keep when hit rises or misfire falls without the other worsening, otherwise revert.
- The growth ratchet: a PR that grows any knowledge file by more than 10% must cite the failed check or the real learning entry it fixes — without one, the edit may only delete or refine.
- First three holdout tasks minted: poster-banner-03 from the real v0.1.4 QA brief (the 窗花·周年 poster, criteria rebuilt from the run's deliverable), ui-web-03 and social-carousel-01 as honestly-labeled user-style inventions. Promotion is unsealed for poster-banner and ui-web; social-carousel still needs its first dev task. The holdout rule is now precise: disqualification is provenance leakage, not the absence of a human author.
- The eval is now a machine, not a memory test: `scripts/eval_harness.mjs` plans a run (declaration, s0/s1 variant skill dirs, briefs — refusing holdouts inside the dev set or leaking doc provenance), collects variant×task outputs through an agent CLI or manual paste, builds per-judge blind kits with judge-invisible keys, and tallies the verdict exactly as the README rules read — including blocking on unverified factual accusations. Four verdict cases fixture-tested; a hung test cell dies at a hard timeout instead of taking the run with it.
- First trigger-test run passed at 100% (hit 5/5, misfires 0/6) against 11 real competing skills, with all three keyword-clean queries hitting — the description routes on outcomes, not vocabulary. Baseline saved for re-tests; verdict recorded in results.tsv.

**Learned — about showing the garden** (pattern study: huashu-design and other high-star READMEs)
- The README now opens the way 30k-star projects do: a centered hero block (SVG banner in the garden palette, a two-line tagline, license/star badges beside the dynamic ones, and an anchor nav line), then the strongest visual first — the 18-specimen overview at full width — before any prose.
- The four growth loops render as a native Mermaid diagram instead of ASCII boxes; a star-history chart anchors the community section. assets/banner.svg is pure text (no binaries), contrast-checked by the repo's own render-and-look pass at 1200×280 before landing.
- Self-demonstration is the argument: every image in the README was made by the skill itself, and the captions now say so explicitly.

**Learned — about making rules executable**
- Judgment was never the bottleneck; mechanical compliance is. A rule that only lives in prose gets skipped under deadline, so the GATE's floors became three scripts: `shoot.mjs` (exact-size renders + contact sheet), `lint.mjs` (RED floors / YELLOW decoration by line), `ledger.mjs` (local appearance memory).
- Screenshot truth beats CSS intuition: headless Chrome has a ~500px minimum window and `--window-size` is not `innerWidth` (about 22px of frame), so exact 375px, full-page and per-screen need the DevTools Protocol. Playwright stays an optional first renderer; a local Chrome/Edge is the fallback, never a required dependency.
- The Never list is now half-automatic: contrast, 12px floors, `transition: all`, animated layout properties, `prefers-reduced-motion`, `:focus-visible`, alt text, meta-string clichés. First runs on our own examples caught a 11.5px label and five font weights — the tools audit the garden, not only the user.
- A local ledger closes the repetition loop across sessions without spending a knowledge-file slot: last six looks, palette/font/layout repeats, and the user's taste in their own words.

**Learned — about showing directions instead of describing them**
- A written direction spec is still a menu. The DEAL gate now renders **one real 1440×900 first screen per direction**, composes 2–3 of them side by side with `directions.mjs`, and stops for a pick; the full build starts only after that. Real headline, real palette, real motif — no gray boxes. Pinned-style briefs still skip DEAL.
- The style gallery only teaches when the model can **see** the recipe. All 18 style recipes now have a specimen on the same Fern brief and the same copy, at 1440×900; each HTML states `RECIPE` (style mode), `MODE` (recipe name/number) and `MADE BY` (session/model), and `gallery.mjs` rebuilds the 18-tile index + overview from `specimens.json`.
- Attribution is part of the record: the twelve new specimens are `Doubao · 2026-11-17`; the original six are `v0.2.0 gallery batch` because their model was never recorded — no invented model names.
- The new specimens went through the same `lint.mjs` floor: two real REDs (handcrafted CTA hover 3.3:1, playful nav 2.6:1) were fixed, plus a yellow pure-black display face and a 14px footer were cleaned before the gallery was accepted.

**Learned — about coverage gaps and honesty**
- `domains/social-carousel.md` (experimental): 3:4 multi-image posts are one argument split across swipes — the cover buys the swipe, each page spends one beat, the last page cashes out. Floors at 1080×1440: cover title ≥72px (any cover text ≥36px), inner headline ≥48px, body ≥28px, captions ≥24px; one HTML sliced into zero-padded PNGs at exact canvas; footers clear the bottom ~170px of platform chrome.
- `domains/infographic-long.md` (experimental): vertical narrative for 750×N long-scrolls — numbered section signatures repeated at seams, a progress anchor so mid-scroll entrants orient in one glance, one hero stat per screen (number ≥88px + source ≥18px), CTA ≥88px tall with a midpoint repeat on >6 sections.
- Both land as `experimental` per the state machine: they load only when the task explicitly matches, and promotion to proven waits for eval scores, not enthusiasm.
- `core/facts.md` (core): verify before you design — every real product, version, price, date, or quote a design will state gets verified and logged to `product-facts.md` (one line per fact: fact + source + date checked); anything unverified becomes a visible `[PLACEHOLDER: …]` at real size in the real hierarchy. Plausible-looking invented values get shipped; placeholders cannot be.
- The GATE tools grew with the domains: `shoot.mjs` gained 1080×1440 and 750×1334 presets, `lint.mjs` gained the 28/24 and 24/18 body/label floors — `--domain social-carousel` now flags a 20px body that ui-web would pass.
**Learned — housekeeping at release time**
- v0.3.0 aligns `package.json`, both mirror `VERSION` files, the zcode manifest and the marketplace entry at 0.3.0; the nested mirror was resynced after four learnings files had drifted behind the last `[skip ci]` sync.
- README truth pass: the load cap says **≤7** (v0.1.4 fixed it; the docs still said 6), the inventories now name all 11 domains (9 core + 2 experimental) and all 8 core modules (critique and facts were missing), the scripts block lists `eval_harness.mjs` + `trigger_test.mjs`, and eight translated READMEs gained the one-command `npx skills add`.
- CI left the EOL Node 20 runtime: workflows now pin Node 22 and current action majors (`checkout`/`setup-node` v7, `upload-pages-artifact`/`deploy-pages` v5, `labeler` v7, `first-interaction` v3 with its underscore input names, `action-gh-release` v3).
- Previous alignment, kept for the record: package.json, both mirror VERSION files, and the plugin manifests aligned at 0.2.1 with the latest tag (three spots had drifted); the router description now states its boundary — not for production web apps or backend systems.

## v0.2.1 — DeepSeek Harness support (2026-11-17)

**Learned — about the DSH ecosystem**
- DeepSeek Harness (`dsh`) reads the same Agent Skills standard: SKILL.md directories, non-recursive discovery under `~/.dsh/skills` or `~/.agents/skills`, folder name must match frontmatter `name`. Our flat clone install already satisfies it; the nested mirror now also carries a `VERSION` file per the DSH bundle convention.
- `whenToUse` metadata added to SKILL.md frontmatter — dsh's trigger signal, safely ignored by other loaders.
- In DSH terms this ships as a **skill** (behavior layer), not a Cordis tool plugin — plugins change what an agent can reach; skills change how it works. Documented in both READMEs + PROMOTION.md entry for the DSH ecosystem list.

## v0.2.0 — Distribution, gallery, and the recipes that learned from being used (2026-11-17)

**Learned — about distribution**
- Plugin/marketplace packaging: `.claude-plugin/marketplace.json` + a CI-synced nested mirror (`skills/design-garden/`) so one-command installs work (`/plugin marketplace add iifzx/design-garden`) while plain git-clone installs keep working unchanged
- npm installer (`scripts/install.js`, `package.json`): `npm i -g github:iifzx/design-garden`

**Learned — the recipes learned from being used**
- A fresh agent built six same-brief heroes from six style recipes; every recipe got a `Field QA` section: type scales are body→section ladders and heroes need +1–2 ratio steps (now stated in core/typography too); swiss steel gray and japandi stone gray can't carry text (demoted to non-text); glassmorphism's scrim clause promoted to a hard rule and Space Grotesk swapped out; y2k's midnight navy is the default chrome ground; neo-brutalism's stacking-context gotcha recorded in learnings/ui-web.md
- Style gallery shipped: one brief, six styles, sources included — examples/styles/

**Learned — housekeeping**
- Relative-link integrity checker (331 links verified in CI), tag→release automation extracting the CHANGELOG section, welcome bot for first-time contributors, all-contributors recognition
- Promotion kit: ready-to-paste awesome-list entries and social drafts (docs/PROMOTION.md)

## v0.1.5 — Ten languages (2026-11-17)

**Learned — about reaching everyone**
- README now ships in 10 languages: English, 简体中文, 繁體中文, 日本語, 한국어, Español, Português (BR), Français, Deutsch, Русский — each with the full growth-loops story, gallery, install and contribution paths, and a complete language switcher
- The new translations were drafted by GLM-5.3-Flash and say so themselves; native-speaker polish PRs are explicitly invited (the Translations section in CONTRIBUTING marks this batch)
- Example prompts in each README are localized to culturally natural briefs — the skill triggers on design requests in any language
- Knowledge content stays English by design; the docs-layer translation convention (CONTRIBUTING → Translations) now tracks ten files

## v0.1.4 — First independent QA run (2026-11-17)

A fresh agent session ran the installed skill on a real brief (flower-shop anniversary poster, WeChat Moments) with a mandate to QA the skill itself. It completed the full workflow — dealt 3 directions, its GATE caught an SVG wreath falling off-canvas and a broken type-scale chain — and found **9 issues in the skill**, all fixed:

- **Routing arithmetic was contradictory** (HIGH): the mandatory files exhausted the ≤6 cap before style recipes could ever load. Now: cap 7, learnings exempt, supporting core modules ≤3 as-needed — styles finally reachable.
- `core/layout.md` was orphaned (in INDEX, missing from SKILL.md routing) — wired in.
- WeChat Moments (朋友圈) had no spec despite being the most common Chinese placement — 1080×1350 3:4 added with phone-legibility floors.
- Designing with unknown client facts had no guidance — new principles rule: visible first-class bracketed slots, never fake brands, never hide the slot in small type.
- DEAL's big-vs-small boundary was undefined (is one poster "big"?) — now: multi-canvas stops, single-canvas proceeds with directions shown.
- "Append" contradicted learnings' newest-first convention — wording fixed.
- Print-only checklist items now scoped; thumbnail test (~200px) added; PASS/FIX/WAIVED grades must be recorded in the rationale; case studies marked reference reading outside the cap; browser verification recipe documented (exact-size viewport, HTTP serving, flaky-capture fallback).

The QA run's own learning entry (placeholder slots as first-class copy) was distilled into `core/principles.md`.

## v0.1.3 — The missing capability: critique (2026-11-17)

**Learned — a capability the skill promised but never taught**
- `knowledge/core/critique.md`: reviewing *other people's* designs is its own craft — intent reconstruction, the 5-second/squint/device passes, damage ranking (top 3 per round), four-part findings (what → rule → concrete fix → severity), "make it pop" translations into testable statements, tone discipline. The skill triggers on "review this design" — now it knows how.

**Learned — about the community mechanism**
- The voting loop was empty, so it got seeded: two real poster directions from the same brief (Late Set vs Cut Record) now run as blind vote post #1 — and examples/ finally shows the DEAL's output, not just one direction.

**Learned — housekeeping**
- Site gains a Guides section (beginner guides, contributing, roadmap, changelog are now browsable outside GitHub)
- PRs auto-labeled by what they feed (style-recipe / domain-knowledge / learning-entry / evals)
- Vote flow documented as reply-1-or-2 vote posts (native poll widgets aren't API-creatable)

## v0.1.2 — Browsable knowledge base (2026-11-17)

- Site: zero-dependency single-file knowledge browser deployed to GitHub Pages (searchable, status chips, source links); stats.json feeds dynamic README badges that grow with the garden
- scripts/build_site.mjs fixes recorded: nested client-side template literals need escaped backticks/`${}`; `esc()` must escape `"` for attribute safety; markdown list continuations (2-space indent) merge into the previous item
- knowledge/styles/_TEMPLATE.md shipped (was referenced, never existed); validator skips _TEMPLATE files
- scripts/install.sh (clone-or-update), AGENTS.md for agents working in this repo, honest comparison table in both READMEs

## v0.1.1 — Community standards & showcase (2026-11-17)

**Learned — about itself**
- Examples gallery: the skill's own eval-brief outputs (landing page, poster, icon set) now live in `examples/` with rendered screenshots — including what the critique gate caught: brass text failing 4.5:1, a static "Open today" claim that lies every Monday, a mobile headline accent that needed `nowrap` (not `text-wrap: balance`), and webfont links that would have silently fallen back
- Multi-word headline accents are wrap-fragile: `white-space: nowrap` on the span, not `text-wrap: balance` on the parent (recorded in learnings/ui-web.md)

**Learned — about serving everyone**
- Zero-skill contribution ladder: beginner guides (`docs/start-here.md` + 中文版), 🌻 First bloom issue template, community blind votes via Discussions Polls
- Standalone Chinese README + translation convention for future languages

**Learned — housekeeping**
- CODE_OF_CONDUCT (Contributor Covenant 2.1), SECURITY policy (prompt-injection reporting), PR template, ROADMAP
- Script references fully migrated to Node (`validate_knowledge.mjs`, `ab_harness.mjs`)

## v0.1.0 — Planting (2026-11-16)

The garden opens with a full seed bed, distilled from 17 design skills and the shared craft canon (see [SOURCES.md](SOURCES.md)):

**Learned — process**
- The 8-step workflow: PARSE → ROUTE → BRIEF → DEAL → EXECUTE → GATE → DELIVER → LEARN
- Three-direction dealing: 2–3 structurally distinct art directions before executing anything above component scale
- The five form questions (narrative role / viewing distance / temperature / capacity / motif-from-content)
- Critique gate discipline: fix only the 3 most damaging issues per round, ≥2 rounds before delivery
- Runtime self-learning: one structured entry per task into `learnings/<domain>.md`

**Learned — knowledge (34 modules)**
- 6 core modules: principles · color (derivation protocol, OKLCH budgets, dark-mode parity) · typography (decision order, CJK rules) · layout (grid grammar, screen windows, spacing rhythm) · motion (easing/duration/spring tables) · anti-slop (the canonical merged tell list)
- 9 domain modules with per-domain critique checklists
- 18 style recipes with a unified schema
- Eval harness: rubric + blind A/B procedure + CI validation

**Learned — first field notes**
- Dark canvases kill saturated brand colors; tinted mid-lightness surfaces save them
- "It feels crowded" usually means uneven spacing rhythm, not insufficient space
- Restructure reading order instead of fighting clients over information count

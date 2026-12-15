# Roadmap — where the garden grows next

The garden's direction, in order of priority. Anything here is up for grabs — open an issue to claim it. This roadmap is a living document: what the community feeds changes what matters next.

## v0.2 — breadth through community

- [ ] **More style recipes** (target 30+): risograph and bento grids shipped 2026-12-04; next — brutalist-web heritage, vaporwave-native, maximalist editorial — each via the contribution protocol
- [x] **All 11 domains carry a shipped work** — illustration-art (The Slow Register, seeded poster series) and video-motion (Halo, 30s teaser board) closed the last two knowledge-only domains on 2026-12-14; coverage is now provable per domain, not counted by hand
- [ ] **More real eval briefs** — especially ones harvested from First bloom reports (real life is the best test set)
- [x] **Second dev brief per covered domain** — ui-web, poster-banner and icon each got a second work on 2026-12-16 (consent-ledger study page, measured banner text budget, brief-named gear icon set) and the fused knowledge from five sibling skills landed with them
- [ ] **Domain deepening**: `data-viz` annotation grammar, `video-motion` gen-AI shot grammar, `ui-mobile` gesture catalog; next candidates from the 2026-12-16 fusion — `data-viz` number formatting via `Intl`, `poster-banner` measured text-coverage script
- [ ] Beginner guide translations (first candidates: Japanese, Korean, Spanish — see CONTRIBUTING → Translations)

## v0.3 — verification machinery (shipped as v0.3.0)

- [x] **Eval automation harness**: script that runs A/B variants through a local agent CLI and produces the blind page + rubric form automatically — shipped as [scripts/eval_harness.mjs](scripts/eval_harness.mjs) (`plan` declares the hypothesis + dev/holdout split and builds the s0/s1 variant skill dirs and briefs; `collect` runs each variant × task cell, renders deliverables, and builds per-judge blind kits with judge-invisible keys; `tally` applies the README verdict rules and prints the `evals/results.tsv` row)
- [ ] LLM-as-judge calibration study (judge scores vs human scores on 20+ pairs) — decide if automated judging can gate promotions
- [x] **Trigger tests**: verify SKILL.md description fires on the phrasings it claims (a tiny eval suite for the router itself) — shipped as [scripts/trigger_test.mjs](scripts/trigger_test.mjs) + [evals/trigger-tests.json](evals/trigger-tests.json) (`check` / `kit` / `tally`; verdict rows land in evals/results.tsv)
- [ ] **Retest protocol**: on base-model upgrades, re-run the stored eval tasks for `proven` knowledge and demote anything whose blind-A/B gain disappeared (protocol in [docs/darwin-benchmark.md](docs/darwin-benchmark.md) #7; needs the eval automation harness first)

## v0.4 — distribution

- [x] Plugin/marketplace packaging — done in v0.2.0 (`.claude-plugin/marketplace.json` + CI-synced `skills/design-garden/` mirror + npm installer)
- [ ] Submission & listing in the agent-skill registries and awesome lists (copy ready in [docs/PROMOTION.md](docs/PROMOTION.md)). The [skills.sh](https://skills.sh) index picks up this repo automatically — `npx skills add iifzx/design-garden` verified working 2026-11-19 and now the headline install in the README; still to do: awesome-list PRs, Show HN, official marketplace application
- [x] Per-style example galleries — all 20 shipped in examples/styles/ (18 in the 2026-11-17 batch, 2 added 2026-12-04); re-renders with new models welcome via the community flow. Benchmark notes for the next distribution steps: [docs/improvement-options2.md](docs/improvement-options2.md)
- [ ] A public "what the garden learned" dashboard generated from `learnings/` + CHANGELOG

## Non-goals

- Becoming a general "everything prompt" collection — the garden stays design-scoped
- Bundling fonts or binaries — knowledge stays text; resources stay referenced, not vendored
- Auto-merging knowledge without eval or review — the promotion gate is the product

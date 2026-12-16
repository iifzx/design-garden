---
id: illustration-art
kind: learning
status: local
updated: 2026-12-16
---

# Learnings — illustration-art

Field notes recorded by design-garden while working on `illustration-art` tasks. Most specific knowledge lives here; the domain reference in `knowledge/domains/` holds the general rules.

- Append entries under `## Entries` — newest first, one entry per situation.
- ≤6 lines per entry. Only generalizable content (no client secrets, no private data).
- User taste statements go in verbatim quotes.
- `Confidence`: `one-off` (single occurrence) → `repeated` (seen 2–3×) → `user-confirmed` (user reacted positively/negatively and confirmed why).
- When 3+ entries repeat the same Move, promote it into `knowledge/domains/<domain>.md` via PR (see CONTRIBUTING.md).

## Entries

### 2026-12-16 | single-file WebGL2 diorama, community "果冻海" baseline
- Situation: the trending jelly-diorama brief as a baseline test — one self-contained HTML, no three.js/textures, paper studio stage, seeded island + lighthouse + boat, three tides, spring wobble on click
- Move: two passes — interior scene into an FBO, blit, then a jelly shell with screen-space refraction + Fresnel + foam ring; clear depth and redraw above-water props so they sit cleanly over the surface
- Pitfall: a `lookAt` written row-major but uploaded column-major flips the sign of the y term in `w` — the sand block's top face loses the depth test to its own bottom face and the scene reads from a mirrored orbit; transpose the rotation block and every "missing" element returns at once
- Move (round 2, after the user said "小岛太简陋"): on a dome that rises out of water, only the top slice of the parametric surface is visible — here `u > (WATER_Y - base) / height ≈ 0.80`. Dress the island in that slice: noisy grass edge at `u ≈ 0.86` with a sand skirt and earth seam beneath it, smooth normals from grid tangents, and place every prop through one `islAt(a, u)` helper kept above `u = 0.82`; props placed at "mid-slope" parameters silently drown
- Confidence: user-confirmed

### 2026-12-14 | seeded series, judged at thumbnail size
- Situation: three 1080×1350 generative plates + a seed wall for a mathematics symposium; thin 0.9px passes on mineral paper
- Move: judged every plate at 270px first, then at delivery size — added an envelope wash (ink at 8–13% between the highest and lowest pass) and raised the accent line to 2px so the mass survives the feed
- Pitfall: a seeded system that only varies `count` produces six near-identical small registers; give each instance its own phase/spread/amp/drift, and expose `fontScale`/`labelEvery` so small registers keep hierarchy
- Confidence: one-off

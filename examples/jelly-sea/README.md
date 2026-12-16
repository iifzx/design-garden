# 果冻海 · Jelly Tide — a single-file WebGL2 jelly diorama

**Domain:** `illustration-art` · **Model:** **Doubao**, 2026-12-16 · **Size:** one 1440×900 first screen (+ 375×812) · **File:** one self-contained HTML, 156 KB

The brief came from the community: the trending "果冻海" (jelly sea) — a translucent jelly block on a paper studio stage, cut open to show sand strata and water, wobbling when touched, with a tiny island, lighthouse and boat inside. This one is built as a baseline craft test: **no three.js, no textures, no model files, no generated image** — [`index.html`](index.html) draws the whole thing with raw WebGL2 in two passes and embeds its own subsetted fonts.

## The look — *Tidal Specimen*

Four paper inks + one tide family: **paper `#ECEFE9`, ink `#17231F`, teal `#0D6C7C`, coral `#E85D3D`**; the tide itself cycles three palettes — 琉璃 lagoon, 薄荷 mint, 晚霞 dusk. The page is a specimen card: an italic serif masthead and one short statement at left, a paper parameters card at right, and the block itself photographed like a specimen on the stage. Nothing decorative is on the paper that is not a measurement or a control.

## The DEAL — three directions before the build

| Direction | Idea | Verdict |
|---|---|---|
| **A · 标本台 Tidal Specimen** | paper studio floor, masthead left, 标本参数 card right, the live block centre-right; every control is a specimen knob | **chosen** |
| **B · 满幅海报 Full-bleed poster** | edge-to-edge aqua gradient, 196px serif title over the sea, one glass tile object | rejected — striking as a poster, but the interactive controls and seed navigation have nowhere to live, and the block is flattened into a gradient |
| **C · 标本图鉴 Specimen atlas** | a printed plate: cutaway SVG with callout lines, a catalogue of three tides at right | rejected — calm and readable, but static; it is a chart, not a tide you can touch |

Evidence: [`deal/directions.png`](deal/directions.png) + the three 1440×900 first screens in [`deal/`](deal/). A won because it is the only direction where the **object is the interface**: the block stays 3D and alive, the controls sit on paper beside it, and the whole thing still reads as a quiet specimen card.

## What is in the box

- **Interaction** — drag to orbit; click the sea for a spring wobble + ripple; three tides (琉璃 / 薄荷 / 晚霞); 光位 slider; 弹性 slider (沉静 ↔ Q 弹); 颤一下; seed stepper ‹ › + 随机 («同一种子，重画同一片海»).
- **URL state** — `?seed=&tide=&sun=&spring=&t=` reproduces any specimen exactly; `prefers-reduced-motion` freezes the breathing and disables pointer wobble.
- **Degrades** — no WebGL2 → an inline SVG fallback of the same specimen card.
- **Seeded world** — FNV-1a → mulberry32: island corner, radius and height, grass edge, lighthouse band count, palm side and count, boat heading, sail band, fish school, buoy and bubbles all re-roll from the seed; `Math.random` is used only by 随机.

## The pipeline — two passes, no library

1. **Pass 1 → FBO**: paper floor (soft contact shadow), the sand block (four strata + caustics), island, palm, lighthouse, pier, coral, kelp, fish, bubbles — the whole interior behind the glass.
2. **Blit** the FBO to screen, then **Pass 2 — the jelly shell**: a rounded box with vertex wobble and click ripple, screen-space refraction of the FBO, Fresnel, a foam ring around island / boat / buoy, and a specular streak.
3. **Pass 3**: clear depth and redraw the above-water props (island top, palm, boat, buoy) so they sit cleanly over the surface.

## GATE — what the critique rounds actually caught

`node scripts/lint.mjs examples/jelly-sea/index.html --domain illustration-art` → **0 red, 0 yellow**. Render-and-look rounds fixed real problems:

- `lookAt` was written row-major and uploaded column-major — the y-dependent `w` flipped sign, so the sand block's top face lost the depth test to its own bottom face and the whole scene read from a mirrored orbit. Transposing the rotation block snapped every element into place.
- The island mesh's vertices were pushed with a number instead of an array (`matte.vert(q[0]…` on scalars) → 3600 NaN vertices and no island; rewritten as `for (const p of [a, b, c, a, c, d])`.
- The ±44 two-triangle floor z-fought the sand block's underside; the floor is now drawn with depth test off and depth write masked, and the block sits clean.
- The block's right corner slid under the 标本参数 card at 1440 — distance 13.6 → 14.3 and centre x 0.575 → 0.54 opened a clear gutter.
- The island mound swallowed the pier and half the water — radius 0.47–0.56 → 0.41–0.49, height 0.94–1.06 → 0.84–0.94.
- The 晚霞 palette read as pale cream — sky, light and deep were re-cut for an apricot sunset.
- DEAL comps: direction B's note collided with the glass tile; direction C's callout leader was a filled black triangle (`fill="none"` missing).

Round 2 — a critique pass after the first delivery ("the island is too plain"):

- The island had no beach: the mound only shows above `WATER_Y`, i.e. vertex parameter `u > ≈ 0.80`. Anything placed below that is underwater. The grass cap edge now sits at `u ≈ 0.86` with a wet sand skirt, a thin earth seam, smooth per-vertex normals, and every prop (10 bush clumps, 14 flowers, 16 grass tufts, 7 rocks, 2 water boulders, 5 stepping stones) is anchored through `islAt(a, u)` strictly above `u = 0.82`.
- Lighthouse rebuilt: stone plinth, tapered tower, proud coral bands, lit door-side windows, gallery deck + rail, lantern room with 4 mullions, dome roof, ink finial and a coral pennant.
- Palm gets coconuts and a short spear leaf; the palm angle is biased to `2.4 rad` so its crown clears the tower on screen-left instead of hiding behind it. The pier is now 5 slats + 2 post pairs + a bollard; the water's top tint leans further toward `uMid` so the surface stops reading as flat pale aqua.

## Run it

Open `index.html` directly — no build, no dependencies, no network. Or render the delivery size:

```bash
node scripts/shoot.mjs examples/jelly-sea/index.html --size 1440x900
```

Try `index.html?tide=mint&seed=421` or `?tide=dusk` in the address bar. Rendered plates live in [`examples/images/`](../images/) (`jelly-sea-hero.png`, `jelly-sea-mint.png`, `jelly-sea-dusk.png`, `jelly-sea-mobile.png`, `jelly-sea-deal.png`).
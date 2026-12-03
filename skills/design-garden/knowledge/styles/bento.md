---
id: bento
kind: style
applies: [ui-web, ui-mobile, slides, poster-banner]
status: experimental
source: "distilled: bento-box composition and modular product surfaces"
updated: 2026-12-04
---
# Bento Grid

**Identity:** One screen divided into unequal, self-contained tiles — every cell answers a different question, and the seams do the layout work.
**Temperature:** neutral
**Best for:** product landing pages, feature overviews, app home screens, dashboards, pricing and capability summaries.
**Avoid when:** the content is one continuous argument — longform, editorial, or a quiet luxury page — or when there are fewer than four real ideas.

## Palette
- Rice paper `#F5F2EA` — page ground; ~50%
- Sumi `#1B1A18` — type and structure; ~20%
- Tile `#FFFFFF` — the cell surface; ~25%
- Persimmon `#D9481F` — the single accent; ~4%; shapes and illustration only, never text; actions use sumi
- Sage `#7D8F69` — illustration support; ~1%; never text
- Rule: one accent hue; depth comes from the ground/tile difference, not from more colors

## Type
- Display: **Sora** 600 (OFL) — warm geometry; hero 44–60px, tile titles 20–24px
- Body: **Inter** 400/500 — 16–17px, leading 1.55; labels 12–13px
- Scale 1.25: 12 / 15 / 19 / 24 / 30 / 37 / 46 / 58
- One display headline per screen, inside the hero tile; every other tile gets a title, not a headline
- Real numbers may take +2 scale steps; never invent a number to fill a tile

## Layout grammar
- 12-column grid, 18–24px gutters, outer margin 48–64px
- At least three distinct tile spans; the hero is ≥2× the smallest tile in area
- Every tile: 20–28px internal padding, one idea, one exit (link or action)
- Radius 20–24px on tiles, 12–14px on chips; two radii, not one
- One hairline border plus one soft shadow maximum; never both heavy
- Tiles align to the grid; no masonry drift, no overlapping cards

## Signature moves
- Unequal spans that still read as one rectangle
- A hero tile carrying the only display headline
- One “live” tile with a small real schedule or data strip, labeled when it is demo
- Pill chips for metadata, at most two per tile
- Seam rhythm: gutter ≥ 0.75× the tile padding, so the grid breathes as one object

## Motion & interaction
- 160–220ms ease-out; hover lifts a tile 2px and darkens its border one step
- No bouncing, no cascade longer than 240ms, no layout shift on hover
- Content inside a tile may swap only if the tile's size is fixed
- Respect `prefers-reduced-motion`; keep the hover border change, drop the lift

## Do / Don't
- Do vary the spans and give every tile a distinct job
- Do keep one accent and two radii across the whole screen
- Do let the hero tile hold the argument while the small tiles hold proof
- Don't give every tile the same template (icon + title + two lines) — that is dashboard mush
- Don't nest tiles more than one level deep
- Don't fill empty cells with decorative gradients or stock imagery
- AI failure mode: a 3×2 grid of identical centered cards; bento is unequal, content-led, and each cell answers a different question

## Prompt handles
- bento grid
- modular tiles
- unequal spans
- dashboard tiles
- product feature grid
- Japanese lunchbox layout
- rounded tile UI
- one accent color

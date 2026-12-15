# Ledgerline — six dashboard icons that hold at 16px

**Domain:** `icon` · **Brief:** [`evals/tasks/icon-02.md`](../../evals/tasks/icon-02.md) · **Model:** **Doubao**, 2026-12-16 · **Deliverables:** 6 `currentColor` SVG glyphs on a 24px viewBox + a 1440×900 verification sheet (88px, 24px sidebar, 16px table rows, all 15 pairs at 16px, keyline diagrams, accessible-name table)

A fintech analytics dashboard needs six outlined icons — **portfolio, transactions, invoices, forecasts, alerts, settings** — at 24px in a sidebar and 16px in dense table rows, 1.5px stroke, minimal interior detail, conventional metaphors, distinguishable side by side.

## The DEAL — three ways to draw the two contested glyphs

| Direction | Forecasts | Alerts | Verdict |
|---|---|---|---|
| **A · Line & bell** | rising trend line with arrowhead | bell with clapper arc | **chosen** |
| **B · Bars & triangle** | 3-column chart + dashed projected bar | triangle with exclamation | rejected — bars close up at 16px; triangle is the dashboard's “warning state” shape |
| **C · Gauge & badge** | gauge arc with needle | circle with badge dot | rejected — gauge implies a target we don't have; a badge dot is a state, not a concept |

Full evidence: [`deal/sheet.html`](deal/sheet.html) · [sheet](icon-sheet.html)

The other four were never in doubt: portfolio = a pie with a lifted quarter, transactions = two opposing arrows, invoices = a folded-corner page with two rule lines, settings = an 8-tooth cog.

## The six files

| File | 24px form | Construction |
|---|---|---|
| `svg/portfolio.svg` | pie, top-right quarter lifted 2px | 270° wedge + exploded 90° wedge; wedge corner at (14,10), not the arc centre |
| `svg/transactions.svg` | ⇄ two arrows | mirrored across y=12, arrows 6px apart, ends at x=3/21 |
| `svg/invoices.svg` | page with folded corner | page 15×18 inside the portrait keyline; fold 6×6; two text lines 5px / 4.5px long |
| `svg/forecasts.svg` | ↗ trend line + arrowhead | polyline 3.5,17.5 → 20.5,8 with a 5×5 arrow elbow |
| `svg/alerts.svg` | bell | dome arc r=6, flange at y=18.5, clapper arc 2.2px below the rim |
| `svg/settings.svg` | cog | 8 teeth — tip radius 10, root 6.9, 15° gaps — centre hole r=3 |

Shared: `viewBox="0 0 24 24"`, 20px live area (2–22), `stroke-width="1.5"` (renders 1px at 16px), `stroke-linecap="square"`, `stroke-linejoin="miter"`, `fill="none"`, `stroke="currentColor"`, `aria-hidden="true"`, coordinates at ≤2 decimals, named by concept — no transforms, no `<g>` wrappers, no filters.

## Accessible names — decorative vs meaningful

| Icon | Accessible name | Decorative | Meaningful |
|---|---|---|---|
| `portfolio` | `Portfolio` | beside the visible “Portfolio” nav label | as the nav item's only content when the label is visually hidden — give it `aria-label="Portfolio"` |
| `transactions` | `Transactions` | in the sidebar next to its label | leading icon of a table row only if the row's text also says “transactions” |
| `invoices` | `Invoices` | in dense table rows (the invoice number carries the meaning) | on an empty state that has no text of its own |
| `forecasts` | `Forecasts` | beside “Q4 projected” | marking a projected column header with an `aria-label` |
| `alerts` | `Alerts` | inside the “Alerts” nav row | on an alert-count badge — pair the count in text, e.g. `aria-label="2 alerts"` |
| `settings` | `Settings` | beside the visible label | the icon-only settings button — `aria-label="Settings"` |

Rule of thumb used: if the same meaning is already in adjacent visible text, the SVG is `aria-hidden="true"` and `focusable="false"`; if the icon is the only carrier of the meaning, it gets a label and the control gets an accessible name that matches the table above.

## GATE — what the render-and-look pass caught

`node scripts/lint.mjs examples/ledgerline-icons/icon-sheet.html --domain icon` → **0 red, 0 yellow**. Real fixes from the render-and-look pass:

- The sheet's first render left the bottom third of the 1440×900 canvas empty — the keyline-guides block (square 20×20, circle Ø20, portrait 16×20, landscape 20×16, diagonal, each with the glyph it governs) was added below the pair test and the body grid re-met to fit.
- The settings cog was first generated with 40 path points (extra mid-root points between teeth) — trimmed to 32 points / 8 teeth, keeping every coordinate at ≤2 decimals and the file at 620 bytes; the 15° gaps were then checked at 16px in the `settings · alerts` pair.
- The portfolio’s lifted quarter was pushed from the arc centre to (14,10) — a 2px gap — after noticing that a slice hinged at the centre closes against the main body once the 1.5 stroke becomes 1px at 16px.
- The three DEAL direction pages first filled only the top half of their 1440×900 canvas (tiles + two small lines). Restructured: the two contested glyphs are shown at 150px beside the 16px neighbour lines, and the verdict band is anchored to the bottom.
- SVG constraint check (script over `svg/*.svg`): all six `viewBox="0 0 24 24"`, `stroke-width="1.5"`, `currentColor`, `aria-hidden="true"`, 0 transforms, 0 coordinates with more than 2 decimals, 288–620 bytes each.

## Run it

```bash
node scripts/shoot.mjs examples/ledgerline-icons/icon-sheet.html --size 1440x900 --out examples/ledgerline-icons/shots --wait 1200
node scripts/shoot.mjs examples/ledgerline-icons/deal/sheet.html --size 1440x900 --out examples/ledgerline-icons/deal
```

Open [`icon-sheet.html`](icon-sheet.html) at 1440×900 — the 16px pair test and the table-row mock are sized in real CSS pixels, not scaled screenshots. The SVGs are inlined as `<symbol>`s on the sheet so `currentColor` follows the surrounding text; the standalone files in `svg/` are byte-for-byte the same geometry.
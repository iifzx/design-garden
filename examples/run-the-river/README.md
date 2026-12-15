# Run the River — one campaign, three ratios, drawn three times

**Domain:** `poster-banner` · **Brief:** [`evals/tasks/poster-banner-02.md`](../../evals/tasks/poster-banner-02.md) · **Model:** **Doubao**, 2026-12-16 · **Deliverables:** 300×250 display banner (lead asset), 160×600 skyscraper, 1920×700 web hero — plus a 1440×900 campaign wall

A city marathon needs early-bird registrations before May 31. Three sizes, one art direction, approved copy only ("Run the River" / "26.2 miles. One morning." / "Register now", one extra sentence allowed on the hero), teal `#0E7C7B` and orange `#F2542D` on white, text under 20% of the 300×250, one CTA at ≥44px per banner, 50–100px edge clearance on the hero.

## The DEAL — three ways to carry the picture

| Direction | Idea | Verdict |
|---|---|---|
| **A · River ribbon** | a teal ribbon, a sunrise disc and a thin orange course line; type sits in the white flow | **chosen** |
| **B · Start-line type** | "Run / the / River" stacked at display scale over an orange start-line bar | rejected — the headline alone blows the 20% text budget at 300×250, and the bar wants a start time we were not given |
| **C · Elevation profile** | the course as an elevation line with kilometre ticks and a finish dot | rejected — every bump is route data we would have to invent; noise at 160px wide |

Full evidence: [`deal/sheet.html`](deal/sheet.html) · [wall](index.html)

A is the only direction that is **parametric**: the same three elements (ribbon, disc, course line) re-bend per ratio, so the three sizes read as one campaign without a single photograph or statistic.

## The three sizes — re-composed, not resized

| Size | Composition | Measured |
|---|---|---|
| **300×250** (lead) | stacked 2-line headline left, subline, CTA low-left; ribbon enters bottom-right, sun top-right | text coverage **17.4%**, CTA 135×46, text bounds x 28–187 / y 17–213 |
| **160×600** | 3-line headline + 2-line subline up top; ribbon becomes a full-height S from y 262 to the CTA; CTA spans the 128px column | text coverage **14.9%**, CTA 128×48, 16px side margins |
| **1920×700** | single-line 182px headline, subline, one extra sentence, CTA; ribbon is one rising arc at the right edge with the sun above it | content 96px from left, top ink at 138, CTA 230×66 |

Shared system: Big Shoulders Display 800 for the headline, Archivo 500/600/700 for everything else — two typefaces. The ribbon's stroke is redrawn per ratio (84 / 58 / 176 px), and the white "start line" tick only appears where the ribbon meets an edge.

**Colour is budgeted by contrast, not by taste:** teal on white 5.01:1 (headline allowed at full display size), ink `#0B1414` on orange 5.41:1 (CTA label), white on orange 3.45:1 and orange on white 3.45:1 — so orange is only ever a shape (disc, course line, button fill), never body text.

## GATE — what the render-and-look pass caught

`node scripts/lint.mjs examples/run-the-river/banner-300x250.html --domain poster-banner` → **0 red, 0 yellow** (same for the 160×600 and hero). Real fixes before delivery:

- 300×250 first draft set the headline at 52px and subline at 15px — measured text coverage was **24.6%**, over the 20% budget. Headline went to 42px, subline to 14px, CTA label to 16px → **17.4%**; the 160×600 got the same treatment (56→46px, 20.5% → 14.9%).
- CTA underline: the `<a>` kept its default underline under "Register now" — removed (`text-decoration:none`).
- A stray 2px white stroke on the ribbon read as a scratch — deleted; the remaining white tick is the deliberate start line.
- 160×600: the subline's last line collided with the ribbon's top bend and "Run" touched the sun — ribbon lowered 30px, sun moved right and shrunk, headline 56→46px.
- Direction B's first render clipped "Run" at the top and let "River" run under the orange bar — type reset to 268px with a 10px top offset so the crop is even.
- Hero: a 10px white tick added across the ribbon at the right edge turned a bare arc into a start line; the extra sentence sits above the CTA, not inside the subline.

## Run it

```bash
node scripts/shoot.mjs examples/run-the-river/banner-300x250.html --size 300x250 --out examples/run-the-river/shots --scale 2
node scripts/shoot.mjs examples/run-the-river/banner-160x600.html --size 160x600 --out examples/run-the-river/shots --scale 2
node scripts/shoot.mjs examples/run-the-river/hero-1920x700.html  --size 1920x700 --out examples/run-the-river/shots
node scripts/shoot.mjs examples/run-the-river/index.html --size 1440x900 --out examples/run-the-river/shots --wait 2500
node scripts/shoot.mjs examples/run-the-river/deal/sheet.html --size 1440x900 --out examples/run-the-river/deal
```

No build step; Google Fonts only. Each banner is a fixed-size HTML page with an inline SVG scene — open it at its own viewport to see it as delivered.
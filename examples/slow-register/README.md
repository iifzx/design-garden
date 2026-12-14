# The Slow Register — a seeded poster series for a mathematics symposium

**Domain:** `illustration-art` · **Brief:** [`evals/tasks/illustration-art-01.md`](../../evals/tasks/illustration-art-01.md) · **Model:** **Doubao**, 2026-12-14 · **Size:** 3 × 1080×1350 + one 1440×900 seed wall

This is the first work in the portfolio's **illustration-art** domain — the last two domains that had knowledge but no shipped work. The brief asks for three posters from one algorithmic system, a named movement, a manifesto, a shared 2–5-color palette, one structural twist per poster, and mandatory seed navigation. Nothing here is a stock texture or a generated image: the plates are drawn by `system.js` in the browser, and the type is real HTML on top.

## The movement — *Slow Register*

Four inks, the way a survey printer keeps them: **paper `#E2E2D8`, ink `#1A211F`, tide `#0E5A57`, ochre `#B9892F`**. The manifesto on the wall reads in four parts:

> **Space and form.** A plate is a measured section: one datum, one ruler, and the passes accumulating above it. The form is what a day of watching leaves behind.
>
> **Colour and material.** Four inks, the way a survey printer keeps them — mineral paper, register ink, tide green, ochre. Colour marks the one pass chosen to be read, never a category.
>
> **Scale and rhythm.** One hour is a tick; one tide is a phrase. Twenty-eight passes or fourteen — the rhythm belongs to the returning hand.
>
> **Composition and hierarchy.** The mass sits where the crossings are densest; the empty field above is the unmeasured part of the day. Plate first, session second, measure last.

Mathematics stays a conceptual thread: a register of returns, a datum, a tide. No equations, no π, no chalkboard.

## The DEAL — three directions before the build

| Direction | Idea | Verdict |
|---|---|---|
| **A · Register** | a 24-hour ruler, passes accumulating as thin harmonic lines, one ochre line chosen to be read | **chosen** |
| **B · Contour basin** | the day as a topographic basin, nested contour rings | rejected — beautiful, but the time axis vanishes; the brief is a *series*, not three landscapes |
| **C · Day ledger** | the week as a ledger of columns and totals | rejected — reads as a dashboard, and the portfolio already has data-viz work |

Evidence: [`deal/sheet.html`](deal/sheet.html) + the three 1080×1350 direction renders in [`deal/`](deal/).

A won because it is the only direction where **time is the structure**: the ruler stays, the crossings do the composing, and one color can mark one chosen pass. It also scales down — at 270px wide the mass still reads, which B's contours and C's figures do not.

## The three plates — one system, three structural variables

| Plate | Subject | Structure | The twist |
|---|---|---|---|
| **I — Keynote** | the symposium's opening address | 28 passes over one datum, one spring tide | a single ochre pass is raised above the field and read as the "one measured day" |
| **II — Workshops** | six rooms in parallel | a 3×2 grid of six small registers | each room gets its own phase, count, spread, amplitude, drift and datum — six rooms, six datums, one sheet |
| **III — Student session** | the closing student session | 14 passes, **reversed ground** (pale ink on a dark field) | the plate inverts without changing the system; the same grammar reads as a night shift |

Every plate shares the four inks, the ruler, the corner marks and the type scale. The only thing that changes is the **structural variable named in the table** — that is the brief's "one distinct twist per poster" made literal.

## The system — `system.js`

- Classic script exposing `window.SlowRegister = { hashSeed, rng, field, ledger, contours }`.
- `hashSeed` (FNV-1a) turns any string into a 32-bit seed; `rng` is mulberry32. **No randomness in the draw path** — `Math.random` appears only in the wall's "random seed" button.
- `field()` draws: envelope wash (a low-opacity fill between the highest and lowest pass, so the mass survives thumbnails), 24-hour ruler, optional datum cross-ticks, grade labels (`10…00` top to bottom), accent peak, corner marks.
- Options include `count`, `amp`, `spread`, `drift`, `phase`, `jitter`, `bands`, `fontScale`, `labelEvery`, `levels`, `datum`, `accentIndex`, `washOpacity`, `ink`, `accent`.
- `params` are separate from the plate files: the HTML reads `#seed=` and passes a params object, so seed navigation never edits code.

## The wall — seed navigation

[`index.html`](index.html) (1440×900) is the seed sheet: the manifesto at left, seed chips **01–08**, `previous / next / random`, and a readout; at right the three plates live in iframes (1080×1350 scaled to the frame) and a strip of eight mini registers shows what each seed does to the same system. Same seed, same plate; a different value redraws the mass while the grammar stays.

## GATE — what the critique round actually caught

`node scripts/lint.mjs examples/slow-register/*.html --domain illustration-art` → **0 red, 0 yellow**. The render-and-look pass fixed real problems before delivery:

- Grade labels were vertically inverted (`00` at top) — re-cut to `10…00`, top to bottom.
- Datum captions sat on the pass line and read as strikethrough — datum text is now optional and off by default; the cross-ticks alone carry it.
- Cross-ticks were dense enough to read as a grid — reduced to 3px and 38% opacity.
- Plate II's six mini registers were nearly identical — each room got its own phase/count/spread/amp/drift/datum, and the system gained `fontScale`, `labelEvery` and `levels` so small registers keep their own hierarchy.
- Plate II's bottom whitespace was a third of the sheet — row height 286→336 and field height 250→300, caption moved down.
- At thumbnail size the thin passes disappeared — added the envelope wash (ink at 8–13%) and set line weights to 0.9px / 2px for the accent.

## Run it

Open `index.html` directly (no build, no dependencies beyond Google Fonts), or render each plate at delivery size:

```bash
node scripts/shoot.mjs examples/slow-register/poster-1-keynote.html --size 1080x1350
```

Rendered plates are in `shots/` locally (gitignored); the copies used by the docs live in [`examples/images/`](../images/).

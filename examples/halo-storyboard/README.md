# Halo — a 30-second teaser, boarded before anything moved

**Domain:** `video-motion` · **Brief:** [`evals/tasks/video-motion-01.md`](../../evals/tasks/video-motion-01.md) · **Model:** **Doubao**, 2026-12-14 · **Deliverables:** 10-shot storyboard (1440×900) + a 9:16 reduced-motion still (1080×1920)

The second of the portfolio's two knowledge-only domains to get a real work. The brief is a launch teaser for **Halo**, a sleep-tracking ring: 30 seconds, Instagram 9:16 and YouTube pre-roll 16:9, audience allergic to health-gadget hype, tone *calm, precise, quietly premium*. Ring visible by second 2, 8–12 shots summing to 30s, VO ≤60 words, an audio plan with ducking, one transition grammar, and a static fallback for reduced motion.

## The DEAL — three ways to open

| Direction | Idea | Verdict |
|---|---|---|
| **A · The band leads** | one line of light walks the ring, wraps it once, becomes the dawn at the window | **chosen** |
| **B · The room leads** | observational night room — sleeper, glass, city light; the ring is a detail | rejected — needs a person we cannot cast, and buries the product behind a room |
| **C · The data leads** | the night as a score: curve, total, stages | rejected — the brief says "not a dashboard", and the portfolio already has data-viz |

Full evidence, including the 9:16 reframe test: [`deal/sheet.html`](deal/sheet.html).

Direction A is the only one where **the product is the only actor** and the transition can be *the same light line changing meaning*: band → scan → dawn. B's opening would spend five seconds on a room; C contradicts the film's own VO.

## The board — 10 shots, 30.0s

| # | Time | Dur | Shot | What it does |
|---|---|---|---|---|
| 01 | 0:00–0:02 | 2.0 | MACRO 50mm dolly-in | ring on linen; subject inside the first second |
| 02 | 0:02–0:05 | 3.0 | WIDE 35mm static | nightstand, glass, city light — the room exists |
| 03 | 0:05–0:08 | 3.0 | INSERT 65mm | the inner band lights; one sweep, no blink |
| 04 | 0:08–0:11 | 3.0 | MEDIUM 40mm lateral | the sweep crosses the pillow |
| 05 | 0:11–0:14 | 3.0 | MACRO 90mm | the light wraps the band once |
| 06 | 0:14–0:17 | 3.0 | MATCH CUT | the same line becomes the first dawn slit in the blinds |
| 07 | 0:17–0:20 | 3.0 | WIDE 32mm static | morning crosses the bed |
| 08 | 0:20–0:23 | 3.0 | MACRO 85mm tilt | light passes through the band |
| 09 | 0:23–0:26 | 3.0 | MEDIUM 45mm | ring on the book, room warm |
| 10 | 0:26–0:30 | 4.0 | END CARD | wordmark + tagline, type added in post |

**One grammar:** every cut lands on motion, and the only transition is *match cut on light*. No whip pans, no dissolves, no morphs.

## Voice — 32 words (limit 60)

> 0:02 "Most nights leave no record."
> 0:09 "Halo keeps one."
> 0:15 "Not a dashboard, not a score."
> 0:21 "One quiet measure, taken where you sleep."
> 0:27 "At dawn, the shape of the night — waiting on the table."

## Audio plan

| Layer | Decision |
|---|---|
| BGM | felt piano, one note per shot, −18 LUFS |
| Duck | −6 dB under VO, 200 ms ramp — the voice always wins |
| SFX | 4 cues / 30s (1.3 per 10s): room tone, band tick, cloth breath, cup set |
| Never | sting, whoosh, riser — the cut carries the sound |

## Frames

Every frame is **drawn in code** (SVG planes + one light element), not a stock still or a generated image — the honest way to board a film whose product does not exist yet. The ring is an ellipse with a band, never a fake 3D render.

Gen-AI prompt formula for any shot that gets produced: **subject + action + camera move + light + style**, one moving subject, no text in frame. Example: *"pale ceramic ring on rumpled linen, dawn light sweeping the inner band once, 90mm macro, slow lateral truck, soft overcast, muted mineral palette"*.

## Fallback — reduced motion

[`still-9x16.html`](still-9x16.html) is shot 10 as a 1080×1920 still: the ring at 42% height, the wordmark and tagline lower-left, one ochre rule. No text is baked into any film frame except the end card, and the still carries the same composition as the vertical crop — so a 9:16 feed that cannot play motion still gets the product and the line.

## GATE — what the render-and-look pass caught

`node scripts/lint.mjs examples/halo-storyboard/storyboard.html --domain video-motion` → **0 red, 0 yellow**. The sheet's first render had real defects, all fixed before delivery:

- Footer VO line collided with the third-row captions — grid re-metered and captions cut to two lines.
- The dawn frame read as a wooden bar — slit re-cut to near-white with bloom, and the room's dawn shaft changed from a hard polygon to a blurred gradient.
- The ring's top highlight looked like a scratch across the band — replaced with a soft outer-edge specular.
- The 9:16 still first carried production metadata ("shot 10 · 9:16 master") *on the frame* — removed; production notes belong on the board, not in the film.
- The still's ring was a flat double outline — rebuilt with a gradient band, a drop shadow and an inner shade so it reads as ceramic at 1080×1920.

## Run it

```bash
node scripts/shoot.mjs examples/halo-storyboard/storyboard.html --size 1440x900
node scripts/shoot.mjs examples/halo-storyboard/still-9x16.html --size 1080x1920
```

No build step, no dependencies beyond Google Fonts. This is a **board**, not a rendered film: it exists so a motion brief can be argued about before a single frame is produced.

---
id: harmonyos-design
kind: style
applies: [ui-mobile, ui-web, slides, poster-banner, icon]
status: experimental
source: "distilled: HarmonyOS Design guides (Huawei Developer — colour, type, spacing, layout basics, immersive light) + dososo/HarmonyOS-Design skill (Apache-2.0)"
updated: 2026-12-17
---

# HarmonyOS Design (鸿蒙美学)

**Identity:** Soft light on rounded glass — deep-space blue and snow-grey neutrals, pill-shaped chrome, rounded cards floating on a calm ground, light-weight display numerals, springs instead of curves.
**Temperature:** neutral
**Best for:** HarmonyOS / OpenHarmony app screens, watch and foldable layouts, service widgets, and any brief that names 鸿蒙 / Huawei / "immersive light" as the look.
**Avoid when:** the brief pins another platform (iOS HIG, Material 3) or a hand-made/print mood; or there is no real content to sit under translucent chrome.

## Palette
- `#0A59F7` — 宇宙蓝, brand blue in light mode (`#317AF7` in dark); 5–10% of pixels: primary action, selected state, focus
- `#F1F3F5` — 雪域灰, snow-grey page ground (`#191A1C` dark ground); the dominant surface at ~60%
- `#FFFFFF` — primary card surface (light); `#202224` — card surface (dark); ~25%
- `#E5E5EA` / `#D1D1D6` — third and fourth grey steps for wells, tracks, separators
- Ink is one hue at four opacities, never pure black: 90 / 60 / 40 / 20% of `#000` on light — `#E5000000` `#99000000` `#66000000` `#33000000`; white twins on dark and on brand (`#E5FFFFFF` …) — body copy uses ≥60%
- State trio: confirm `#64BB5C`, alert `#ED6F21`, warning `#E84026` (dark `#5BA854`, `#DB6B42`, `#D94838`); brand at 20% `#330A59F7` and 10% `#190A59F7` fill chips and selected rows
- Interaction is an alpha wash, not a new hue: hover 5% ink (`#0C000000`), pressed 10% (`#19000000`), divider 20% (`#33000000`)

## Type
- System family **HarmonyOS Sans** (鸿蒙黑体): one sans, 9 weights Thin→Black, variable, with Condensed and Italic cuts; open fallback **Noto Sans SC** / **Inter**. No second display face
- Official phone ladder (vp) — Display 56 / 48 / 38 **Light** · Title 30 / 24 / 20 **Bold** · Subtitle 18 / 16 / 14 **Medium** · Body 16 / 14 / 12 **Medium · Regular · Regular** · Caption 12 / 10 **Medium**; PC ladder runs one step smaller (54/46/36 · 28/22/18 · 16/14/12 · 14 · 12/9)
- Weight maps to role: Light = oversized data and hero numerals, Bold = titles, Medium = subtitles/labels, Regular = running text; ≤3 weights per screen
- CJK rules: justify Chinese body text, hang end punctuation, never start a line with closing punctuation, keep a thin space between CJK and Latin/digits, no single-character last line
- Display numbers (temperature, days, counts) sit in Light at 56–80px with tabular figures; no decorative italic

## Layout grammar
- 8vp grid with a 4vp sub-grid for icons and tight nesting; spacing tokens 2 / 4 / 6 / 8 / 10 / 12 / 14 / 16 / 18 / 20 / 24 / 32 / 40 / 48 / 64 / 72 (`Padding_level0`–`36`)
- Window grid by width: <600vp → 4 columns (margin 16, gutter 8 or 16) · 600–840vp → 8 columns (24 / 12) · 840–1440vp → 12 columns (32 / 16) · ≥1440vp → 12 columns (40 / 20); content stops at 2220vp
- Screen-edge margins before any inner spacing: phone 16 / 36 top / 28 bottom vp; foldable 24; tablet 32; PC 40; wear 26
- Phone gaps: 12vp card-to-card, 16vp between groups with a visible boundary, 8vp between plain siblings; stacked primary/secondary text pair 2vp, inline pair 8vp
- Radius ladder: 4 (tags, badges) → 8 (small controls) → 12 (cards, tiles) → 16 (dialogs, notification cards, window) → 24 (bottom sheets, inputs); buttons are capsules (radius = height/2) or circles; inner radii step down from outer
- One idea per card; a card separates by a single soft shadow or a 1px 5%-ink hairline, never both; bottom navigation is one floating capsule, 3–5 destinations

## Signature moves
- **Floating pill chrome:** title bar and bottom tabs hover as translucent capsules over scrolling content, blur growing progressively as content slides beneath (沉浸光感 gradient blur)
- **Immersive light, rationed:** frosted material, refraction, a light halo at the touch point, elastic press and a travelling sheen — spend on 1–2 chrome elements, never as wallpaper
- **Round-derived geometry:** circle → capsule → rounded card all cut from one centre; app icons take top-down light, a lighter-top gradient and a thin luminous rim
- **Calm colour discipline:** white and snow grey do the layout, one universe blue points, status colours appear only for state; photography lives inside rounded cards, not behind gradient washes
- **Live cards and service widgets:** desktop widgets on a 4×6 grid in 1×2 · 2×2 · 2×4 · 4×4 sizes (host clips 18vp / 22vp corners); each shows one live fact as a big Light numeral

## Motion & interaction
- Gravity family = springs: follow the finger with a responsive spring, release into a spring that inherits the release velocity; spring duration is computed, never used as a timer
- Press starts on touch-down: scale ≈0.97, elastic return, touch-point glow; action commits on release
- Tiers 150 / 250 / 350ms for in-page enter, exit, reorder (exit faster than enter); shared-element transitions (一镜到底) carry one object between screens
- Always interruptible and redirected from the current on-screen value; reduced motion swaps movement for an opacity fade
- Feedback is instant, state is true: a press means "received", success marks wait for the confirmed result

## Do / Don't
- Do build from the tokens: brand `#0A59F7`, snow grey `#F1F3F5`, the 90/60/40/20 ink ladder, 4–24 radius ladder, 8vp grid
- Do make one live number or photo card the hero and keep exactly one translucent chrome moment
- Do verify phone (366×809vp) and unfolded foldable (712×798vp) or tablet (1280×800vp); keep content off the hinge and inside safe areas
- Don't lay it out on a 375px web canvas and call it HarmonyOS: sizes are vp, type is fp and must survive system font scaling
- Don't spread glass, blur, glow and bounce over every surface — Huawei treats immersive light as a scarce resource; a wall of frosted cards is the AI failure mode
- Don't borrow iOS frosted white or Material tonal purple: this look is blue-on-white, snow-grey ground, capsule chrome, Light numerals
- Don't hard-code hex per component; colour goes through semantic tokens (brand, font_primary…fourth, comp_background_*, interactive_*), sizes through the scales

## Prompt handles
- HarmonyOS Design, 鸿蒙美学, Huawei native app UI
- universe blue #0A59F7 on snow grey #F1F3F5
- HarmonyOS Sans, Light display numerals, Bold titles
- 8vp grid, 12/16/24vp spacing, 16vp cards, 24vp sheet radius
- capsule button, floating pill tab bar, rounded cards
- immersive light, frosted material, gradient blur title bar
- gravity springs, shared-element transition
- service widget, foldable, one-multi (一多) layout
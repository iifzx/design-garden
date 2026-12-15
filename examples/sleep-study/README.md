# Sleep study — a recruitment page that gives the consent facts the same weight as the promise

**Domain:** `ui-web` · **Brief:** [`evals/tasks/ui-web-02.md`](../../evals/tasks/ui-web-02.md) · **Model:** **Doubao**, 2026-12-16 · **Deliverables:** one self-contained recruitment page at 1440×900 and 375×812, with a working eligibility check (client-side, 4 interactive states rendered)

A university sleep research centre recruits adults 40–65 with mild sleep apnea into a 12-week device trial. An ethics board requires that time commitment, compensation and the right to withdraw carry **exactly the same visual weight** as the benefits — and that the page must not read like a drug advertisement.

## The DEAL — three ways to place the consent facts

| Direction | Idea | Verdict |
|---|---|---|
| **A · Consent ledger** | five ethics facts as one ruled band of five equal cells at the fold; withdrawal is a peer of €600 | **chosen** |
| **B · Night chart** | dark ground with an 84-night block strip and amber visit ticks | rejected — reads as a sleep-gadget advertisement and leaves a dead band |
| **C · The screener** | a five-question intake panel first, facts as a footnote below it | rejected — turns consent into small print under a gate |

Full evidence: [`deal/sheet.html`](deal/sheet.html) (direction screens: [A](deal/direction-1-consent-ledger.html) · [B](deal/direction-2-night-chart.html) · [C](deal/direction-3-screener.html))

## The page

| Block | What it does |
|---|---|
| Hero | `Adults 40–65 with mild sleep apnea` (Newsreader 500), lead: *"Here is exactly what taking part asks of you — and how to stop if you change your mind."*, teal CTA *Check whether it may suit you*, and a bordered consent card: *"Taking part is voluntary. You can withdraw at any time, without giving a reason."* |
| Fact band | Length **12 weeks** · Clinic visits **4 visits** · Compensation **Up to €600** · Parking **Free** · Withdrawal **Any time** — five equal cells, one ruled line, withdrawal in the same size and position as money |
| What is being tested | plain-language description of the mandibular advancement device and the sleep diary |
| Four visits across twelve weeks | the four clinic visits as a numbered sequence + the nightly routine |
| The study criteria, stated plainly | two lists: may suit you / cannot include you (5 criteria, same five the check asks) |
| Check whether the study may suit you | the interactive form — five yes/no questions, one screen, no account |
| Questions / footer | placeholder contact block: `[name] [phone number] [email address] [closing date] [reference number]` and two visible placeholders for the two facts the brief did not give: `[Payment schedule — to be confirmed by the study team.]` and `[How withdrawal affects compensation — to be confirmed by the study team.]` |

**No fact is invented.** Everything numeric on the page (12 weeks, 4 visits, €600, free parking, any-time withdrawal, 40–65) comes straight from the brief; missing facts are left as visible bracketed placeholders rather than plausible-sounding text.

### The eligibility check

- Five radio questions (`name=age|diagnosis|severe|pregnant|surgery`), each a pair of `<label class="choice">` wrapping a real `<input type="radio">`; the checked state is drawn with a 1px inset teal ring **and** a filled background, so it never depends on colour alone. Each choice is 52px tall (≥44px touch target).
- **Empty or partial submit** never uses native bubbles: JS collects unanswered questions, fills `#error-summary` (`role="alert"`, `tabindex="-1"`) with one link per question, focuses the summary, and each link moves focus to that question's first radio. Title switches between *"Some questions still need an answer"* and *"N questions still need an answer"*.
- **Result** renders into `#result` (`role="status"`, `aria-live="polite"`, `tabindex="-1"`), is focused after render, and is worded as a guide, not a diagnosis: eligible → *"may suit you"* + what happens next; ineligible → *"is not the right fit"*, the reasons listed one by one, *"This is not a judgment about your health"*, and a suggestion to talk to a GP. An ineligible result carries a warm left rule and tint; colour is redundant with the text.
- Verified with a CDP script at 1440 and 375: empty submit → focus on `#error-summary`, 5 items; partial (age only) → 4 items, title *"4 questions still need an answer"*; ineligible → *"not the right fit"*; eligible → *"may suit you"*. State renders: [error summary](../images/sleep-study-form-error.png) · [eligible result](../images/sleep-study-form-result.png).

### Accessibility and i18n hygiene

`color-scheme: light`; a skip link to `#main`; anchor nav items and the CTA at ≥44px height; the form is a real `<form novalidate>` with `<fieldset>/<legend>` per question and `aria-describedby` error text; the fact band is a `<section aria-label="The study at a glance">`; all placeholder slots are visibly bracketed rather than hidden.

## GATE — what the render-and-look pass caught

`node scripts/lint.mjs examples/sleep-study/index.html --domain ui-web` → **0 red, 0 yellow**. Contrast measured on the tokens: muted text on ground **7.36:1**, teal on ground **6.81:1**, warm on ground **5.45:1**, white on teal **7.53:1**, teal on chosen-choice fill `#E3EEEB` **6.43:1**. Real fixes:

- Error state padded the fieldset (`border-left: 3px; padding-left: 16px`) — every question jumped 16px sideways the moment validation ran. Replaced with `legend` colour + `.choice` border colour, which changes no geometry.
- The error summary sat flush against question 1 — given `margin: 24px 0 14px` so the summary reads as its own block before the form.
- Hero lead ended in *"…and what you can stop at any time."* — awkward and easily misread; rewritten to *"…and how to stop if you change your mind."* in both the direction file and the final page.

## Run it

```bash
node scripts/shoot.mjs examples/sleep-study/index.html --size 1440x900,375x812 --domain ui-web --screens --out examples/sleep-study/shots
node scripts/shoot.mjs examples/sleep-study/index.html --size 1440x900 --full --out examples/sleep-study/shots_full
node scripts/shoot.mjs examples/sleep-study/deal/sheet.html --size 1440x900 --out examples/sleep-study/deal
```

Single HTML file, no build step, Google Fonts only (Newsreader + Public Sans). The form is client-side only: nothing is sent anywhere, and `#eligibility` carries `novalidate` on purpose so the error summary owns validation.
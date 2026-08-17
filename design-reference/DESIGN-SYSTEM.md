# GreatGod Design System — Phase 1

Design system for the GreatGod screen-design deliverable. This document is the reference; [`tokens.css`](./tokens.css) is the implementation; [`components.html`](./components.html) is every component below rendered in every state, in the browser, so you can check the claims here against pixels.

All contrast ratios in this document were computed with the WCAG relative-luminance formula against the exact hex pairs used in `tokens.css` — not estimated.

---

## 0. The one-paragraph justification

The brief warned against "a warm cream background, a high-contrast serif, and a terracotta accent" — the default output for this kind of prompt. GreatGod uses none of the three. The background is a near-neutral cool stone, not cream, because Grace is reading on a mid-range Android screen in Lagos daylight and a yellow-cast background loses contrast against glare faster than a neutral one does. The body face is a **low-contrast** screen serif — Georgia, purpose-built by Matthew Carter for legibility at small sizes on low-resolution displays — specifically because a high-contrast serif's thin hairlines are the first thing to break down under a 3G-Android rendering pipeline; choosing it is a performance decision as much as an aesthetic one. There is no terracotta: the one saturated, memorable color in the system is reserved entirely for Scripture references, and it's a muted oxblood/rubric red drawn from the historical practice of **rubrication** — marking sacred instruction-text in red ink in illuminated manuscripts — which is a real typographic tradition tied to the actual subject matter, not a decorative accent picked for warmth. The system is quiet everywhere except the one place quietness would be a loss: the words being cited as Scripture.

---

## 1. Palette

Seven named roles. Every text-on-background pairing meets **4.5:1** (WCAG AA for text); every non-text UI boundary meets **3:1** (WCAG AA for interface components). Ratios below are exact, computed against the paired token, not against white.

### Light theme (default)

| Role | Token | Hex | Used for | Contrast |
|---|---|---|---|---|
| Paper | `--color-paper` | `#F5F4F1` | Page background | — (base) |
| Surface | `--color-surface` | `#FCFBF9` | Cards, raised panels | 1.06:1 vs Paper *(decorative lift only — not a text pairing, no ratio requirement)* |
| Ink | `--color-ink` | `#14171B` | Primary text, headings | **16.34:1** on Paper |
| Ink Secondary | `--color-ink-secondary` | `#52565E` | Meta text, captions, timestamps | **6.70:1** on Paper |
| Accent | `--color-accent` | `#17565F` | Links, primary interactive, focus ring | **7.54:1** on Paper · **8.29:1** white text on Accent fill |
| Rubric (signature) | `--color-rubric` | `#7A2E3B` | Scripture references only | **8.37:1** on Paper · **9.20:1** white text on Rubric fill |
| Success | `--color-success` | `#2B6E45` | Confirmations | **5.58:1** on Paper |
| Warning | `--color-warning` | `#8A5A00` | Cautions (paired with icon + text, never color alone) | **5.39:1** on Paper |
| Danger | `--color-danger` | `#B3261E` | Errors, destructive actions | **5.94:1** on Paper · **6.54:1** white text on Danger fill |
| Border | `--color-border` | `#E2E1DD` | Decorative dividers only | — (not a meaningful boundary; no ratio requirement) |
| Border Strong | `--color-border-strong` | `#82868C` | Input outlines, table rules, anything a keyboard/screen-reader user must perceive as a boundary | **3.33:1** on Paper |

Rubric and Danger are both in the red family by necessity (there's no other hue family left once Accent takes blue-green, Success takes green, and Warning takes amber) but they're kept far enough apart in value and chroma to read as different colors on sight — Rubric is a dark, brownish, low-saturation maroon that only ever appears inline next to a small-caps citation label; Danger is a brighter, more orange-leaning red that only ever appears in an alert with an icon and a text description. Neither is used without accompanying text, per the "never color alone" requirement.

### Dark theme

Every role maps to a lightened, re-checked equivalent — not a CSS filter or an opacity trick. Each was independently verified at 4.5:1 (text) or 3:1 (UI boundary) against its dark background.

| Role | Token | Hex | Contrast |
|---|---|---|---|
| Paper (bg) | `--color-paper` | `#14171B` | — (base) |
| Surface | `--color-surface` | `#1C1F24` | raised panels |
| Ink | `--color-ink` | `#ECEBE7` | **15.07:1** on Paper |
| Ink Secondary | `--color-ink-secondary` | `#A9ACB1` | **7.90:1** on Paper |
| Accent | `--color-accent` | `#5FC2CF` | **8.65:1** on Paper · ink-on-accent fill 8.65:1 |
| Rubric | `--color-rubric` | `#E39AA1` | **8.05:1** on Paper |
| Success | `--color-success` | `#7FCB93` | **9.30:1** on Paper |
| Warning | `--color-warning` | `#E4B33D` | **9.26:1** on Paper |
| Danger | `--color-danger` | `#F0897D` | **7.34:1** on Paper |
| Border | `--color-border` | `#2B2E33` | decorative |
| Border Strong | `--color-border-strong` | `#6B6F75` | **3.27:1** on Surface, **3.11:1** on Paper |

Off-white (`#ECEBE7`) rather than pure white is deliberate: pure white text at high contrast on a dark OLED screen (common on the mid-range Android devices Persona 1 uses) produces visible halation and eye fatigue during long reading sessions — the exact failure mode a "reading is the product" platform can't afford in its own dark mode.

Theme switching is a single `data-theme="dark"` attribute on `<html>`; every token is redefined under it in `tokens.css`, so no component needs theme-specific markup.

---

## 2. Type

### The pairing, and why

**Display / UI face:** a system-font stack led by `system-ui`, falling through `-apple-system`, `Segoe UI`, and **Roboto** — which is not a fallback of desperation but the correct choice for Persona 1: Roboto ships pre-installed on essentially every Android device, so leading with a system stack for all interface chrome costs Grace **zero kilobytes and zero render-blocking font requests**, against a 500 KB/article, sub-2.5s-LCP budget where a webfont import would be one of the most expensive line items on the page. This is presented as a considered strategic choice, not an oversight: the platform's identity comes from its type *scale*, rhythm, and the Rubric treatment (below), not from a proprietary display face that has to be downloaded before anything can render.

**Body / reading face:** a Georgia-led serif stack (`Georgia, "Iowan Old Style", "Noto Serif", "Droid Serif", "Times New Roman", serif`). Georgia was drawn by Matthew Carter specifically to survive small sizes on low-resolution screens — sturdy strokes, open counters, moderate (not high) stroke contrast — which is the opposite of the "high-contrast serif" the brief warned against, and for a functional reason: high-contrast serifs lose their hairlines to subpixel rendering on cheap Android LCDs, exactly the device class 85% of readers are on. `Noto Serif`/`Droid Serif` fallbacks are themselves commonly present on Android, so the reading face degrades gracefully rather than falling to a generic system serif.

**The rule that governs the whole system:** if it's content a reader reads — article body, devotional text, headlines, pull quotes, sermon transcripts, Scripture block quotes — it is set in the serif. If it's interface a reader operates — navigation, buttons, form labels, badges, tabs, metadata — it is set in the sans. One rule, no exceptions, easy to audit against 160 screens.

### Scale

Sizes are in `rem` (16px root) so 200% browser zoom (GS-10) scales the whole system without a separate large-text stylesheet.

**Reading (serif) — mobile → desktop**

| Token | Mobile | Desktop | Line height | Weight |
|---|---|---|---|---|
| `--text-h1` | 1.75rem / 28px | 2.75rem / 44px | 1.25 → 1.15 | 700 |
| `--text-h2` | 1.5rem / 24px | 2rem / 32px | 1.3 → 1.25 | 700 |
| `--text-h3` | 1.25rem / 20px | 1.5rem / 24px | 1.35 → 1.3 | 700 |
| `--text-h4` | 1.0625rem / 17px | 1.0625rem / 17px | 1.4 | 700 |
| `--text-lede` | 1.25rem / 20px | 1.375rem / 22px | 1.55 | 400 |
| `--text-body` | 1.0625rem / 17px | 1.125rem / 18px | 1.65 → 1.7 | 400 |
| `--text-quote` | 1.375rem / 22px | 1.75rem / 28px | 1.4 | 400 italic |
| `--text-caption` | 0.875rem / 14px | 0.875rem / 14px | 1.5 | 400 italic |

Body text never drops below 17px, even on mobile — below that, Georgia's stroke weight starts to degrade on low-DPI Android glass.

**Interface (sans)**

| Token | Size | Line height | Weight |
|---|---|---|---|
| `--text-ui-xs` | 0.75rem / 12px | 1.4 | 500 |
| `--text-ui-sm` | 0.8125rem / 13px | 1.45 | 500 |
| `--text-ui-base` | 0.9375rem / 15px | 1.5 | 400 |
| `--text-ui-md` | 1rem / 16px | 1.5 | 600 |
| `--text-ui-lg` | 1.125rem / 18px | 1.4 | 600 |

### Measure

Reading columns are capped at `--measure-reading: 40rem` (~65–70 characters of Georgia at 17–18px) — inside the 60–75 character range the brief calls for. Enforced as a `max-width` on the body-copy container, never on the frame itself, so it survives 200% zoom instead of forcing horizontal scroll.

---

## 3. Spacing, radii, borders, elevation

**Spacing** — a single 4px-rooted scale, used for every margin, padding, and gap so vertical rhythm stays provably consistent across 160 screens:

`--space-1` 4px · `--space-2` 8px · `--space-3` 12px · `--space-4` 16px · `--space-5` 24px · `--space-6` 32px · `--space-7` 40px · `--space-8` 48px · `--space-9` 64px · `--space-10` 80px · `--space-11` 96px

**Radii** — deliberately restrained. A reverent-not-sentimental brief rules out the bubbly, fully-rounded "app" look; the system reads closer to print than to a consumer app shell:

`--radius-sm` 2px (inputs, badges, pills' corners before full-round) · `--radius-md` 4px (cards, buttons) · `--radius-lg` 8px (modals, sheets) · `--radius-full` 999px (avatar, pill shape)

**Borders** — hairline by default, because most component boundaries are drawn with `--color-border-strong` (3:1) rather than shadow, keeping the page flat and print-like:

`--border-width-sm` 1px (default) · `--border-width-md` 1.5px (emphasis, active card) · `--border-width-lg` 2px (focus outline)

**Elevation** — used sparingly, and only for things that are genuinely floating above the page (dropdowns, modals, toasts). Cards sit flush with a border, not a shadow — shadows read as "app chrome"; borders read as "a page." In dark mode, shadows are nearly invisible against a dark ground, so dark-mode overlays lean on a lighter border instead of relying on `box-shadow` alone:

`--elevation-0` none (default — cards, list rows) · `--elevation-1` `0 1px 2px rgba(20,23,27,.08)` (dropdowns) · `--elevation-2` `0 4px 12px rgba(20,23,27,.12)` (modal, toast) · `--elevation-3` `0 8px 24px rgba(20,23,27,.16)` (rare — top-level overlays only)

**Focus** — every interactive element gets a 2px solid outline in `--color-accent` (or `--color-accent` dark-mode equivalent), offset 2px, never suppressed. Both light (7.54:1) and dark (8.65:1) accent tokens clear 3:1 against every background they appear on, so the same rule works in both themes without a separate focus color.

---

## 4. Component inventory

Rendered live, every state, in [`components.html`](./components.html). Summary of what's covered:

- **Button** — normal, hover, focus, pressed, disabled, loading, error (all 7 states named in the brief), in primary/secondary/tertiary/destructive variants.
- **Input** — idle, focus, filled, disabled, invalid (with inline text error, never color-only), valid.
- **Select** — idle, focus, disabled, open.
- **Checkbox / Radio** — unchecked, checked, focus, disabled, indeterminate (checkbox only).
- **Card** — default, hover-affordance (for clickable cards), selected.
- **Badge** — neutral, accent, success, warning, danger.
- **Status pill** — draft, in review, changes requested, scheduled, published, archived (the actual WRT/EDT content states from the screen map, not generic labels).
- **Toast** — success, error, info, warning.
- **Modal** — default, destructive-confirmation.
- **Table row** — default, hover, selected, with status pill.
- **Pagination** — default, active page, disabled edge.
- **Breadcrumb** — default.
- **Tab** — default, active, focus, disabled.
- **Audio player** — the persistent player from SCR-PUB-19: playing, paused, buffering.
- **Avatar** — image, initials fallback, size variants.

---

## 5. The signature element: the Scripture reference

Scripture references appear on nearly every surface in the map — article bodies, devotionals, sermon transcripts, the Scripture index, search results, editor tooling. It is the one piece of typography unique to this product, so it gets a real treatment instead of becoming a blue link like any other citation.

**The treatment**, implemented as `.scripture-ref` in `tokens.css`:

- Set in the sans (interface face, not reading face) at `--text-ui-sm`, **small caps** via `font-variant-caps: small-caps`, letter-spacing opened slightly — it reads as a *label*, not as body prose, so it doesn't compete with the serif reading column around it.
- Colored in `--color-rubric` — the muted oxblood reserved exclusively for this element. Nothing else on any screen uses this hex.
- A short vertical rule (`border-left`, 2px, `--color-rubric`) rather than an underline: underlines collide with descenders in Georgia, and this system already uses underlines for ordinary hyperlinks, so Scripture references needed a mark that isn't confused with "click here."
- On hover/focus (where the state exists, e.g. the reference-preview screens), the rule thickens rather than the text changing color — the reference doesn't turn into a generic link color, because it was never a generic link.

This is a deliberate revival of **rubrication** — the historical practice, in illuminated manuscripts and early liturgical printing, of setting instructional or sacred text in red ink to distinguish it from the surrounding black-letter body text. It's the one place in the system where a saturated color is allowed to mean something specific, rather than existing as brand decoration.

---

## 6. What's deliberately not here

- **No custom webfont.** Explained in §2 — a strategic, budget-driven choice for the primary persona, not an oversight.
- **No hero photography treatment.** The brief rules out full-bleed decorative imagery; where an image is warranted (author avatars, book covers, video thumbnails), it's treated as content, not atmosphere — fixed aspect ratios, no gradients or overlays.
- **No gradients anywhere in the system**, on principle stated in the brief ("no gradient crosses") extended consistently to buttons, cards, and backgrounds generally, not just to religious iconography.

---

## Next: Phase 2

Once this system is approved, canvases are built one surface at a time per the order in `README.md`, starting with `01-public.html` (37 screens). Each canvas is shown for review before moving to the next.

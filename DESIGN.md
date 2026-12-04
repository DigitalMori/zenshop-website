---
name: ZenShop
description: Zen-inspired Japanese glass and Shoji-partition design system for ZenShop's open-source commerce showcase.
colors:
  moss-jade: "#32c6a5"
  moss-jade-bright: "#4ad4b5"
  celadon-jade: "#0f7660"
  celadon-jade-hover: "#0a5c4b"
  deep-pine: "#071e18"
  sumi-ink: "#0b0e0d"
  sumi-deep: "#080a09"
  sumi-stone: "#121614"
  sumi-raised: "#1a1f1d"
  rice-paper: "#f2f0eb"
  river-stone: "#cbd0ca"
  ash-muted: "#939890"
  washi-paper: "#f6f4ef"
  tatami-tint: "#eeebe4"
  washi-surface: "#fbfaf7"
  washi-raised: "#e7e3da"
  washi-ink: "#191a19"
  washi-slate: "#444540"
  washi-muted: "#595a54"
  terminal-dark: "#151917"
typography:
  display:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif"
    fontSize: "clamp(36px, 4.4vw + 16px, 56px)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif"
    fontSize: "clamp(28px, 2.2vw + 14px, 36px)"
    fontWeight: 400
    lineHeight: 1.18
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: "0em"
  body:
    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  label:
    fontFamily: "ui-monospace, JetBrains Mono, DejaVu Sans Mono, Cascadia Mono, Menlo, Consolas, monospace"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.33
    letterSpacing: "0.02em"
rounded:
  xs: "4px"
  control: "8px"
  card: "10px"
  panel: "16px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "48px"
  section: "96px"
  section-lg: "120px"
components:
  button-primary:
    backgroundColor: "{colors.moss-jade}"
    textColor: "{colors.deep-pine}"
    rounded: "{rounded.control}"
    height: "44px"
    padding: "0 20px"
  button-primary-hover:
    backgroundColor: "{colors.moss-jade-bright}"
    textColor: "{colors.deep-pine}"
  button-ghost:
    backgroundColor: "{colors.sumi-stone}"
    textColor: "{colors.rice-paper}"
    rounded: "{rounded.control}"
    height: "44px"
    padding: "0 20px"
  button-ghost-hover:
    backgroundColor: "{colors.sumi-raised}"
    textColor: "{colors.rice-paper}"
  theme-toggle:
    backgroundColor: "{colors.sumi-stone}"
    textColor: "{colors.river-stone}"
    rounded: "{rounded.control}"
    size: "36px"
  glass-panel:
    backgroundColor: "{colors.sumi-stone}"
    textColor: "{colors.rice-paper}"
    rounded: "{rounded.panel}"
    padding: "32px"
  lattice-cell:
    backgroundColor: "{colors.sumi-stone}"
    textColor: "{colors.rice-paper}"
    height: "48px"
    padding: "0 16px"
---

# Design System: ZenShop

## Overview

**Creative North Star: "The Shoji Ledger"**

ZenShop's showcase borrows the quiet discipline of a Japanese merchant's counter: generous breathing room (*Ma*), fine `1px` structural partitions (*Shoji*), and warm natural neutrals that stay out of the way of real operational data. Instead of loud SaaS chrome, the interface stays calm, precise, and tactile without decoration, reserving richness for focal product instruments like the back-office ledger preview, the blue/green update sequence, and the quick-start terminal.

The system is dual-theme by design: a warm Sumi-ink dark canvas by default and an unbleached Washi-paper light canvas, switchable automatically via system preference or manually from the header without flash. Across both themes, ZenShop's moss-jade brand accent appears sparingly as a quiet signal of action or live status rather than background decoration.

**Key Characteristics:**
- Calm, unhurried typography with regular-weight (`400`) display headlines and tabular monospace metadata
- Warm Sumi-ink dark surfaces and unbleached Washi-paper light surfaces instead of cold blue-gray defaults
- Flat `1px` Shoji hairlines for everyday grids and dividers, paired with frosted glass and masked jade gradient borders on focal panels only
- Strict 4px spacing rhythm with generous vertical *Ma* (`96px` mobile, `120px` desktop) between sections
- Zero decorative clutter: no gradient text, no neon glows, no infinite marquees, and no fabricated social proof

## Colors

A warm stone-and-paper neutral ramp anchors both themes, letting ZenShop's single moss-jade accent carry clear interactive and live-status meaning.

### Primary
- **Moss Jade** (`#32c6a5`): Primary action fill (`button-primary`), live-status indicator dot, active navigation/step rail, and today's sales bar in the back-office chart.
- **Moss Jade Bright** (`#4ad4b5`): Hover state for primary buttons on dark and light surfaces.
- **Celadon Jade** (`#0f7660`): High-contrast text accent for links and active indicators on light Washi surfaces.
- **Deep Pine** (`#071e18`): Text color placed on Moss Jade button fills for >9:1 contrast.

### Neutral
- **Sumi Ink** (`#0b0e0d`): Dark-mode page canvas, paired with a barely perceptible mist wash behind frosted glass.
- **Sumi Deep** (`#080a09`): Alternating tinted band background and back-office sidebar surface in dark mode.
- **Sumi Stone** (`#121614`): Standard dark card and control surface.
- **Sumi Raised** (`#1a1f1d`): Active row, hover fill, and subtle stepped elevation in dark mode.
- **Rice Paper** (`#f2f0eb`): Primary dark-mode text, chosen over stark white to avoid harsh glare.
- **River Stone** (`#cbd0ca`): Secondary dark-mode body copy and iconography.
- **Ash Muted** (`#939890`): Dark-mode metadata, captions, and monospace labels (clears WCAG AA across dark surfaces).
- **Washi Paper** (`#f6f4ef`): Light-mode page canvas.
- **Tatami Tint** (`#eeebe4`): Alternating tinted section surface in light mode.
- **Washi Surface** (`#fbfaf7`): Light-mode card and control fill.
- **Washi Raised** (`#e7e3da`): Light-mode active and hover surface step.
- **Washi Ink** (`#191a19`): Primary light-mode ink for headings and body text.
- **Washi Slate** (`#444540`): Secondary light-mode copy.
- **Washi Muted** (`#595a54`): Light-mode captions and monospace meta.
- **Terminal Dark** (`#151917`): Always-dark bash terminal surface in `GetStarted` so CLI commands stay legible in light mode.

### Named Rules
**The One-Accent Rule.** Moss Jade (`#32c6a5`) is reserved for primary actions, active rails, today's chart highlight, and the `6px` live-status dot; icons and secondary numbers stay in neutral stone/ink roles.

**The Dual-Theme Parity Rule.** Every surface, hairline, logo wordmark, and interactive state must resolve cleanly under both `data-theme="dark"` (Sumi) and `data-theme="light"` (Washi), maintaining ≥4.5:1 text contrast and ≥3:1 focus-ring contrast.

## Typography

**Display Font:** Inter (self-hosted WOFF2, fallback `-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif`)
**Body Font:** Inter (with OpenType `cv02`, `cv03`, `cv04`, `cv11` enabled)
**Label/Mono Font:** System monospace stack (`ui-monospace, JetBrains Mono, DejaVu Sans Mono, Cascadia Mono, Menlo, Consolas, monospace`) with `tabular-nums` and `slashed-zero`

**Character:** Sculptural regular-weight headings paired with crisp tabular monospace figures create a calm ledger aesthetic that bridges merchant readability and developer precision.

### Hierarchy
- **Display** (`400`, `clamp(36px, 4.4vw + 16px, 56px)`, `1.08`, `-0.03em`): Hero headline only; left-aligned on generous open space.
- **Headline** (`400`, `clamp(28px, 2.2vw + 14px, 36px)`, `1.18`, `-0.02em`): Section titles and secondary page H1s.
- **Title** (`500`, `16px`, `1.35`, `0em`): Card, pillar, and operational step headings.
- **Body** (`400`, `16px`, `1.6`, `0em`): Standard reading copy, capped around `560px–600px` line width for comfortable scanning.
- **Label** (`400`, `12px`, `1.33`, `0.02em`, sentence case): Section eyebrows (prefixed by a `16px` hairline), step counters, order IDs, and plugin tags.

### Named Rules
**The Regular-Display Rule.** Headings never exceed weight `500` (display and section headlines stay at `400`); hierarchy comes from scale, negative space, and neutral contrast rather than heavy bolding.

**The Sentence-Case Rule.** All eyebrows, navigation items, tags, and table headers use sentence case; never apply wide-tracked all-caps labels.

## Layout

Content sits inside a centered `1152px` container with `24px` mobile gutters and `32px` desktop gutters (`>=720px`), built strictly on a `4px` spacing rhythm. Sections alternate between plain canvas and subtle tinted bands (`Sumi Deep` / `Tatami Tint`), separated by full-bleed `1px` Shoji hairlines with `96px` vertical padding on mobile and `120px` on desktop (`>=900px`).

- **Asymmetric Hero:** Two-column desktop header (`1.15fr` title left, `0.85fr` lead + actions aligned to the bottom right) above the full-width back-office preview, collapsing to a single vertical stack below `900px`.
- **Shoji Grids:** Open horizontal strips bounded by top/bottom `1px` hairlines with internal vertical dividers (`Stats`, `Updates`), and continuous `1px` hairline-gap lattices (`Integrations`) instead of scattered floating boxes.
- **Responsive Breakpoints:** `640px` (mobile navigation drawer switch), `720px` (gutter expansion and stat grid reflow), `900px` (two-column hero, architecture, and feature tour), `980px`–`1000px` (4-column operational strips and features sidebar TOC).

## Elevation & Depth

Depth uses a disciplined hybrid of **flat Shoji hairlines by default** and **frosted Japanese glass on focal panels only**. Everyday cards, lattice cells, and stat grids sit flat on `1px` borders with tonal surface steps; only the five focal instrument surfaces (scrolled header, back-office preview, feature stage frame, install terminal, and closing CTA) receive frosted glass (`backdrop-filter: blur(18px) saturate(130%)`) paired with a subtle top inner highlight and a `1px` masked moss-jade gradient border.

### Shadow Vocabulary
- **Frosted Dark Panel** (`box-shadow: 0 20px 48px rgba(4, 6, 5, 0.48), inset 0 1px 0 rgba(242, 240, 235, 0.1)`): Grounds dark frosted glass panels over the subtle Sumi mist wash.
- **Frosted Light Panel** (`box-shadow: 0 16px 36px rgba(25, 26, 25, 0.07), inset 0 1px 0 rgba(255, 255, 255, 0.8)`): Soft paper lift for light Washi frosted panels.
- **Flat Card Light** (`box-shadow: 0 1px 2px rgba(25, 26, 25, 0.04)`): Whisper-quiet grounding on light flat cards; dark flat cards use `none`.
- **Top Rim Highlight** (`box-shadow: inset 0 1px 0 rgba(242, 240, 235, 0.1)`): Tactile top edge on primary buttons and active dark rows.

### Named Rules
**The Focal-Glass Rule.** Apply frosted glass and masked gradient borders only to primary focal panels (≤1 per viewport); keep surrounding grids, lists, and secondary cards flat on `1px` hairlines so the glass feels intentional.

**The Blur-Fallback Rule.** Every frosted surface declares an opaque-enough fallback fill (`--glass-fill-strong`) outside `@supports (backdrop-filter: blur(1px))` so text remains readable in non-blur environments.

## Shapes

Corners follow crisp Japanese joinery proportions with nested radius math rather than full `999px` pills:

- **Focal Panels & Windows (`16px`):** Back-office preview, sticky feature frame, closing CTA container.
- **Cards & Lattices (`10px`):** Feature cards, architecture ledger, integration lattice frame, install terminal.
- **Controls & Buttons (`8px`):** Primary/ghost buttons, header GitHub and theme toggle buttons, active sidebar rows, mobile TOC links.
- **Micro Tags & Bar Caps (`4px`):** Feature chips, copy button, chart bar tops, focus ring corners.
- **Live Indicator (`50%` circle, `6px`):** Used exclusively for the moss-jade live-status dot (`Store live`, `Paid`, active blue/green switch step).

## Components

Components feel calm, precise, and tactile without decoration — responding with quick `200ms` surface/border shifts (`cubic-bezier(0.22, 1, 0.36, 1)`) and a subtle `0.98` press scale.

### Buttons
- **Shape:** Crisply rounded (`8px` radius), `44px` height, `0 20px` horizontal padding, `8px` icon gap.
- **Primary:** Moss Jade fill (`#32c6a5`), Deep Pine text (`#071e18`), subtle top rim highlight.
- **Hover / Focus:** Primary shifts to Moss Jade Bright (`#4ad4b5`); active press scales to `0.98`; keyboard focus shows a `2px` solid outline offset by `2px`.
- **Ghost:** Translucent glass fill with `1px` strong hairline border and primary ink; hover steps to the raised neutral surface.

### Chips
- **Style:** Small rectangular tags (`4px` radius), `4px 10px` padding, page canvas background with `1px` hairline border and secondary text (`13px`).
- **State:** Static informational tags inside feature modules; never full pills or glowing badges.

### Cards / Containers
- **Corner Style:** `10px` for standard cards/lattices, `16px` for focal frosted panels.
- **Background:** `Sumi Stone` / `Washi Surface` for flat cards; translucent frosted glass with vertical sheen gradient for focal panels.
- **Shadow Strategy:** Flat (`none` dark / `0 1px 2px` light) on standard cards; frosted elevation shadow on focal panels.
- **Border:** `1px` hairline (`8–9%` opacity) on flat cards; `1px` masked moss-jade-to-stone gradient border on focal glass panels.
- **Internal Padding:** `20px` on standard cards, `32px–56px` on focal panels.

### Navigation
- **Style:** Sticky `64px` top bar, transparent at top and transitioning to frosted glass with bottom `1px` hairline after `8px` scroll.
- **Controls:** Left-aligned adaptive wordmark (`Logo`), right-aligned `14px` regular links, frosted `36×36px` theme toggle (`ti-sun` / `ti-moon`), and GitHub button. Below `640px`, collapses into `44×44px` touch buttons and a frosted full-width drawer with `Esc` dismissal.

### Shoji Eyebrow & Live Status Dot
- **Eyebrow:** `12px` monospace label prefixed by a `16px × 1px` hairline rule (`10px` gap), grounding every section header.
- **Status Dot:** `6px` Moss Jade dot (`#32c6a5`) used strictly to denote live operational states (`Store live`, `Paid` orders, active blue/green switch).

## Do's and Don'ts

### Do:
- **Do** keep all spacing and component dimensions on the `4px` grid (`4, 8, 12, 16, 20, 24, 32, 48, 96, 120px`).
- **Do** use `font-variant-numeric: tabular-nums` and the monospace stack on all KPIs, order IDs, step numbers, and totals.
- **Do** preserve `data-theme="dark"` / `data-theme="light"` parity across tokens, borders, frosted glass fills, and the adaptive wordmark.
- **Do** pair every frosted panel with `--glass-fill-strong` fallback and a `1px` masked jade/stone gradient border.
- **Do** respect `prefers-reduced-motion: reduce` by disabling all transitions and scroll reveals cleanly.

### Don't:
- **Don't** introduce purple/blue gradients, gradient text, colored `box-shadow` glows, or `999px` pill badges.
- **Don't** use font weights above `500` on headings or wide-tracked uppercase labels.
- **Don't** apply frosted glass blur to every small card or list item; reserve it for focal panels.
- **Don't** add looping decorative animations (bobbing cards, infinite marquees, pulsing icons, or fake count-ups).
- **Don't** use raw hex codes inside components when a semantic CSS custom property exists.

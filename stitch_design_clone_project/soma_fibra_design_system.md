---
name: "Soma Fibra"
description: "High-contrast local fiber internet design system pairing crisp white editorial sections with deep obsidian hero and pricing blocks, punctuated by warm Soma Gold accents."
---

## Overview

Soma Fibra is a local fiber-optic internet provider based in Curitiba, Paraná, built on speed, transparency, and direct human support over WhatsApp. The visual language balances **Corporate / Modern** clarity with **High-Contrast / Bold** focal blocks: airy white sections ground trust metrics, city coverage, and technical explanations, while deep obsidian containers frame the hero and pricing plans with warm gold highlights.

## Colors

The palette pairs neutral alabaster surfaces with deep obsidian containers (`#141517`) and **Soma Gold** (`#F5B800`) for primary calls to action, active indicators, and key headline emphasis.

- **Soma Gold (`accent`):** Used for primary CTA buttons, highlighted headline keywords, active progress bars, and feature icon badges. Always paired with dark obsidian text (`#1B1C1E`) for >= 4.5:1 contrast.
- **Obsidian (`dark-panel`):** Used for the hero container, featured support card, and plans showcase block to create dramatic visual rhythm against white page sections.
- **Neutral Surfaces (`light`):** Clean white (`#FFFFFF`) and soft alabaster (`#F7F7F8`) keep information-dense trust cards and connectivity diagrams effortless to scan.

```yaml
colors:
  accent: "#F5B800"
  on-accent: "#1B1C1E"
  accent-hover: "#E0A800"
  dark-panel: "#141517"
  dark-panel-elevated: "#1E2024"
  dark-panel-border: "#2A2D32"
  on-dark-panel: "#FFFFFF"
  on-dark-panel-muted: "#A1A1AA"
  success: "#16A34A"
  on-success: "#272727"
  light:
    primary: "#141517"
    on-primary: "#FFFFFF"
    primary-container: "#F7F7F8"
    on-primary-container: "#1B1C1E"
    secondary: "#795900"
    on-secondary: "#FFFFFF"
    secondary-container: "#FFEFD4"
    on-secondary-container: "#402D00"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    background: "#FFFFFF"
    on-background: "#141517"
    surface: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F7F7F8"
    surface-container: "#EFEFF1"
    surface-container-high: "#E4E4E7"
    on-surface: "#141517"
    on-surface-variant: "#52525B"
    outline: "#71717A"
    outline-variant: "#E4E4E7"
  dark:
    primary: "#FABD0D"
    on-primary: "#261A00"
    primary-container: "#1E2024"
    on-primary-container: "#F4F4F5"
    secondary: "#FFD887"
    on-secondary: "#402D00"
    secondary-container: "#5B4300"
    on-secondary-container: "#FFEFD4"
    error: "#FFB4AB"
    on-error: "#690005"
    background: "#141517"
    on-background: "#F4F4F5"
    surface: "#141517"
    surface-container-lowest: "#0D0E10"
    surface-container-low: "#1A1B1E"
    surface-container: "#1E2024"
    surface-container-high: "#27292E"
    on-surface: "#F4F4F5"
    on-surface-variant: "#A1A1AA"
    outline: "#71717A"
    outline-variant: "#2A2D32"
```

## Typography

**Plus Jakarta Sans** drives display headlines, section titles, and stat figures with tight tracking and confident geometric authority. **Instrument Sans** handles body copy, navigation links, and card descriptions for crisp legibility at small sizes. **Red Hat Mono** is reserved for speed figures, step numerals, and technical badges.

```yaml
typography:
  display-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 62px
    letterSpacing: -1.5px
  display-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.75px
  headline-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 46px
    letterSpacing: -1px
  headline-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.5px
  headline-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: -0.25px
  title-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: -0.15px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 25px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 21px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Instrument Sans"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.25px
  label-sm:
    fontFamily: "Red Hat Mono"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.8px
```

## Layout & Spacing

The desktop layout uses a centered max-width container (`1200px`–`1280px`) with generous outer margins so dark rounded showcase blocks (`dark-panel`) sit cleanly within the white page canvas. A 4px/8px grid governs all internal card padding and section rhythm.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 32px
```

## Elevation & Depth

Hierarchy relies on tonal surface contrast (white vs. soft alabaster vs. deep obsidian) and crisp `1px` structural borders (`outline-variant` on light, `dark-panel-border` on dark) rather than heavy drop shadows. Media-backed plan cards use bottom-up dark scrim gradients to guarantee text legibility.

## Shapes

Modern, friendly precision: large section containers use `24px` (`xl`) rounded corners, feature and plan cards use `16px` (`lg`), icon badges use `8px` (`DEFAULT`), and primary buttons, nav pills, and status tags use full pill radii (`9999px`).

```yaml
rounded:
  sm: 6px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Interactions are crisp and immediate. Hover transitions on buttons and cards use `150ms` `ease-out` on color, opacity, and subtle `translateY(-2px)` lift without animating layout properties.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone:** Direct, local, trustworthy, and jargon-free ("real local team", "zero hidden fees", "answers on WhatsApp").
- **Capitalisation:** Sentence case for all headings, navigation items, and buttons. Uppercase `Red Hat Mono` only for tiny section eyebrows (`PLANS`, `ONE CONNECTION`, `WHERE WE ARE IN PARANÁ`).
- **Numbers:** Tabular numerals for prices (`R$ 100`), speeds (`300 Mega`, `1 Giga`), years (`2002`), and ratings (`4.6`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`

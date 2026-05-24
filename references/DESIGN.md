---
name: Refined Quiet Confidence
colors:
  surface: '#F5EDE5'
  surface-dim: '#ded9d8'
  surface-bright: '#fdf8f7'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f8f2f1'
  surface-container: '#f2edeb'
  surface-container-high: '#ece7e6'
  surface-container-highest: '#e6e1e0'
  on-surface: '#1A1614'
  on-surface-variant: '#4d4540'
  inverse-surface: '#32302f'
  inverse-on-surface: '#f5f0ee'
  outline: '#7f756f'
  outline-variant: '#d0c4bd'
  surface-tint: '#665d56'
  primary: '#16100c'
  on-primary: '#ffffff'
  primary-container: '#2c2520'
  on-primary-container: '#968b84'
  inverse-primary: '#d1c4bc'
  secondary: '#715b3e'
  on-secondary: '#ffffff'
  secondary-container: '#f9dbb7'
  on-secondary-container: '#755f42'
  tertiary: '#0e1215'
  on-tertiary: '#ffffff'
  tertiary-container: '#23272a'
  on-tertiary-container: '#8a8e92'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ede0d8'
  primary-fixed-dim: '#d1c4bc'
  on-primary-fixed: '#211a16'
  on-primary-fixed-variant: '#4e453f'
  secondary-fixed: '#fcdeba'
  secondary-fixed-dim: '#dfc29f'
  on-secondary-fixed: '#281903'
  on-secondary-fixed-variant: '#574329'
  tertiary-fixed: '#e0e3e7'
  tertiary-fixed-dim: '#c4c7cb'
  on-tertiary-fixed: '#181c1f'
  on-tertiary-fixed-variant: '#43474a'
  background: '#fdf8f7'
  on-background: '#1d1b1b'
  surface-variant: '#e6e1e0'
  bg: '#FFFBF7'
  surface-hover: '#EDE4DA'
  on-surface-dim: '#6B5E52'
  border: '#E0D6CC'
  border-subtle: '#EDE7E0'
typography:
  headline-lg:
    fontFamily: Inter
    fontSize: 34px
    fontWeight: '600'
    lineHeight: '1.15'
  headline-md:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: '600'
    lineHeight: '1.15'
  project-title:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: '500'
    lineHeight: '1.4'
  body-md:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: '400'
    lineHeight: '1.6'
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.6'
  nav-link:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '500'
    lineHeight: '1.2'
  badge:
    fontFamily: Inter
    fontSize: 10px
    fontWeight: '500'
    lineHeight: '1.0'
    letterSpacing: 0.1em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  container-max: 1024px
  edge-margin: 20px
  touch-target-min: 44px
---

# byrick.net — UI Style Description
A complete, in-depth description of the visual identity and design language used across the portfolio.
---
## Philosophy
**"Quiet confidence."** The interface is intentionally restrained — no gradients, no neon, no noise. It communicates through warm tones, generous whitespace, and precise typography. The aesthetic sits at the intersection of two design systems:
- **Material Design 3** — semantic color roles (`primary`, `surface`, `onSurface`), tonal surfaces for depth, and a defined shape system
- **Apple HIG** — 8pt spatial grid, 44pt minimum touch targets, content deference (UI recedes, content speaks), and typographic weight discipline (no light/thin weights)
The result is something that feels closer to a printed portfolio than a tech dashboard.
---
## Color Palette
A monochromatic warm palette with no pure whites, no pure blacks, and no saturated accent hues. Every color has a warm undertone anchored in brown/cream.
| Token | Hex | Role |
|---|---|---|
| `bg` | `#FFFBF7` | Page background — warm white, not sterile |
| `surface` | `#F5EDE5` | Card backgrounds, input fields, chip resting state |
| `surface-hover` | `#EDE4DA` | Hover/pressed state for surfaces, thumbnail backgrounds |
| `primary` | `#2C2520` | Warm near-black — headings, active nav, filled buttons |
| `accent` | `#8B7355` | Warm brown — links, focus rings, text selection highlight |
| `on-surface` | `#1A1614` | Primary body text — deepest warm black |
| `on-surface-dim` | `#6B5E52` | Secondary text, descriptions, metadata — muted warm gray |
| `border` | `#E0D6CC` | Active/hover borders, scrollbar thumb |
| `border-subtle` | `#EDE7E0` | Resting borders — barely visible, just enough structure |
---
## Typography
**Font:** `Inter` (400, 500, 600)
- Page title: 28px-34px, 600 weight, 1.15 leading
- Project name: 15px, 500 weight
- Body text: 14px-15px, 400 weight, 1.6 leading
- Nav links: 13px, 500 weight
- Badges: 10px, 500 weight, uppercase, wide tracking
---
## Spacing & Layout
- 8pt grid system
- Container max-width: 1024px (centered, left-aligned content)
- Padding: 20px horizontal
---
## Shape & Borders
- rounded-full: pill
- rounded-xl: 12px (thumbnails)
- rounded-lg: 8px (chips)
- rounded-md: 6px (tags)
---
## Component Patterns
- Header: Fixed, h-16, backdrop-blur on scroll
- Project Cards: No wrapper, aspect-16/10 thumbnail, oversized initial letter
- Filter Chips: Pill-shaped, 44px height

---
name: cryptic-design-system
description: Design tokens, typography, color palette, spacing, and CSS foundation for the CRYPTIC luxury jewellery storefront.
---

# CRYPTIC Design System

## Palette
- **Obsidian Black** (`--color-obsidian: #0B0A09`): Primary dark canvas and typography on light surfaces.
- **Charcoal** (`--color-charcoal: #1A1816`): Secondary dark surface.
- **Warm Ivory** (`--color-ivory: #F5F1EB`): Primary light canvas and typography on dark surfaces.
- **Alabaster** (`--color-alabaster: #FAF8F5`): Elevated light surface.
- **Champagne** (`--color-champagne: #D4C4A8`): Subtle accents, hairlines, and hover states.
- **Neutral Brown / Taupe** (`--color-taupe: #6E655D`, `--color-umber: #3D352E`): Muted metadata, captions, and borders.

## Typography
- **Display / Editorial:** `Cormorant Garamond`, serif — oversized, tight tracking (`-0.02em`), light-to-regular weights (`300`, `400`).
- **UI / Body:** `Manrope`, sans-serif — clean geometric legibility, generous tracking (`0.08em`–`0.16em`) for uppercase micro-labels.

## Rules
- Use CSS custom properties from `frontend/src/styles/tokens.css` and `frontend/src/index.css`.
- No rounded cards (`border-radius: 0`), drop shadows, or gradients.
- Maintain generous whitespace and edge-to-edge fullscreen sections.

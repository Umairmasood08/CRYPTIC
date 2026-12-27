---
name: scroll-animation
description: GSAP ScrollTrigger and Lenis smooth-scroll patterns, reduced-motion support, and cleanup rules for CRYPTIC.
---

# Scroll Animation (GSAP + Lenis)

## Stack
- **GSAP** (`gsap`) + **ScrollTrigger** (`gsap/ScrollTrigger`)
- **Lenis** (`lenis`) for smooth inertia scrolling synced with `gsap.ticker`.

## Core Patterns
- **Opposing Typography:** Oversized serif lines entering from opposite horizontal directions on scroll.
- **Editorial Reveals:** Product cards and imagery entering from left, right, or bottom with controlled opacity, translation, and subtle scale (`1.06 -> 1`).
- **Staggered Grids:** Staggered product reveals (`stagger: 0.12`) with `power3.out` or `expo.out`.
- **Pinned & Horizontal Sections:** Pinned cinematic campaign sections and horizontal collection showcases.
- **Image Masking & Parallax:** `clip-path` reveals and subtle vertical parallax on campaign photography.

## Constraints & Cleanup
- **Always** respect `window.matchMedia('(prefers-reduced-motion: reduce)')` and fall back to native scrolling / immediate visibility.
- **Always** clean up with `gsap.context()` (`ctx.revert()`) in React `useEffect` return functions.
- **Do not** use Three.js, WebGL, or floating 3D objects.

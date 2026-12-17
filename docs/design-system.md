---
name: thanhbt.cv Portfolio Design System
description: Precision software architecture sheet in Light and Dark mode with equal edges, interactive 4-layer 3D software stack, and bilingual CV download.
colors:
  paper-bg: "#f6f7f9"
  paper-bg-alt: "#edf0f4"
  paper-surface: "#ffffff"
  paper-surface-2: "#e4e9f0"
  paper-ink: "#101826"
  paper-ink-2: "#475569"
  paper-teal: "#0c6e63"
  night-bg: "#0b111b"
  night-bg-alt: "#0f1724"
  night-surface: "#131d2e"
  night-surface-2: "#1b283d"
  night-ink: "#edf2f7"
  night-ink-2: "#9eb0c7"
  night-teal: "#2dd4bf"
---

# Design System: thanhbt.cv (Bùi Trọng Thành)

## Overview

**Creative Direction: "Precision Software Sheet"**

Built around strict left/right edge alignment (`.wrap`), neutral 92% architectural surfaces, full-color authentic technology icons, an interactive 4-layer orthographic 3D stack (`StackScene.tsx`), and tactile hover micro-interactions (`-2px` card lift, `1.025` image zoom inside frames, button step/press).

## Colors

- **Light Mode**: `--bg: #f6f7f9`, `--bg-alt: #edf0f4`, `--surface: #ffffff`, `--ink: #101826`, `--ink-2: #475569`, `--accent: #0c6e63`.
- **Dark Mode**: `--bg: #0b111b`, `--bg-alt: #0f1724`, `--surface: #131d2e`, `--ink: #edf2f7`, `--ink-2: #9eb0c7`, `--accent: #2dd4bf`.
- **Zero Violet Rule**: Page chrome uses zero violet or lavender tokens; third-party brand logos retain their authentic brand colors.

## Typography

- **Display & Headings**: `Archivo` (`font-weight: 600`, `font-stretch: 104%`), self-hosted WOFF2 with Vietnamese diacritic subsets.
- **Body & Controls**: `Be Vietnam Pro` (`400–600`, `16.5px` base, `1.65` line-height), `tabular-nums` for metrics and timelines.

## Layout & Micro-interactions

- Container `.wrap`: `min(1240px, calc(100% - 2 * clamp(20px, 4.5vw, 56px)))`, shared identically across `Nav`, `Hero`, all sections, and `Footer`.
- Opaque fixed `Nav` (`68px` desktop / `60px` mobile) with `1px` bottom hairline, scroll progress indicator, `Tải CV`, and `Liên hệ`.
- Authored hero entrance (`hero-enter`) on initial load; zero scattered scroll-reveal hiding content below the fold; full `prefers-reduced-motion: reduce` support.

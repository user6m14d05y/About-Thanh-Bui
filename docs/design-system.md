---
name: thanhbt.cv Editorial Software Architecture System
description: Warm gallery stone & obsidian software architecture portfolio built with tasteskill 2.5.1 (baked WebGL shader panels, live developer UI fragments, interactive 3D stack, and bilingual A4 CV PDFs).
colors:
  light-bg: "#f3f3f0"
  light-elev: "#e9e8e3"
  light-card: "#ffffff"
  light-ink: "#0f0f0e"
  light-muted: "#62625c"
  light-accent: "#1b7f52"
  dark-bg: "#08090a"
  dark-elev: "#111215"
  dark-card: "#141518"
  dark-ink: "#f2f2ef"
  dark-muted: "#8f9198"
  dark-accent: "#4ade9b"
---

# Design System: thanhbt.cv (Bùi Trọng Thành)

## Overview

**Creative Direction: "Editorial Software Architecture" (`tasteskill 2.5.1` + `craft-floor`)**

Modeled on the restraint and craft bar of `x.ai` and `figma.com`: a warm gallery stone daylight ground (`#f3f3f0`) paired with deep obsidian dark mode (`#08090a`), solid ink primary actions, weight-500 tight-tracked typography, real WebGL shader grounds (`fx.js` baked to 2× DPR 2D canvases so WebGL contexts are immediately freed), live product UI fragments (`ui.js`: `terminal-run`, `diff-review`, `pipeline-board`), an orthographic 3D architecture stack (`StackScene.tsx`), and non-repetitive section rhythms.

## Colors

- **Light Mode**: `--bg: #f3f3f0`, `--bg-elev: #e9e8e3`, `--card: #ffffff`, `--ink: #0f0f0e`, `--muted: #62625c`, `--action: #0f0f0e`, `--accent: #1b7f52`.
- **Dark Mode**: `--bg: #08090a`, `--bg-elev: #111215`, `--card: #141518`, `--ink: #f2f2ef`, `--muted: #8f9198`, `--action: #f2f2ef`, `--accent: #4ade9b`.
- **Inverse Exhibition Band (`.ground-inverse`)**: `#0c0d10` obsidian gallery room used for `#awards` to break vertical rhythm cleanly.
- **Zero Violet Rule**: Zero violet or lavender UI tokens anywhere on the page; third-party technology logos sit on crisp light `.brand-tile` or `.chip` surfaces in their authentic brand colors.

## Typography

- **Display & Body**: Self-hosted `Be Vietnam Pro` (`font-weight: 500` for headings with `-0.03em` to `-0.036em` tracking — never heavy 700/800; `400–500` for body copy), full Vietnamese diacritic subsets.
- **Technical Metadata & Code**: Self-hosted `JetBrains Mono` (`400`, `500`) for coordinates, domains, commit SHAs, CLI output, and tabular figures.
- **Two-Sentence Run-On Headings (`.h2-runon`)**: Lead sentence in full `--ink`, run-on second sentence in `--muted`.

## Section Rhythm & Authored Moments

1. **Hero (`#home`)**: Centered editorial composition — interactive magnetic cursor-following portrait avatar (`perspective` tilt + smooth spring translation + cursor light sheen), word-by-word masked rise `<h1>`, solid ink & tonal CV actions, and unboxed hairline proof figures.
2. **Selected Work (`#projects`)**: Asymmetric `7fr / 5fr` flagship bento (`OceanSport` live storefront + `Personal Tech Blog` live `terminal-run` DB migration CLI), 3-up visual gallery (`Forum STS`, `Lan Anh Beauty`, `Predator Watch Store`), and `1px` hairline ledger (`thanhbt Camera`, `Ocean Fashion`, `TBS Mobile`).
3. **Systems & Delivery (`#systems`)**: 2-up `diff-review` (`Sepay` webhook `timingSafeEqual` patch) + animated SVG 4-layer architecture hub, followed by a wide split `pipeline-board` (`GitHub Actions` → `Docker Compose` → `Caddy TLS`).
4. **Profile & Specification (`#about`)**: Scroll-scrubbed `word-highlight` statement moment, `4:5` portrait + single-page A4 CV PDF card, and a 7-row `1px` hairline production stack ledger.
5. **Honors & Certifications (`#awards`)**: Full-bleed `.ground-inverse` dark gallery band with `16:10` documentary frames and 3 certification columns.
6. **Direct Contact & Footer (`#contact`)**: Direct `contact@thanhbt.cv` copy/download controls, inline-validated message form, and monumental edge-to-edge `thanhbt.cv` SVG wordmark close.

---
name: Thành Bùi (Bong) Portfolio
description: An architectural blueprint sheet in Light and Dark mode with an interactive 4-layer 3D software stack.
colors:
  paper-bg: "#f3f5f8"
  paper-surface: "#ffffff"
  paper-surface-2: "#e9edf2"
  paper-ink: "#0e1a2b"
  paper-ink-2: "#445266"
  paper-line: "#c9d2dd"
  paper-teal: "#0b6f66"
  night-bg: "#0a1220"
  night-surface: "#111c2e"
  night-surface-2: "#18253a"
  night-ink: "#e6edf5"
  night-ink-2: "#9aabc0"
  night-line: "#24344d"
  night-teal: "#2dd4bf"
typography:
  display:
    fontFamily: "Archivo, Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 5.2vw, 4.5rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Archivo, Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 4.6vw, 3.75rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Archivo, Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 3vw, 2.5rem)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.7
  chip:
    fontFamily: "Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1
rounded:
  sheet: "4px"
  field: "10px"
  panel: "12px"
  pill: "999px"
spacing:
  gutter: "clamp(20px, 4vw, 48px)"
  section: "clamp(88px, 12vh, 140px)"
  nav: "64px"
components:
  button-primary:
    backgroundColor: "{colors.paper-teal}"
    textColor: "{colors.paper-surface}"
    rounded: "{rounded.pill}"
    padding: "0 1.4rem"
    height: "48px"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.paper-ink}"
    rounded: "{rounded.pill}"
    padding: "0 1.4rem"
    height: "48px"
  panel:
    backgroundColor: "{colors.paper-surface}"
    textColor: "{colors.paper-ink}"
    rounded: "{rounded.panel}"
    padding: "32px"
  chip:
    backgroundColor: "{colors.paper-surface}"
    textColor: "{colors.paper-ink}"
    typography: "{typography.chip}"
    rounded: "{rounded.pill}"
    padding: "0 12px"
  field:
    backgroundColor: "{colors.paper-surface}"
    textColor: "{colors.paper-ink}"
    rounded: "{rounded.field}"
    padding: "12px 16px"
    height: "48px"
---

# Design System: Thành Bùi (Bong) Portfolio

## Overview

**Creative North Star: "Sơ đồ kiến trúc" (Software Architecture Blueprint)**

The portfolio reads like an engineering drawing sheet — calm, legible, and built around how software is actually layered and shipped. On the hero sheet (marked with A–H and 1–4 coordinate ticks), an orthographic 3D exploded diagram breaks a full-stack product into its four real layers: **Giao diện** (browser frame), **API & nghiệp vụ** (service nodes), **Dữ liệu** (database cylinders), and **Hạ tầng & CI/CD** (container blocks). Hovering, focusing, or tapping any layer highlights it in teal and lists the real projects powered by that layer.

The system ships with first-class **Light Mode** (cool drafting paper `#f3f5f8` + deep teal `#0b6f66`) and **Dark Mode** (night drafting table `#0a1220` + luminous mint-teal `#2dd4bf`), persisted in `localStorage` and applied before first paint so the screen never flashes.

**Key Characteristics:**

- Interactive orthographic 4-layer R3F 3D stack (`frameloop="demand"`, lazy-loaded) backed by an instant CSS `StillStack` first paint and no-WebGL fallback.
- Dual Light & Dark palettes with one disciplined teal accent (`--accent`) and crisp hairline borders (`--line`).
- Semi-expanded `Archivo` (`font-stretch: 112%`) for architectural display headings paired with `Be Vietnam Pro` for warm, native Vietnamese body copy.
- Browser-framed `16:9` real project screenshots (`1600×900`) grouped cleanly into Shipped/Client work, UI/UX Design, and Academic projects.

## Colors

### Light Mode (Drafting Paper)

- **Ground (`--bg`)**: `#f3f5f8`
- **Surface (`--surface` / `--surface-2`)**: `#ffffff` / `#e9edf2`
- **Ink (`--ink` / `--ink-2`)**: `#0e1a2b` / `#445266`
- **Hairline (`--line` / `--line-strong`)**: `#c9d2dd` / `#8f9db0`
- **Teal Accent (`--accent` / `--on-accent`)**: `#0b6f66` / `#ffffff`

### Dark Mode (Night Drafting Table)

- **Ground (`--bg`)**: `#0a1220`
- **Surface (`--surface` / `--surface-2`)**: `#111c2e` / `#18253a`
- **Ink (`--ink` / `--ink-2`)**: `#e6edf5` / `#9aabc0`
- **Hairline (`--line` / `--line-strong`)**: `#24344d` / `#4a6079`
- **Teal Accent (`--accent` / `--on-accent`)**: `#2dd4bf` / `#062a26`

### Named Rules

**The Single Teal Signal Rule.** Teal (`--accent`) marks only interactive focus, primary actions, active navigation indicators, live production status badges, and the currently inspected 3D architecture layer. Surfaces and dividers stay cool slate-neutral.

**The Canvas-Only Grid Rule.** The `.sheet-grid` coordinate background belongs exclusively to the Hero blueprint drawing frame (`#home`). All content sections below use clean, plain `--bg` and `--surface` planes separated by `1px` hairlines.

## Typography

- **Display & Headings (`--font-display`)**: `Archivo` variable (`400–800`, `font-stretch: 112%`), self-hosted with `vietnamese`, `latin-ext`, and `latin` WOFF2 subsets.
- **Body & Controls (`--font-body`)**: `Be Vietnam Pro` (`400–700`), self-hosted WOFF2 subsets.
- Headings use `text-wrap: balance`; paragraphs, list items, and definition descriptions (`p, dd, li`) use `text-wrap: pretty`.

## Layout

- Container `.wrap`: `min(1200px, 100% - 2 * clamp(20px, 4vw, 48px))`.
- Fixed navigation bar (`64px`) with blurred top bar and viewport-anchored mobile drawer (`#mobile-menu`).
- Desktop Hero (`>= 1024px`): `100svh` (`min 700px`, `max 1000px`) framed blueprint sheet with bottom-left title block (`40%`) and right-hand 3D stack + HTML callout cards (`60%`).
- Mobile Hero (`< 1024px`): Title block and CTAs appear first above the fold, followed by the 3D diagram and a `2×2` interactive layer selector grid.

## Components

- **3D Architecture Stack (`StackScene.tsx`)**: Four `RoundedBox` slabs with wireframe `Edges`, per-layer 3D wire primitives, vertical dashed guide lines, `ContactShadows`, damped pointer spring, and theme-reactive materials.
- **Browser Screenshot Frame (`Projects.tsx`)**: `12px` rounded frame with traffic-light header bar, hostname caption, and `16:9` lazy-loaded screenshot.
- **Panels (`.panel`)**: `1px solid var(--line)` on `var(--surface)` with `12px` radius.
- **Buttons (`.btn-primary`, `.btn-outline`)**: `48px` min-height pills with subtle `translateY(-1px)` hover lift and `2px` focus ring.
- **Fields (`.field`)**: `48px` min-height inputs (`10px` radius) with `--accent` focus border and soft `--accent-soft` halo.

## Do's and Don'ts

### Do:

- **Do** verify every color and screenshot in both Light and Dark themes.
- **Do** keep `.sheet-grid` strictly inside the Hero drawing sheet.
- **Do** lazy-load Three.js (`StackScene`) with `frameloop="demand"` and keep `StillStack` for instant first paint.
- **Do** keep all CV data and bilingual project copy centralized in `src/data/profile.ts` and `src/i18n/{vi,en}.ts`.

### Don't:

- **Don't** put `backdrop-filter` directly on `<header>` when a `position: fixed` mobile drawer lives inside it (keep `backdrop-blur` on the inner bar wrapper).
- **Don't** expose the owner's phone number; route all contact actions through `contact@thanhbt.cv`.
- **Don't** invent tech stacks, URLs, or metrics not backed by `cv about me.md` or real project screenshots.

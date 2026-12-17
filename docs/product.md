# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two equal audiences:

- Recruiters and tech leads screening a Full-stack or Backend Intern/Junior candidate; they scan in under a minute for stack breadth (Frontend, Backend, Database, DevOps/CI-CD), real shipped work, a downloadable PDF CV, and a frictionless email contact.
- Small-business or individual clients looking to commission a website (e-commerce, spa booking, community forum, custom CMS); they want visual proof of real screens and an immediate way to reach out.

## Product Purpose

Personal portfolio at `https://thanhbt.cv` of Bùi Trọng Thành (`thanhbt`), a Full-stack Web Developer studying Web Programming at FPT Polytechnic Tây Nguyên and based in Đắk Lắk (open to remote work or relocation). It presents his end-to-end engineering stack, shipped projects, UI/UX design work, academic certifications, and downloadable A4 PDF resumes (`VI`/`EN`), converting visitors into an email conversation at `contact@thanhbt.cv`.

## Positioning

One developer who builds and deploys the entire product stack: Vue/Nuxt/React UI, Laravel/Node.js/Express APIs, MySQL/Redis/MongoDB data layer, and Docker + Nginx/Caddy + GitHub Actions CI/CD delivery.

## Capabilities and Constraints

- Single-page React 19 + TypeScript + Vite + Tailwind CSS 3 app at the repository root with lazy-loaded `@react-three/fiber` + `@react-three/drei` (`three`) for the hero 3D stack.
- Full Light and Dark mode (`useTheme` + pre-paint `<head>` inline script + `localStorage` persistence).
- Bilingual Vietnamese (`VI`) and English (`EN`) support (`src/i18n/`, `LangToggle`, `?lang=en|vi` query param & `localStorage` persistence).
- Downloadable A4 PDF resumes (`public/thanhbt-cv-vi.pdf` and `public/thanhbt-cv-en.pdf`) matched to the active locale, omitting personal phone number for privacy.
- Contact form validates inline and opens Gmail compose prefilled to `contact@thanhbt.cv` alongside a one-click copy email button and `mailto:` fallback.
- All fonts (`Archivo` variable 400–800 and `Be Vietnam Pro` 400–700, including `vietnamese` WOFF2 subsets) are self-hosted in `public/fonts/`.

## Brand Commitments

- Brand handle & domain: `thanhbt` (`thanhbt.cv`); full legal name: `Bùi Trọng Thành`.
- Precision architectural sheet aesthetic in Light & Dark themes with strict equal `.wrap` left/right edges and emerald-teal signal color.

## Evidence on Hand

- Portrait: `public/images/thanhbt-portrait.jpg` (`720×720`).
- Real project screenshots (`1600×900` optimized JPEGs in `public/images/`):
  - `project-oceansport.jpg` — OceanSport sportswear e-commerce (`oceansport.pro.vn`, Laravel + Vue.js + Sepay QR).
  - `project-forum-sts.jpg` — Forum STS medical/nursing knowledge & Q&A forum.
  - `project-lan-anh-beauty.jpg` — Lan Anh Beauty spa website & online appointment booking.
  - `project-figma-predator-watch.jpg` — Predator Watch UI/UX Figma design system (persona, user flow, wireframe, desktop & iPhone 14 screens).
- Additional CV projects with live `app-frame` UI previews: `Tech Blog cá nhân` (`thanhbtdev.id.vn`, Node/Express/Nuxt/MySQL/Redis/Docker/CI-CD, #1 Google for target keyword, 32.6% CTR, 40+ weekly readers per CV), `thanhbt Camera` (`ps46198.thanhbui.click`), plus academic projects `Ocean Fashion` and `TBS Mobile`.
- Certifications & Awards: `BEES TYPE 2025` (Giải Triển Vọng, with `bees-type-2025-giai-thuong.jpg` and `bees-type-2025-tap-the.jpg`), `WEB2064` (Advanced JavaScript), `WEB1023` (Website Administration) from FPT Polytechnic.
- Socials: GitHub `user6m14d05y`, LinkedIn `user6m14d05y`, Facebook `05.thanh`, Instagram `05_thanh`, TikTok `@user6m14d05y`.

## Product Principles

- Show, don't claim: real screenshots, authentic product UI frames, real CV facts, zero fabricated metrics or unverified stacks.
- Comfortable reading day or night: cohesive Light and Dark themes with ≥4.5:1 / ≥7:1 contrast.
- Reachable in one action from every screen via `contact@thanhbt.cv` and instant PDF CV download.

## Accessibility & Inclusion

WCAG AA contrast in both Light and Dark modes, 44px+ interactive tap targets, skip-to-content keyboard navigation, inline accessible form validation, and full `prefers-reduced-motion` support.

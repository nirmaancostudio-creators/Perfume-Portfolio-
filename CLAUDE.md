# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # start Vite dev server at http://localhost:5173
npm run build      # tsc -b && vite build (TypeScript check then bundle)
npm run lint       # ESLint
npm run preview    # preview production build
```

No test suite exists in this project.

To type-check without building: `node_modules/.bin/tsc --noEmit`

## Architecture

**Stack:** Vite + React 19 + TypeScript, CSS Modules, React Router v7, GSAP + ScrollTrigger, Lenis smooth scroll.

### Routing & Shell

All 7 routes are children of `SiteShell` (`src/layouts/SiteShell.tsx`), which mounts the four global chrome components (Loader, Cursor, Nav, ScrollProgress, SceneCut) and initializes Lenis smooth scroll via `initSmoothScroll()`. The shell wraps every page via `<Outlet />`.

Routes: `/` Home, `/collection`, `/stories`, `/ritual`, `/reviews`, `/product/:slug`, `/contact`.

### Smooth Scroll + GSAP

`src/lib/smoothScroll.ts` is the single source of truth — it creates a Lenis singleton (`lerp: 0.08, duration: 1.2`), wires it to GSAP's ticker, and re-exports `gsap` and `ScrollTrigger`. **Always import GSAP and ScrollTrigger from this module**, not from `gsap` directly, to ensure the plugin is registered and Lenis is synced:

```ts
import { gsap, ScrollTrigger } from "../../lib/smoothScroll";
```

Pages that use ScrollTrigger (Collection) must clean up with `ctx.revert()` in a useEffect cleanup to avoid trigger leaks across navigations.

### Design Token System

`src/styles/tokens.css` defines all brand tokens as CSS custom properties:

- **Colors:** `--void` #020714 · `--abyss` #050A1A · `--deep` #0A1128 · `--surface` #0D1530 · `--moonsilver` #C0C8D8 · `--frost` #E8EDF5 · `--muted` #8892A4
- **Typography:** `--font-display` (Cormorant Garamond, serif) / `--font-body` (Poppins, sans-serif). Fluid scale via `clamp()` from `--type-monumental` down to `--type-functional`.
- **Glow:** `--glow-soft`, `--glow-faint`, `--glow-strong` — all use `rgba(192,200,216,…)` only. No neon colors.
- **Easing:** `--ease-spring`, `--ease-glide`, `--ease-out-quart`
- **Layout:** `--edge-pad-x` / `--edge-pad-y` (fluid clamp values for consistent page gutters)

`src/styles/reset.css` and `src/styles/global.css` are imported in `src/main.tsx` before any component styles.

### Component Library

| Component | Purpose |
|---|---|
| `Loader` | 2.4s branded entry (void→sweep→letters→flip). Gated by `sessionStorage("velour:loaded")` — skipped on repeat visits. |
| `Cursor` | Fixed `pointer-events:none` ring. RAF-tracked, 3 states (rest/approach/contact), velocity trail >400px/s. Hidden on `(pointer: coarse)`. |
| `Nav` | Hidden until first scroll gesture. Mobile: ● dot opens fullscreen overlay. |
| `ScrollProgress` | 1px right-edge rail + dot tracking `lenis.progress`. |
| `SceneCut` | `#020714` flash overlay on route change. |
| `MagneticButton` | Uses `useMagnetic` hook; accepts `tone: "solid" | "ghost"`. |
| `SilverRating` | Horizontal line-segment rating display. |
| `ErrorBoundary` | Class component for catching render errors (used to wrap Spline; Spline has since been removed from Home). |

### Custom Hooks (`src/lib/`)

- **`useProximity(ref, radius=80)`** — RAF-throttled cursor distance to an element. Returns `{ distance, isApproach, isContact }`. No-ops on touch devices.
- **`useMagnetic(ref)`** — applies `transform: translate(x,y)` toward cursor within 60px, springs back on leave.
- **`useReveal(ref)`** — IntersectionObserver stagger reveal for lines/words.

### Data Layer (`src/data/`)

Static TypeScript files — no API calls:

- **`fragrances.ts`** — `FRAGRANCES: Fragrance[]` (6 items) + `getFragrance(slug)`. Each entry has `slug`, `name`, `tagline`, `story`, `family: "him"|"her"|"unisex"`, note arrays, `price`, `image` (path under `/images/bottles/`), and `hex` (ambient tint color).
- **`reviews.ts`** — 8 review objects with `fragment` (short quote), `full`, `author`, `source`, `rating`.
- **`press.ts`** — 8 press names (Vogue, Wallpaper*, etc.).
- **`stories.ts`** — 4 chapter objects with `number`, `title`, `background` (image path), `paragraphs[]`.

### Page Patterns

Every page follows the same intro pattern: `min-height: 100vh` section with `introBg` (CSS radial gradient atmosphere), `introHorizon` (1px silver divider at bottom), `introTop` (eyebrow metadata row), and `introBottom` (large display heading).

**Collection** (`/collection`): GSAP pinned horizontal scroll — 6 panels each `100vw`, `trackRef` translated by `-(width × (total-1))` as ScrollTrigger scrubs. Drag-slider (`filterTrack`) for Him/Unisex/Her filter uses pointer capture. On mobile (`≤760px`), pin is skipped and IntersectionObserver tracks active panel.

**Stories** (`/stories`): Teleprompter effect — IntersectionObserver with `rootMargin: "-38% 0px -38% 0px"` marks paragraphs as active/past/future. CSS transitions handle opacity and translateY per state.

**Ritual** (`/ritual`): 4 `min-height: 100vh` scenes. SVG ring `stroke-dashoffset` animates to 0 when `data-active="true"`. Words are `inline-block` spans with staggered `transitionDelay`.

**Product** (`/product/:slug`): Orbiting scent notes via CSS `animation: orbit 60s linear infinite` on three ring divs. ArcSlider is an SVG quadratic bezier with pointer-capture drag. Cart sidebar slides in from right via `transform: translateX(100%)`.

**Contact** (`/contact`): Formspree integration via `VITE_FORMSPREE_ID` env var. Falls back to `console.info` in dev when the var is unset.

### Anti-patterns to avoid

- No `#FFFFFF` or white anywhere in CSS — use `--frost` or `--moonsilver`
- No `text-align: center` on section headings
- No auto-rotation on any animated element
- No neon glow colors — only `rgba(192,200,216,…)` shadows
- No star ratings (★) — use `SilverRating` component
- Glow box-shadows must use the `--glow-*` tokens, not arbitrary values

### Environment

`VITE_FORMSPREE_ID` — Formspree endpoint ID. Contact form submits to `https://formspree.io/f/${id}`. Unset in dev = console fallback.

Bottle images: `public/images/bottles/{slug}.jpg`. Editorial backgrounds: `public/images/editorial/`.

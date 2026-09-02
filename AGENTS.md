# AGENTS.md

Portfolio personal (Juan Carlos Vega). React 19 + Vite 8 + TypeScript (strict) + Tailwind CSS 4 + framer-motion + three (@react-three/fiber, drei).

## Commands

- `npm run build` — the only verification step: `tsc && vite build`. There are **no** test, lint, or format scripts; don't invent or run them.
- `npm run dev` / `npm run preview` for local runs.

## TypeScript quirks (strict config)

- `verbatimModuleSyntax` is on: type-only imports must use `import type { ... }` (e.g. `import type { Mesh } from "three"`).
- `noUnusedLocals`/`noUnusedParameters` are on: remove unused imports/vars or the build fails.
- `types: ["vite/client"]` gives typed PNG imports.

## Tailwind 4 (no tailwind.config.js)

- Theme tokens (colors, fonts) live in the `@theme` block of `src/index.css`. Add new palette colors/fonts there. Palette: cream/sand/bone, ink/espresso/clay/fog, terracotta/gold.
- Tailwind is wired via the `@tailwindcss/vite` plugin in `vite.config.ts`.

## i18n convention

- All visible text lives in `src/i18n/translations.ts`; components read it via `useLanguage()` → `t`. Every string needs both `es` and `en` keys in sync, or the language toggle breaks silently.
- Navbar `SECTIONS` ids must match real element ids. Hero section id is `inicio` (nav item "Inicio"/"Home").

## Layout / scroll gotchas

- The fixed nav is `h-16` (64px) mobile and `sm:h-[72px]` desktop. `html { scroll-padding-top: 1.5rem }` + section paddings `pt-10 sm:pt-12` are tuned so section titles land right under the nav when jumping from nav links. Changing nav height or paddings without re-checking this breaks anchor landing.

## 3D skills network

- `src/components/SkillsNetwork.tsx` is lazy-loaded (`React.lazy` in `Skills.tsx`). A Vite "chunk larger than 500 kB" warning on `SkillsNetwork-*.js` is expected and harmless.
- drei `Text` has no `transparent`/`opacity` props — use `fillOpacity`. To make text face the camera, wrap in `<Billboard>` (drei).
- Skill hover hints are per-node strings in `SKILL_HINTS` (`Skills.tsx`), keyed by the localized label (mindset has both ES and EN label keys). Hovered card shows `hoveredNode.hint`; the network canvas stretches node X positions by viewport aspect (see `stretch` in `SkillsNetwork.tsx`).

## QR3DTree

- `src/components/QR3DTree/QR3DTree.tsx` renders a 3D tree with QR-code leaf nodes (`qrcode` lib for generation, `gsap` for camera animation). Has its own `QR3DTree.css`. Uses raw `three`/`@react-three/fiber` directly (no drei here).

## Projects

- Images live in `src/assets/*.png`, imported in `src/data/projects.ts` (`image` field), rendered at natural aspect (never crop: no fixed 16:9 / `object-cover`).

## Deploy / git

- Deploy target is Vercel (repo `ju4n0ff/Portfolio-web`). No `vercel.json` needed: Vite is auto-detected (build `npm run build`, output `dist`). Dashboard import from GitHub auto-deploys on push to `main`.
- Remote branch is `main`; local default branch is `main`. Keep it that way when pushing.
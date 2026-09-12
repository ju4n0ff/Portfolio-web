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

## Dark mode

- Custom palette colors (`cream`, `bone`, `sand`, `ink`, `espresso`, `clay`, `fog`, `terracotta`, `gold`, `line`, `line-strong`) are CSS custom properties (`--palette-*`) that override in `.dark`. All Tailwind classes like `text-ink`, `bg-cream`, `border-line` adapt automatically.
- Inline styles in components (e.g. `SkillTree.tsx`) must use `var(--palette-*)` instead of hardcoded hex colors to support dark mode.
- The shadcn variables (`--background`, `--foreground`, etc.) are also overridden in `.dark`.

## i18n convention

- All visible text lives in `src/i18n/translations.ts`; components read it via `useLanguage()` → `t`. Every string needs both `es` and `en` keys in sync, or the language toggle breaks silently.
- Navbar `SECTIONS` ids must match real element ids. Hero section id is `inicio` (nav item "Inicio"/"Home").

## Layout / scroll gotchas

- Mobile nav is `h-20` (80px); desktop nav is a floating pill dock (no fixed full-width height). `html { scroll-padding-top: 5.5rem }` + section paddings `pt-10 sm:pt-12` are tuned so section titles land right under the nav when jumping from nav links. Changing nav height or paddings without re-checking this breaks anchor landing.

## Terminal

- `src/components/Terminal.tsx` is a self-contained dark UI (hardcoded `#1a1714` bg, `white/*` text). It intentionally stays dark in both light and dark modes — don't use palette tokens here.

## Skills section

- `src/components/Skills.tsx` renders an icon cloud (uses `IconCloud` from `src/components/ui/icon-cloud.tsx`).
- `src/components/SkillTree.tsx` renders a 2D animated SVG skill tree with framer-motion. Not 3D.
- Skills data lives in the same `Skills.tsx` file (`SKILLS`, `SKILL_LABELS` records). Category structure and hints are in `SkillTree.tsx` (`CATEGORIES` record).

## QR3DTree

- `src/components/QR3DTree/QR3DTree.tsx` renders a 3D tree with QR-code leaf nodes (`qrcode` lib for generation). Has its own `QR3DTree.css`. Uses raw `three`/`@react-three/fiber` directly — this is the only component in the repo that uses three.js.
- `@react-three/drei` is in `package.json` but is **not imported anywhere** in the source code (legacy dep).

## Projects

- Images live in `src/assets/*.png`, imported in `src/data/projects.ts` (`image` field), rendered at natural aspect (never crop: no fixed 16:9 / `object-cover`).

## Deploy / git

- Deploy target is Vercel (repo `ju4n0ff/Portfolio-web`). No `vercel.json` needed: Vite is auto-detected (build `npm run build`, output `dist`). Dashboard import from GitHub auto-deploys on push to `main`.
- Remote branch is `main`; local default branch is `main`. Keep it that way when pushing.
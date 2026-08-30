# Dhivyadharan M V — Portfolio

A cinematic, motion-led personal portfolio for Dhivyadharan M V (AI & Data
Science Engineer), built with React, Vite, TypeScript, GSAP + ScrollTrigger,
Lenis smooth scrolling and React Three Fiber.

## Stack

- React 19 + TypeScript
- Vite 8
- React Router DOM (client-side routing)
- GSAP + ScrollTrigger (scroll-driven motion)
- Lenis (smooth scrolling, disabled under `prefers-reduced-motion`)
- React Three Fiber / Three.js (the hero's animated AI core)

## Run locally

```bash
npm install
npm run dev       # start the dev server (http://localhost:5173)
```

## Production build

```bash
npm run build      # type-checks with tsc, then builds to /dist
npm run preview    # serve the production build locally to verify it
```

## Project structure

```
src/
  components/     Reusable UI: nav, loader, hero, marquees, cards, tabs...
  pages/          Home.tsx and ProjectDetail.tsx (data-driven)
  data/           projects.ts, skills.ts — single source of truth for content
  hooks/          useLenis, useReducedMotion, useGsapContext
  styles/         globals.css (design tokens + reset), responsive.css
```

## Routes

- `/` — the full one-page experience (hero, about, work, capabilities,
  toolbox, journey, contact)
- `/projects/groundwater-explorer`
- `/projects/secure-data-wiping`
- `/projects/llm-personal-assistant`

## Notes

- All motion respects `prefers-reduced-motion`: Lenis, the loader, hero
  parallax and marquees fall back to static/instant behaviour.
- The 3D AI core lazy-loads (code-split) so the initial bundle stays light,
  and pauses its render loop when the browser tab is hidden.
- Content (projects, skills, journey, contact details) lives in
  `src/data/*.ts` — edit there to update copy without touching components.

# Portfolio — Taha El Marzouki

Interactive 3D portfolio for an AI & Data Engineer. The background is a WebGL
particle system representing documents flowing through an AI pipeline —
**raw scatter → converging processed stream → ordered decision lanes** — the
same story the projects tell.

**Live:** https://taha1243.github.io/portfolio-website/

## Architecture

```
index.html                 entry, fonts, meta
src/
├── main.jsx               React root
├── App.jsx                shell: background → nav → sections
├── index.css              Tailwind v4 theme tokens + animations
├── data/projects.js       all content (projects, links, stack) in one place
├── hooks/
│   └── useReducedMotion.js   prefers-reduced-motion + WebGL detection
├── three/
│   └── DataFlow.jsx       R3F canvas — shader-driven particle pipeline
└── components/
    ├── Nav / Hero / Stack / Contact / Footer
    ├── Projects.jsx / Wip.jsx        section grids + modal state
    ├── ProjectCard.jsx               3D tilt card (pointer-tracked)
    └── ProjectModal.jsx              problem/solution detail dialog
```

## Key engineering decisions

- **All particle motion lives in the vertex shader.** Per-particle attributes
  (phase, speed, scatter seeds) are generated once; per frame the CPU updates a
  single time uniform. ~5.5k particles render in one draw call.
- **3D is progressive enhancement, not a requirement.** The WebGL bundle is a
  separate lazy-loaded chunk; content renders first. No WebGL or
  `prefers-reduced-motion` → static gradient fallback, tilt and entrance
  animations disabled. The page is fully readable, navigable, and indexable
  as plain DOM.
- **Project cards are DOM with 3D transforms, not WebGL panels.** Text stays
  selectable, links stay links, screen readers and keyboards work
  (cards are focusable, Enter/Space opens the detail dialog). Recruiters skim;
  WebGL text panels would cost readability for no signal.
- **Content is data** (`src/data/projects.js`) — adding a project is one object,
  no JSX edits.

## Stack

React 19 · Three.js · React Three Fiber · Tailwind CSS v4 · Vite

## Quickstart

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build → dist/
```

Deployed to GitHub Pages by `.github/workflows/deploy.yml` on push to `main`
(repo Settings → Pages → Source: **GitHub Actions**).

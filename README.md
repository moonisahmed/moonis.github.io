# Moonis Ahmed — Portfolio

My personal portfolio site: [moonisahmed.com](https://moonisahmed.com)

A single-page React app with a playable Three.js easter egg, deployed to GitHub Pages on every push to `main`.

## Highlights

- **Content as data** — all copy (bio, work history, skills, projects) lives in `src/data/portfolio.json` and is validated at startup (`src/types/portfolio.ts`)
- **Dark/light theme** — follows the system preference, toggleable, persisted to `localStorage`
- **Accessibility** — skip link, ARIA landmarks and labels, `:focus-visible` styles, `prefers-reduced-motion` support
- **Error boundary** with a friendly reload fallback
- **Interactive resume** (`/interactive-resume`) — a Mario-style "CAREER 1-1" built with Three.js as a standalone static page: work-history pipes, skill `?` blocks and project signposts double as resume content. Keyboard and touch controls, chiptune audio, night mode

## Stack

React 18 · TypeScript (strict) · Vite 5 · react-icons · plain CSS with custom properties · Three.js (CDN, easter egg only)

## Local development

```bash
npm install
npm run dev        # dev server
npm run build      # type-check + production build → dist/
npm run preview    # serve the production build
npm run lint       # ESLint
```

CI builds on Node 20.

## Structure

```
src/
  components/   Navbar, Hero, About, Work, Projects, Contact, Footer, ErrorBoundary
  data/         portfolio.json — the single source of truth for site content
  hooks/        useInView — scroll-triggered animations
  styles/       global.css — theming, layout, dark mode
  types/        interfaces + runtime validation for portfolio.json
  utils/        skillIcons — tech-name to icon mapping
public/
  interactive-resume/   standalone Three.js game, no build step
  projects/             project logos
.github/workflows/deploy.yml
```

> **Note:** the interactive resume keeps its own copy of the resume data (the `R` object in `public/interactive-resume/index.html`). When editing `portfolio.json`, mirror the changes there.

## Deployment

Pushes to `main` run `.github/workflows/deploy.yml`: `npm ci` → `npm run build` → upload `dist/` to GitHub Pages. The custom domain is set via `public/CNAME`, and everything in `public/` (the interactive resume, `404.html`, logos) is copied into the build verbatim.
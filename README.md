# Portfolio

Static portfolio built with [Astro](https://astro.build). No UI framework: the build outputs plain HTML, CSS and one small script (the scroll tour).

## Commands

| Command | Action |
| :-- | :-- |
| `npm install` | Install dependencies |
| `npm run dev` | Dev server at `localhost:4321` |
| `npm run build` | Build to `dist/` |
| `npm run preview` | Preview the build |

## Where things live

- `src/data/portfolio.ts`: all content (contests, jobs, projects, learning, timeline). The hero, the tour and the full list all read from here.
- `src/pages/index.astro`: the page.
- `src/styles/global.css`, `src/scripts/main.js`: styles and the tour animation.
- `public/`: fonts and favicon.

Deploy `dist/` to any static host (Cloudflare Workers static assets, Netlify, GitHub Pages).

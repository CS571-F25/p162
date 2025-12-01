# FitFlow – Daily Wellness Tracker

FitFlow helps users build healthier routines by logging exercise, hydration, and meditation. It includes goal setting, streaks, charts, and a11y-first design.

## Getting Started

1) Install dependencies:

```bash
npm i
```

2) Run locally:

```bash
npm run dev
```

3) Build for GitHub Pages (outputs to `docs/`):

```bash
npm run build
```

## Deployment (GitHub Pages)

- Ensure the repo name is `p162` and publish via GitHub Pages with source set to `docs/`.
- Vite base is configured to `/p162/` and uses `HashRouter` for reliable routing on Pages.
- Live URL: `https://<your-github-username>.github.io/p162/`

## Tech

- React + Vite
- React Router (hash-based)
- React Bootstrap
- Chart.js via react-chartjs-2
- LocalStorage persistence

## Accessibility

- Logical heading order (no skipped levels within pages)
- All inputs have associated labels and help text where needed
- Keyboard navigable forms and controls
- Color contrast via Bootstrap theming (light/dark) targeting WCAG AA

## Project Structure (high level)

- `src/components/` reusable UI (navbar, forms, charts, etc.)
- `src/pages/` route pages: Dashboard, Log, Goals, Settings
- `src/utils/storage.js` localStorage helpers
- `src/context/ThemeContext.jsx` theme provider (light/dark)

## Features Checklist

- Navbar with primary navigation
- 4 pages with routing
- 12+ components used across pages
- Goal cards, streak badge, progress summary
- Hydration, exercise, meditation logging forms
- Progress charts
- Theme toggle (light/dark)
- Personalized hero, stats grid, focus card, wellness tips
- Activity filters with CSV export and data reset tools
- Profile + notification preferences with persistent settings


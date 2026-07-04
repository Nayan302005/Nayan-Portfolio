# Nayan Dave — Data Analyst Portfolio

A premium, animated portfolio built with React, TypeScript, Tailwind CSS and Framer Motion.

## Stack

- React 18 + Vite
- TypeScript
- Tailwind CSS (custom design tokens in `tailwind.config.js`)
- Framer Motion
- lucide-react + react-icons

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview
```

Output goes to `dist/`, ready to deploy to Vercel, Netlify, GitHub Pages, etc.

## Before you ship it

1. **Resume** — replace `public/RESUME_PLACEHOLDER.txt` with your real file saved as `public/resume.pdf`.
2. **Contact links** — update `email`, `linkedin`, `github`, `githubUsername` in `src/data/content.ts`.
3. **GitHub repos widget** — pulls live from `https://api.github.com/users/<githubUsername>/repos`; set the correct username or it fails silently (the section just hides).
4. **Contact form** — the form currently only shows a confirmation state. Wire the `handleSubmit` function in `src/components/Contact.tsx` to a service like Formspree, Resend, or your own API route.
5. **OG image** — add `public/og-cover.png` (1200×630) for nice link previews on LinkedIn/Twitter.
6. **Project links** — swap the placeholder GitHub URLs in `src/data/content.ts` for your real repos, and add a `demo` URL to any project with a live deploy.

## Project structure

```
src/
  components/     Reusable and section-level components
  data/           All copy, project/skill/timeline data — edit here first
  hooks/          Theme provider, active-section observer
  index.css       Design tokens, base styles, custom cursor
  App.tsx         Section composition
```

## Design system

Colors, radii, shadows and animation keyframes live in `tailwind.config.js`.
Primary palette: `#0891B2` (primary) / `#06B6D4` (accent) on a `#F8FAFC` surface,
with a matching dark-mode surface. Headline/body font is Inter; tags, timestamps
and code-flavored labels use JetBrains Mono to underline the "data" identity.

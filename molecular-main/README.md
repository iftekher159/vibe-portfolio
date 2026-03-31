# Portfolio Website (Astro + Tailwind)

Minimal 3-page personal portfolio:

- Home
- About
- Projects

Includes a reusable email capture CTA UI (frontend only, no backend integration yet).

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Add your portrait photo

Your homepage portrait area is already centered and ready.

1. Put your image in `public/images/portrait/`
2. Name it `portrait.jpg`
3. In `src/pages/index.astro`, change:
   - `/images/portrait/portrait-placeholder.svg`
   - to `/images/portrait/portrait.jpg`

Tip: use a square image (for example, 1200x1200) for best results.

## Edit content quickly

- Site-wide identity and links: `src/data/site.ts`
- Project list data: `src/data/projects.ts`
- Main pages: `src/pages/index.astro`, `src/pages/about.astro`, `src/pages/projects.astro`

## Deploy to Cloudflare Pages

This project is static and deploys directly to Cloudflare Pages.

Use these settings:

- Framework preset: `Astro`
- Build command: `npm run build`
- Build output directory: `dist`
- Node.js version: `22` (or higher)

Then connect your Git repo to Cloudflare Pages and deploy.

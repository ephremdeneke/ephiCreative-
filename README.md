# ephiCreative — Video Editor & Motion Designer Portfolio

Built with **React** and **Vite**, matching the layout, dark/light theme system, interactive Color Grading Lab, 3D circular showreel modal, and video-first showcase structure.

## Quick Start

```bash
npm install
npm run dev
```

## Customize Your Portfolio

All copy, links, showreel details, project cards, Color Grading Lab looks, software stack, and contact details live in:

- `src/data/portfolioData.js`

### Videos
The real clips in `public/videos/` are already wired up in `src/data/portfolioData.js`:
- **Hero banner / showreel**: `/videos/main.mp4`
- **Short-form**: `client2 final.mp4`, `tour.mp4`, `tiktokPromo.mp4`, `hair transplant.mp4`
- **Motion design**: `main.mp4`, `Light text animation.mp4`, `Youtube log.mp4`

Cards automatically play muted previews on hover and full audio inside the Project Viewer & 3D Showreel Ring. To swap in new clips, place them in `public/videos/` and update `videoUrl` (URL-encode spaces as `%20`, e.g. `/videos/your%20clip.mp4`). You can also set `youtubeId: 'YOUR_VIDEO_ID'` on a project to embed YouTube instead.

## Production Build

```bash
npm run build
npm run preview
```

## Deploy to Vercel

The repo ships with a [`vercel.json`](./vercel.json) that pins the build settings and SPA routing, so no dashboard tweaking is required.

### Option A — Git integration (recommended)

1. Import the GitHub repo at [vercel.com/new](https://vercel.com/new).
2. Vercel auto-detects **Vite**: build `npm run build`, output `dist`, install `npm install`.
3. Every push to `main` triggers a production deploy; other branches get preview URLs.

### Option B — Vercel CLI

```bash
npm i -g vercel
vercel          # preview deployment
vercel --prod   # production deployment
```

### Notes

- `vercel.json` rewrites all non-API paths to `index.html` so client-side routing works on refresh/deep links.
- Hashed files in `/assets` are served with a 1-year immutable cache; all responses get basic security headers.
- Video assets in `public/videos/` ship as-is. `client2 final.mp4` is ~80 MB, which is under Vercel's 100 MB per-file limit but slow on first load — consider compressing to H.264 at a lower bitrate or hosting large clips on a CDN/bucket and pointing `videoUrl` at that URL.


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
```

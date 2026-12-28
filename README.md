# q3son.github.io

My portfolio, in [English](https://q3son.github.io/) and [Spanish](https://q3son.github.io/es/). A static site built with Astro.

The cover is a factory cell rendered in Blender: one layer as it looks, one as the controller sees it, and a line you can drag between them.

- `src/content/site.json` holds the facts in both languages; `about.ts` and `featured.ts` add the short lines.
- `public/demos/` has the full control panel of the cell and the TicketStorm visualizer.
- `build.py` is the generator of the previous version, kept until the new one is live.

```bash
npm ci
npm run dev
npm run build && npm run preview
```

Deployment: GitHub Actions on every push to `main` (the repository's Pages source must be set to "GitHub Actions"). Typeface: Archivo (SIL OFL).

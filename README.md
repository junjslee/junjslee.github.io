# junjslee.github.io

Junseong Lee’s interactive lab and full profile. Next.js 15 builds a static site for GitHub Pages.

## Run locally

Use Node.js 20+ and npm.

```sh
npm ci
npm run dev -- --hostname 127.0.0.1 --port 3002
```

Open [the lab](http://127.0.0.1:3002/) or [Reading view](http://127.0.0.1:3002/?view=profile). Both support `#research`, `#experience`, `#projects`, `#presentations`, `#education` and `#off-the-clock`. The previous `?view=academic` link still works. The reading view keeps all six sections and the switch back to the lab at the top.

## Check the static export

```sh
npm run lint && npm run build
npx tsc --noEmit
node --test tests/export.test.mjs
python3 -m http.server 3001 --bind 127.0.0.1 -d out
```

Visit [the export](http://127.0.0.1:3001/) before publishing. The [Pages workflow](.github/workflows/nextjs.yml) deploys pushes to `main`.

## Update content

Edit the typed files in `src/data/` for the profile, research, projects and mixes. The academic and industry PDFs live in `public/documents/`. Keep the legacy `Resume.pdf` URL available for existing bookmarks.

The animated loops live under `public/images/wallpaper/`. The matching stills in `public/images/lab/` serve Reading view and visitors who prefer reduced motion. Keep both sets aligned at 16:9. Each build replaces `out/`.

## Typography

The site serves [Newsreader](https://fonts.google.com/specimen/Newsreader), [Schibsted Grotesk](https://fonts.google.com/specimen/Schibsted+Grotesk) and [Departure Mono](https://github.com/rektdeckard/departure-mono) locally. The fonts and their SIL Open Font Licenses are in `public/fonts/`.

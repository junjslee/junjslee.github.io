<!-- status: live · reviewed_as_of: 2026-12-12 -->
# Run context

## Build and preview

The local checkout uses Node 20.14.0, npm 10.7.0, Next.js 15.1.6 and TypeScript 5.7.3. On a fresh checkout, run `npm ci`. For development run `npm run dev -- --hostname 127.0.0.1 --port 3002`.

```sh
npm run lint && npm run build
npx tsc --noEmit
node --test tests/export.test.mjs
/Users/junlee/miniconda3/bin/python -m http.server 3001 --bind 127.0.0.1 -d out
```

Use Conda base at `/Users/junlee/miniconda3` for local Python-backed agent-os work. The preview command serves [the export](http://127.0.0.1:3001/) until stopped. Reuse an existing preview if port 3001 is occupied by this checkout.

## Static assets and deployment

- `next.config.js` enables static export and trailing slashes. Each build replaces `out/`. Keep the deployable GIFs and stills in `public/images/wallpaper/` and `public/images/lab/`. The original JPEGs were preserved in `.omx/state/interactive-lab/wallpaper/` on this machine.
- Fonts, PDFs and images ship with the export. The site uses no server-side API keys. The legacy `public/documents/Resume.pdf` matches the academic PDF.
- [GitHub Actions](../.github/workflows/nextjs.yml) runs on every push to `main`, including documentation changes. It installs with npm, builds with Next.js and publishes `out/` to Pages.
- For UI work, check the exported site in a real browser, including console errors and failed requests. Browser scripts in local OMX state depend on machine-specific tooling. The tracked export tests use Node’s built-in test runner.

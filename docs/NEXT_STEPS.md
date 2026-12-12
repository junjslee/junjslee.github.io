<!-- status: live · reviewed_as_of: 2026-12-12 · REPLACE-form handoff -->
# Next steps

The Interactive Lab shipped in `cd27ca9`. The portrait and marker follow-up is on `codex/lab-details`. The Pages workflow publishes changes to `main`. Check the matching workflow run and the public site after each push.

- Start at `/` for the room or `/?view=profile` for Full Profile. The old `/?view=academic` URL still works. Section hashes work in both views. The four lab objects and six tabs share the same content. Experience is on the avatar and Off the Clock is on the DJ deck.
- Edit `src/data/` to update the profile, research, projects and mixes. Keep the two named PDFs in `public/documents/` and the older `Resume.pdf` bookmark compatible.
- The GIFs and WebP stills live in `public/images/`. The original local JPEGs were backed up in `.omx/state/interactive-lab/wallpaper/` before building. Future builds will clear any extra files in `out/`.
- Run `npm run lint && npm run build`, `npx tsc --noEmit` and `node --test tests/export.test.mjs`. Verify the room and both index routes after publishing.
- The lab follows local 06:00 and 18:00 boundaries and has no in-page audio player. Keep new portrait exports free of camera location data. The old images are in archive/images.

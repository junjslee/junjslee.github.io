<!-- status: live · reviewed_as_of: 2026-12-12 · REPLACE-form handoff -->
# Next steps

The portfolio is live on [GitHub Pages](https://junjslee.github.io/). The last application change was `d5a1c4e`. [Run 48950834441](https://github.com/junjslee/junjslee.github.io/actions/runs/48950834441) succeeded. No feature work or branch merges are pending.

## Resume here

```sh
git status --short --branch
git branch -avv
git log -1 --oneline -- src public
```

Check [requirements](REQUIREMENTS.md) before editing. Update content in `src/data/`, shared sections in `src/components/PortfolioContent.tsx` and view switching in `src/components/Lab.tsx`. See [run context](RUN_CONTEXT.md) for export and preview commands.

## Boundaries and verification

- [Reading view](https://junjslee.github.io/?view=profile) and the lab share six sections. Keep the original `?view=academic` alias. Check the second research article in both directions and the Education link on tall screens after navigation changes.
- The latest live check covered both views, the 06:00 and 18:00 boundaries, 17 routes and assets, and four retired image paths. Seven static tests passed. Physical phone behavior and existing home-screen icon caches were not independently verified.
- Leave the existing local `.episteme/reasoning-surface.json` edit and untracked `.omx/` files separate from site commits. The latter contains original wallpaper backups and machine-specific browser checks. Neither is needed for a fresh build.

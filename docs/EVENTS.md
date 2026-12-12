<!-- status: live · reviewed_as_of: 2026-12-12 · append-only history index, one row per handoff -->
# Events

Append-only session ledger. Exactly one row per handoff.

| Event | Date | What | Refs |
|---|---|---|---|
| E1 | 2026-07-11 | Boot fade + motion polish; episteme copy → kernel/epistemekernel.com; MGH/Harvard LMIC experience activated; build+lint clean | docs/PROGRESS.md, docs/NEXT_STEPS.md |
| E2 | 2026-07-11 | Dates future-proofed (LMIC Summer 2026; MONET/Asan previous); pushed d11be56..014d272; Actions 29159260854 success; live site verified | docs/NEXT_STEPS.md, docs/PROGRESS.md |
| E3 | 2026-09-22 | Design + content refresh on `feat/design-refresh`: CSS token layer, explorer 3-column with nested scroll removed, xp.css 80px-heading root cause fixed on SEO pages, fake boot screen replaced with a content-carrying shim (`/` 1→674 crawlable chars), resume/experience/BiomeTrail/architecture figures added, Minesweeper removed, Writing archived from UI; build+lint clean, not deployed | docs/PROGRESS.md, docs/NEXT_STEPS.md |
| E4 | 2026-09-22 | Deployed the design + content refresh: pushed `8e289e2..0441196`, Actions run `35692523975` success, live site serving `css/e04c3c24b311d9c0.css` with 674 crawlable chars on `/`; docs swept and lifecycle markers added to all 6 tracked docs | docs/NEXT_STEPS.md, docs/PROGRESS.md |
| E5 | 2026-09-22 | Removed cmd.exe and the orphaned BSoD, deleted the unreferenced 8.7MB wallpaper (export 12MB→3.8MB), added a mobile title-bar close control that reveals the wallpaper, fitted the mobile wallpaper with `contain`, and fixed the viewport clamp persisting shrunken window sizes; deployed `72f19d9`, run `35756174292` success | docs/NEXT_STEPS.md, docs/PROGRESS.md |
| E6 | 2026-09-22 | Audit-driven fixes: contact form no longer claims a broken sender (EmailJS dropped, mailto is the stated design, dead toolbar buttons disabled), added `lang="en"` via `_document.tsx` and an XP-dialog 404, fully retired Writing with the post preserved at `archive/writing/post-1.md`, and converted wallpapers to lossless animated WebP (995KB→181KB, export 3.8MB→2.9MB); deployed `d145bf3`, run `35758293295` success | docs/NEXT_STEPS.md, docs/PROGRESS.md |
| E7 | 2026-09-22 | Handoff + docs sweep: corrected `README.md`, whose Contact Form section still documented the three deleted `NEXT_PUBLIC_EMAILJS_*` variables; dropped two PLAN risks resolved the same day; re-verified `docs/*.md` claims against `package.json`, the export tree and the live site rather than date-bumping | docs/NEXT_STEPS.md, docs/PROGRESS.md, README.md |
| E8 | 2026-10-21 | Neonatal study published in npj Digital Medicine (Open Sandbox → Open Publication via DOI, `ResearchEntry.doi` → ScholarlyArticle), BiomeTrail private-beta note dropped, `Resume.pdf` replaced, explorer rows sized by container units with full titles; deployed `8d841ac`, run `39679464767` success | docs/NEXT_STEPS.md, docs/PROGRESS.md |
| E9 | 2026-11-17 | Added the SEØNG YouTube shortcut and DJ hobby entry, kept desktop shortcuts clear of the About window, and verified desktop and mobile Chrome launch paths | docs/PROGRESS.md, docs/NEXT_STEPS.md |
| E10 | 2026-11-18 | Added both SEØNG mix thumbnails, switched to the permanent channel URL, limited wallpapers to evening and Totoro, linked both NeurIPS listings, corrected the npj badge, and refreshed the academic resume | docs/PROGRESS.md, docs/NEXT_STEPS.md |
| E11 | 2026-12-12 | Replaced the XP shell with the animated lab, drawer and Academic View. Added the two résumé choices, direct Scholar profile, shared content and static export tests. | docs/PROGRESS.md, docs/NEXT_STEPS.md |
| E12 | 2026-12-12 | Renamed Academic View to Full Profile, aligned six sections, separated poster presentations and grouped education with selected recognitions. | docs/PROGRESS.md, docs/NEXT_STEPS.md |
| E13 | 2026-12-12 | Removed hover teasers, rewrote the portfolio in first person, added self-hosted typography and prepared the Interactive Lab release. | docs/PROGRESS.md, docs/NEXT_STEPS.md |
| E14 | 2026-12-12 | Switched to pixel arrows, a silent local-time lab, the Devil’s Lake portrait and print styling for Full Profile. | docs/PROGRESS.md, docs/NEXT_STEPS.md |
| E15 | 2026-12-12 | Removed the manual light switch, aligned profile and research copy with LinkedIn, and enlarged the portrait in both views. | docs/PROGRESS.md, docs/NEXT_STEPS.md |
| E16 | 2026-12-12 | Rewrote the personal introduction, reframed the hiking photo, removed enlargement and retired face icons on all routes. | docs/PROGRESS.md, docs/NEXT_STEPS.md |
| E17 | 2026-12-12 | Explained BiomeTrail and the NICU modeling and reader study, revised Jun’s introduction and added immediate Reading view navigation. | docs/PROGRESS.md, docs/NEXT_STEPS.md |

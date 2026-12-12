<!-- status: live · reviewed_as_of: 2026-12-12 · mandated by AGENTS.md -->
# Progress

## Current status — 2026-12-12

The [production release](https://github.com/junjslee/junjslee.github.io/actions/runs/48950834441) for `d5a1c4e` passed. The live browser check verified 17 routes and assets with no errors and confirmed four superseded image paths return 404. Lint, production build, TypeScript and all seven export tests passed. The handoff reran the export tests successfully.

All five local topic branches were ancestors of both `main` and `origin/main`. They were removed with `git branch -d`. The only checkout is the primary worktree. See [next steps](NEXT_STEPS.md) for local state and open verification limits.

The entries below describe earlier snapshots. [Requirements](REQUIREMENTS.md) and [the release plan](PLAN.md) describe the final behavior.

## Historical work
- Windows XP desktop shell (windows, taskbar, start menu, drag/resize, sound)
- About, Projects, Research, Blog/Writing, Contact, JunLee sections
- Mobile XP-lite shell (refactored, separate from desktop)
- Crawlable SEO pages: `/projects`, `/research`, `/writing`, `/writing/[slug]`
- Sitemap generation; Open Graph / Twitter card meta + JSON-LD
- Deterministic one-per-day wallpaper, CRT toggle, cmd.exe terminal, window-state persistence,
  8-direction window resize handles, IE chrome on the Projects folder

### 2026-09-22 — design + content refresh (branch `feat/design-refresh`)

**Design system**
- Added a `:root` token layer to `globals.css` (type scale, ink, line, surface, spacing, measure,
  shadow) — the file previously had **zero** custom properties across 2172 lines. Converted 27
  scattered hex values to tokens.
- UI chrome moved to Tahoma (hinted for small sizes); Trebuchet is now display-only.
- Capped prose at `--measure: 68ch`. A maximised window previously produced ~150-character lines.
- `.xp-lead` was `font-weight: 700` — bold body copy was the worst legibility offender in About.
- Icon and type sizes brought down one step at the operator's request.

**Root cause found: SEO page headings**
- `xp.css` ships `h1{font-size:5rem}` and `h2{font-size:2.5rem}` globally. `.xp-content` overrode
  them for the XP shell, but `.seo-page` never did — so `/projects` rendered its h1 at a measured
  **80px** and each project title at **40px**. Both now have an explicit scale.

**Explorer layout**
- List and preview were stacked with the list capped at 260px and its own scrollbar *inside* a
  window frame that also scrolled — two nested scroll regions. The frame now holds still
  (`:has()`-scoped `overflow: hidden`) and each pane scrolls on its own.
- Container queries lay the sidebar, list and preview side by side once the **window** (not the
  viewport) passes 600px. `home` widened 860→1060, `about` 560→620.
- Dropped the redundant "Info" column; row titles now stack over their kind and wrap to two lines
  instead of truncating mid-word.
- Restored window geometry is clamped to the current viewport on mount. Saved coordinates from a
  wider monitor previously opened windows off-screen with no way to drag them back.

**Boot screen removed**
- The fake "Windows XP" boot existed to buffer wallpaper load, but the heaviest active wallpaper is
  519KB, so the ~1.5s wait bought nothing. Replaced with a pre-hydration shim that carries the
  page's real `<h1>`, summary and links, and fades in only after 250ms so a normal visitor never
  sees it.

**SEO**
- `/` had **1 character** of crawlable body text (the shell is entirely client-rendered). It now has
  **674**, with a real `<h1>` and three JSON-LD blocks (`Person`, `WebSite`, `ProfilePage`).
- Added `BreadcrumbList` to `/projects` and `/research`, `ImageObject` and `author` to each item,
  per-page `og:image` with dimensions and alt text, and descriptive page titles.
- og:image switched from a 1.4MB portrait to a purpose-built 1200×630 card; social cards are JPEG
  because several platforms do not render WebP previews.
- `hero.jpg` 1375KB → 11KB (it renders at ~130px).
- Sitemap refreshed with current `lastmod`, `changefreq`, `priority` and image extensions.

**Content**
- `Resume.pdf` replaced with `resume_acad.pdf`.
- About → Experience rebuilt from a flat 4-string array into a structured CV: education, four roles
  with PI / location / dates / bullets, recognitions, and key skills — all sourced from the resume.
- BiomeTrail added under **Research** (operator correction — it is research, not a project) with a
  live capture of the running app, a short summary, and the two NeurIPS 2026 workshop papers that
  came out of it listed with their venues and full author line. The neonatal study gained the
  RAD-DINO + LoRA architecture figure and its sandbox link; the Medical Physics paper gained the
  two-stage RetinaNet → U-Net cascade figure. Preview images open full size on click.
- Gaze-VQA (MONET Lab) added to projects from the resume.
- Minesweeper removed entirely (component, window type, icon, start-menu entry, glyph, 165 lines of CSS).
- Writing archived out of the UI; `/writing` pages stay live and indexed.
- DJing added to hobbies. LMIC bounded to May–Aug 2026 per operator correction.
- Mobile wallpaper moved to a fixed layer so it scales to the viewport instead of stretching over
  the full scroll height.

### 2026-09-22 — decisions at the time
- Static export only: GitHub Pages has no server runtime; all data is inlined at build time.
- Separate mobile shell: full XP desktop is not usable on touch.
- SEO pages are separate Next.js pages so crawlers can index content.
- The pre-hydration shim carries real content rather than a splash screen — it is the honest
  no-JavaScript state, not hidden text.
- BiomeTrail links to `biometrail.com` with a "Private beta — access required" badge; the GitHub
  repo is private so it is not linked at all.
- One line of work can produce several papers, so `ResearchEntry` gained an optional `outputs[]`
  and `authors`. These render through the existing `xp-project-meta` / `xp-list` classes rather
  than new components, per the operator's instruction to integrate into the current design.
- The BiomeTrail preview is a fresh capture of the live app, not the under-review NeurIPS figure.

### 2026-09-22 — deployed
- Merged `feat/design-refresh` into `main` as a fast-forward and pushed `8e289e2..0441196`.
- GitHub Actions run `35692523975` ("Deploy Next.js site to Pages") concluded **success**.
- Live verification: `https://junjslee.github.io/` serves `css/e04c3c24b311d9c0.css`, the new title
  and `og:image`, 674 characters of crawlable body text, an `<h1>`, and 3 JSON-LD blocks. All 11
  checked routes and assets return 200.
- CI annotates that five `actions/*` target the deprecated Node 20 and are forced onto Node 24, and
  that `ubuntu-latest` migrates to Ubuntu 26 from 2026-10-19. Harmless today; worth a bump.
- Docs sweep: all 6 tracked `docs/*.md` had **no lifecycle marker** and were given one. `RUN_CONTEXT.md`
  pins re-measured — macOS `15.7.3`→`15.7.7`, Claude Code `2.1.81`→`2.1.278`, Cursor `2.6.21`→`3.18.9`;
  node, npm and git re-measured and unchanged. `REQUIREMENTS.md` acceptance criteria corrected to say
  Writing is archived out of navigation while staying crawlable. Nothing archived or discarded —
  every doc is live and in use.

### 2026-09-22 — removals and mobile pass (deployed, `72f19d9`)
- **cmd.exe removed**: `TerminalSection.tsx`, the window type, desktop shortcut, start-menu entry,
  icon glyph and its CSS. The blue-screen easter egg went with it — the terminal was its only
  trigger, so keeping it would have shipped unreachable code.
- **`4_night_drive.gif` deleted** (8.7MB, commented out of `WALLPAPER_OPTIONS` for months but still
  exported). Export weight **12MB → 3.8MB**; the live URL now returns 404.
- **Mobile close control**: panels gained a real `✕` in the title bar. Closing reveals the
  wallpaper the way closing the last window reveals the desktop; the taskbar reopens any section.
  xp.css's `.title-bar button` sprite had to be out-specified and cleared or the button rendered
  blank.
- **Mobile wallpaper fitted**: `contain` on a dark ground instead of `cover`. A landscape pixel-art
  scene cropped to a portrait phone lost most of the picture; it now letterboxes whole.
- **Mobile explorer stacking**: flex instead of grid, removing a 36px gap between the folder list
  and the browser.
- **Bug fixed from earlier the same day**: `clampWindowToViewport` clamped width and height, and
  those clamped values were written back by the persistence effect — a single phone-width visit
  left the About window stuck at 524px on a 1400px desktop. It now clamps position only.
- Verified: Actions run `35756174292` success; live bundle `css/ee9212d43a9b9117.css`; zero
  `cmd.exe` strings in the served page; the deleted gif returns 404.
- Operator decisions recorded: BiomeTrail keeps its Cloudflare Access wall while the journal
  manuscript is unpublished; the `ubuntu-latest` CI annotation is not actionable for a static build
  that pins Node through `actions/setup-node`.

### 2026-09-22 — audit fixes (deployed, `d145bf3`)

Found by auditing the live site rather than by request:

- **The contact form never sent anything.** `gh secret list` is empty, so the three
  `NEXT_PUBLIC_EMAILJS_*` vars were undefined at build; `isEmailJsConfigured` was false and every
  visitor's Send fell through to `mailto:` while showing "EmailJS is not configured in this
  environment". Composing a draft is now the stated design, `emailjs-com` (deprecated) is gone, and
  the index chunk fell 24.5kB → 16.6kB.
- **The mail toolbar's New / Send / Address Book had no handlers** — clicking "Send" there did
  nothing. They are now `disabled` and `aria-hidden`, matching the IE toolbar precedent.
- **`<html>` had no `lang`.** Added `_document.tsx`.
- **404 was the Next.js default** with no way back. Replaced with an XP error dialog linking to the
  desktop, research and projects.
- **Writing fully retired** at the operator's instruction: routes, `BlogSection`, the `blogReader`
  window, the reader glyph and the blog CSS removed; sitemap down to 3 URLs. The post is preserved
  verbatim at `archive/writing/post-1.md`.
- **Wallpapers converted to lossless animated WebP.** The art is palette-based, so lossless beat
  both GIF and lossy WebP: 995KB → 181KB with no pixel changed. Lossy q80 was smaller only for the
  totoro frame and was rejected for artefacts. Frame counts and infinite looping were verified
  through the ANIM/ANMF chunks and Chrome's `ImageDecoder` (16 frames, 100ms, animated: true).
- Export weight across the day: **12MB → 3.8MB → 2.9MB**.

Checked and found sound: desktop icons carry `tabIndex`, `aria-label` and Enter/Space handling;
every `img` has alt text; reduced-motion guards, `robots.txt` and JSON-LD are all in place.

**Docs sweep (handoff):** 11 tracked Markdown files enumerated. `README.md` was stale in a way that
mattered — its whole "Contact Form" section documented three `NEXT_PUBLIC_EMAILJS_*` variables that
no longer exist anywhere in the repository, so a reader would have configured machinery that was
deleted hours earlier. Corrected. `PLAN.md` still listed two risks that today's work resolved
(the 8.7MB wallpaper, the unlinked `/writing` pages); both removed. `docs/*.md` claims re-verified
against reality rather than date-bumped: `package.json` no longer lists `emailjs-com`, the export
emits exactly `index`, `projects`, `research` and `404`, and the live site returns 404 for
`/writing/`. `HARNESS.md`, `AGENTS.md` and `CLAUDE.md` were read and are still accurate. Nothing
archived or discarded this sweep — `archive/writing/post-1.md` was added earlier in the same day.

### 2026-10-11 — wallpaper swap, More close, NeurIPS posters, visibility

- **Wallpaper rotation**: `3_night_cityview` removed (file deleted) and a pixel-art Bliss tribute
  added as `4_bliss.webp`. The source arrived as a 460KB still JPEG, so it is lossy WebP q90 (83KB):
  lossless re-encoding of a JPEG only preserves its artefacts. The JPEG is kept unexported at
  `archive/wallpapers/4_windows_og_wallpaper.jpg`. Rotation is now evening → Bliss → totoro.
- **Mobile "More" close**: the launcher's title bar gained the same `✕` as the section panels
  (`.xp-mobile-close`, selector extended to `.xp-mobile-launcher`). It closes More only; an open
  section panel stays.
- **NeurIPS**: both BiomeTrail workshop papers were accepted as posters (operator report). Venue
  strings, the summary, the About → Experience LMIC bullets and the crawlable home shim now say so.
- **Visibility**: `Person` JSON-LD gained `alternateName` (`Jun Lee`, `junjslee`); each paper is now
  its own `ScholarlyArticle` on `/research` so a paper-title search can land there; site and
  `/research` descriptions name the NeurIPS posters; sitemap `lastmod` bumped.
- Verified locally in Chrome in a 400px frame: More opens, `✕` measures 29×25px with the red
  gradient (sprite cleared), clicking it closes More and keeps the panel; wallpaper resolves to
  `4_bliss.webp`; `/research` carries 3 `ScholarlyArticle` blocks.

### 2026-10-21 — publication, public BiomeTrail, resume, fluid explorer rows

- Neonatal study published in npj Digital Medicine: venue, year (2026), kind, summary and About
  bullet updated; "Open Sandbox" replaced by "Open Publication" (doi.org link). Narrative-review
  bullet now matches the resume ("manuscript in preparation for resubmission").
- BiomeTrail is public: the "Private beta — access required" note removed.
- `Resume.pdf` replaced with the current `resume_acad.pdf`, name kept.
- Explorer row type scales with the list pane (12–15px via container units) and full titles show.
- Verified: build + lint clean; `/research` serves 4 `ScholarlyArticle` blocks and no "Private beta";
  in Chrome, no row name is clipped at 354px, and font measures 12 / 14.5 / 15px at 240 / 354 / 500px.
- Deployed `8d841ac` (checkpoint commit rewritten as a Conventional Commit before push); run
  `39679464767` success; live `/research` and `Resume.pdf` re-checked against the build.

### 2026-11-17 — SEØNG DJ mixes

- Added a YouTube shortcut to the desktop, Start menu, and mobile More menu. The static homepage
  links to the same channel.
- Added “Listen to my mixes” to the portfolio explorer and reused its preview for the SEØNG hobby.
- Kept desktop shortcuts in a single column so the About window cannot cover a wrapped icon.
- Verified production build, lint, TypeScript, and the Chrome desktop and mobile launch paths.

### 2026-11-18 — mix thumbnails, poster listings, and resume

- Added both YouTube mix cards with the original thumbnails and individual watch links.
- Displayed `@seong652` and switched channel shortcuts to the permanent YouTube channel URL.
- Limited the wallpaper rotation to evening and Totoro, with rollover while the page is open.
- Linked each BiomeTrail workshop paper to its official NeurIPS listing in the explorer and
  on the research page. Removed the LIVE badge from the npj paper while retaining both actions.
- Replaced the public resume with a byte-for-byte copy of the current academic resume.

### Historical XP validation
- `npm run build` — clean, 6/6 routes exported, CSS hash `b5c038d9e368cc6e` (2026-09-22)
- `npm run lint` — no warnings or errors (2026-09-22)
- Static export served locally; all 12 checked routes and assets return 200
- Desktop and mobile both verified in a browser (explorer 3-column, figures, mobile wallpaper)
- `/` crawlable body text measured at 674 chars with `<h1>` present and 3 JSON-LD blocks

### 2026-10-21 — release status
- Deployed and verified live (`8d841ac`).

### 2026-12-12 — Interactive Lab and Academic View

- Replaced the XP windows, styles and dependency with a shared lab, portfolio drawer and light academic layout. Desktop starts with the drawer collapsed. Direct hashes open the selected section.
- Anchored Research to the monitor, Projects to the whiteboard, Experience to the seated avatar and Off the Clock to the DJ deck. The avatar’s face and hoodie are clickable. All four tabs remain available when the drawer covers the right side.
- Converted both supplied scenes into 40-frame, four-second GIFs with rain, steam, cat movement and hologram effects. The phone loops are under 500 KiB each. Reduced motion and Academic View use stills.
- Moved shared data into src/data. Linked the supplied Scholar profile, the résumé chooser, publication records, both workshop posters, music and personal projects. Retained the existing academic PDF URL for bookmarks.
- Passed lint, production build, TypeScript and three static export tests. Checked 20 viewport sizes in Chromium, WebKit and Firefox with both drawer states. Checked both PDF responses and opened both from Chromium. Tested touch interactions at 320×568, 390×844 and 844×390 in Chromium and WebKit. Emulation does not measure physical phone performance.
- Local verification only. No publication or deployment.

### 2026-12-12 — Full Profile and release design

- Both views now share six sections. Experience precedes Projects. All four posters have their own Presentations section. Education contains the degree and four selected recognitions. The supplied PDFs remain unchanged.
- Full Profile at `/?view=profile` gives equal prominence to the academic CV and industry résumé. The previous `/?view=academic` link remains valid. Switching between views carries the selected section.
- Removed the hover summaries and their duplicated content. The room keeps its four object labels, which highlight on hover and keyboard focus. Rewrote the introduction and project descriptions in first person.
- Self-hosted Newsreader, Schibsted Grotesk and Departure Mono under their SIL Open Font Licenses. Updated the palette to match the wood and lamplight. The beacons keep their cyan accent.
- Release checks passed with npm lint and build, TypeScript, four export tests and browser checks across 20 viewport sizes. Tested the six sections, profile alias, both PDF responses, day and night switching, sound controls, keyboard use and touch emulation. Physical phone testing remains outside this verification.

### 2026-12-12 — Lab controls and portrait

- Replaced the cyan circles with warm pixel arrows and added a noninteractive Jun label above the avatar. The avatar still opens Experience. Removed the rain sound and the audio control. Off the Clock keeps its external mix links.
- Local time switches at 06:00 and 18:00. Manual choices last until the next boundary. Checked both transitions, including 11-hour and 13-hour nights in America/Chicago.
- Created metadata-free web and icon sizes of the Devil’s Lake portrait, including an Apple touch icon. The former assets are preserved byte-for-byte in archive/images.
- Kept the existing desktop drawer width and added a print stylesheet for Full Profile. Chromium print proofs fit four pages on Letter and A4. Chromium, Firefox and WebKit passed the pointer, label and navigation checks. Mobile touch checks used emulation.

### 2026-12-12 — Automatic lighting and profile refresh

- Removed the day/night override, button, icons and associated hover states. A noninteractive desktop hint remains. Lighting still changes at local 06:00 and 18:00.
- Updated the shared profile, research summaries, search description and Person affiliation based on Jun’s LinkedIn profile and résumés. The introduction leads with biomedical AI research and UIUC ’27. The previous internship is explicitly past work.
- Reframed the existing metadata-free photo using a larger responsive portrait with a closer crop. Full Profile places the introduction beside the image on desktop and below it on phones.
- Checked both lighting boundaries, including daylight saving transitions, and verified the old switch area is inert. Checked 20 viewport sizes across Chromium, Firefox and WebKit and tested touch interaction in emulation.

### 2026-12-12 — Personal introduction and hiking portrait

- Replaced the study anecdote with an introduction about Jun’s background, education, software work, biomedical AI research, personal interests and music.
- Switched to a single metadata-free Devil’s Lake web image, framed to keep the overlook and lake visible. There is no expansion control or separate large asset.
- Replaced the desktop favicon, browser fallback and Apple touch icon with a sprout in a flask. Removed the previous face icons and portraits from the current tree. Historical commits remain intact.
- Lint, TypeScript, production export and six export tests passed. Verified the portrait in desktop and mobile layouts and checked that Chromium prints the profile on four pages in both Letter and A4.

### 2026-12-12 — Research explanations and Reading view

- Reviewed Jun’s LinkedIn Experience entries, historical about.txt content, both NeurIPS abstracts and the npj Digital Medicine paper. Reframed the biography around learning by building and how people develop independent judgment.
- BiomeTrail now describes evidence for proposed mechanisms across papers. The NICU summary includes model training, external validation, the retrospective reader study and the specific subgroup that accepted incorrect suggestions.
- Renamed Full Profile to Reading view. Its sticky navigation now precedes the banner. The Lab view control returns to the section being read. The URL aliases remain valid. Native view transitions respect reduced motion.
- Checked all six sections, round trips to the second research article, keyboard interaction, the bottom of tall screens and mobile touch layouts in Chromium, Firefox and WebKit.

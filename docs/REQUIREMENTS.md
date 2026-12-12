<!-- status: live · reviewed_as_of: 2026-12-12 -->
# Requirements

Junseong Lee’s portfolio gives researchers, collaborators and recruiters two ways to browse the same work.

- Default to the interactive 16:9 lab. Keep the upper wall clear and align the four accessible pixel markers with the artwork. Start desktop collapsed with labels and hover highlights only. The monitor opens Research, the whiteboard opens Projects, Junseong’s avatar opens Experience and the DJ deck opens Off the Clock.
- Use a frosted desktop drawer with fixed profile and tabs and a single scrolling list. Below 768px show the full scene above the portfolio.
- Use local day from 06:00 until 18:00 and night otherwise. The silent lab has no manual lighting control.
- Keep the section index and Lab view control visible at the top of `/?view=profile`. Preserve `/?view=academic`, section hashes and the current article on view changes. Respect reduced motion.
- Use typed data for the profile, research, projects and SEØNG mixes. Separate personal builds from technical projects and distinguish manuscripts, posters and publications.
- Offer the academic and industry PDFs through the drawer chooser and as separate links in Reading view. Keep the legacy academic résumé URL available.
- Preserve no-JavaScript content, structured data, sitemap, CV, /research/ and /projects/. Avoid a server runtime, accounts and email delivery.
- Keep Next.js 15 static export, trailing slashes and GitHub Actions deployment to Pages. Verify with lint, build and a real browser.
- Both views use Research, Experience, Projects, Presentations, Education and Off the Clock in that order. Keep recognitions with Education and omit BUS401, FIN435 and Scroll from the site.
- The introduction should convey Jun’s background, what he builds, past research and current interests. Keep individual study anecdotes out of the introduction. Use a modest, noninteractive portrait that shows Jun, the rock and the lake. Use the pixel sprout for all icons.

<!-- status: live · reviewed_as_of: 2026-12-12 -->
# Interactive Lab release plan

The redesign shipped in five fast-forwarded changes. All stages are complete. Use [requirements](REQUIREMENTS.md) for current behavior and [progress](PROGRESS.md) for release evidence and earlier design decisions.

| Change | Delivered |
|---|---|
| `cd27ca9` | Replaced the XP shells with a responsive illustrated lab, drawer and linked reading layout. Shared typed content feeds the home page and standalone indexes. |
| `6176545` | Introduced pixel markers and the Jun label, removed audio, and added print styles. |
| `a7e4cc1` | Made lighting automatic at local 06:00 and 18:00 and distinguished current studies from past roles. |
| `3bae7ed` | Reframed the hiking portrait, removed the enlargement option and replaced face icons with a pixel sprout. |
| `d5a1c4e` | Explained BiomeTrail and the NICU study, updated the introduction, and preserved the visible article when switching between the lab and Reading view. |

## Verification for later changes

Run the [static checks](RUN_CONTEXT.md) after editing. For layout work check desktop, portrait and landscape phones, a tall display, reduced motion and print. Confirm section hashes and browser history before publishing. See [next steps](NEXT_STEPS.md) for remaining verification limits.

# Search Results Profile: Decisions

- **Promoted to the main site** (user request): `src/main.jsx` renders `GoogleProfile`. The separate `google.html` entry and the multi-page `vite.config.js` were removed. The scrapbook `App.jsx` / `index.css` were left on disk, unused, not deleted.
- **Inspired by search UI, not a copy of it**: own "Hira" wordmark, the first result is labelled "Wikipedia" (user request) but links in-page only and uses a plain serif "W", not the real logo; no other third-party logos.
- **Dark theme only**; pink (`--pink`) is the single cute accent.
- **All facts from `portfolioData.js`**. Education is found by `/computer science/i` on the title (same rule as App.jsx); Quest/Zoomiez are the remaining experience entries in order. Work bullets come from `highlights`, or from splitting `body` into sentences. No invented facts: to add more work detail, add it to the data file.
- **Project cards replaced the poster tiles** (the user found the posters odd and too thin on content): cards show category, year, description and tags. Accent colours live in `projectAccent`, keyed by title, with a blue fallback.
- **Work is its own timeline section**, not search results, so all highlights and tool groups are visible by default.
- **Photos**: `hira.jpg.jpg` (portrait) and `hira-grad.jpeg` (graduation). They open in a preview modelled on the image-results side panel (user-chosen over a full-screen photos-app viewer): a docked panel on desktop, a full-screen sheet on phones. To add a photo, add it to the `photos` array with source/title/visit.
- **Search dropdown bug fix**: the tabs (`position: relative`, later in the DOM) painted over and swallowed clicks on the absolutely positioned suggestions. Fixed with explicit z-index layers; the open search box uses a solid background.
- **Easter eggs are data-driven** (`eggs.js`). Effects are classes on `.gp`; overlays (viewer, toast, hearts) render outside it so transforms don't break `position: fixed`.
- **Upside down flips the screen, not the document** (the user found the old flip weird): rotating the whole tall page about a point 30% down it put the sticky header mid-screen. Now `.gp` turns into a fixed, viewport-sized scroll box spun about its own centre, so the header sits on the bottom edge. Wheel scrolling is reversed so it still feels natural; touch scrolling is left as is.
- **Real external links only**: GitHub (`hsajid-cs`) and ratemydost.hirasajid.dev.
- Reduced-motion users get animations effectively disabled.
- **Analytics calls go through `track()`** (no-op without a PostHog key); don't import `posthog-js` in components. Details in `.claude/analytics/`.

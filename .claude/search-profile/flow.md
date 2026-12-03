# Search Results Profile: Flow

## Entry (this is the main site)
- `index.html` → `src/main.jsx` → `<GoogleProfile />` (`src/google/GoogleProfile.jsx`) + `src/styles/google.css`.
- `src/App.jsx` / `src/styles/index.css` (scrapbook design) are no longer imported.

## Page structure (top to bottom)
1. Sticky header: "Hira" wordmark, search form (clear / mic / lens, suggestion dropdown), share, apps (GitHub), avatar.
   Stacking: `.g-bar` z-index 3 > `.g-tabs` z-index 1, so the dropdown sits above the tabs and is clickable.
2. Tabs: All (top), Projects, Work, Research (scroll), Images (opens photo viewer), More (toast).
3. Optional banners: "Showing results for hira sajid" or easter-egg answer cards.
4. Knowledge-panel title + subtitle.
5. Hero: collage (portrait button, graduation photo button, sticker tile with "view all photos") | PANDA news card | bubbles (GPA, Works at ▾, Rate My Dost).
6. Two columns:
   - Side (`#about`): About, info table, Profiles, volunteering chips.
   - Main:
     - `#projects`: horizontal row of project cards (accent stripe, category, year, 4-line description, up to 4 tags). Click → `ProjectDetail` panel with full text/all tags/link.
     - `#work` `WorkTimeline`: `Job` for Quest and Zoomiez (company · dates · place parsed from `meta`; Quest summary + all highlights + tool groups table; Zoomiez body split into bullet sentences; >3 bullets get Show more/less), then an education entry (GPA + class rank stats).
     - Wikipedia result (thumb opens viewer), People also ask, GitHub result, PANDA research result (`#research`), "Try searching for" egg pills, pager.
7. Footer.
8. Outside `.gp` (so page transforms don't affect them): `PhotoViewer`, hearts burst, toast.

## Image preview (`PhotoViewer`)
- `photos` array: each has `src`, `alt`, `pos`, `source` + `fav` (header), `title` (caption), `visit` (in-page anchor).
- Opened with `setViewer(index)` from the collage, the sticker's image button, the Wikipedia thumbnail and the Images tab.
- Layout follows the image-results preview: header (source favicon + name, prev/next, more, close), image on a dark stage with lens button and natural-size badge, caption + "Visit" pill (closes and scrolls to `visit`), Share / Save pills, "More images of hira" grid.
- Desktop: a rounded panel docked on the right under the header; the page stays scrollable.
- Phone (≤760px): full-screen sheet; prev/next buttons hidden, swipe to switch, page dots under the image, body scroll locked.
- ←/→ keys switch, Esc closes.

## Search flow (`runSearch`)
1. Empty → "hira sajid"; clears fx and banner.
2. `findEgg` (`src/google/eggs.js`) → CSS fx class on `.gp` or a banner. Eggs scroll to top via `toTop()` (window and `.gp`).
   - `fx-upside`: `.gp` becomes a fixed, viewport-sized scroll box rotated 180° about its centre; a non-passive wheel listener reverses wheel scrolling; `.gp`'s own `onScroll` drives the header's `scrolled` state while flipped.
3. Project title match → open its detail, scroll to Projects.
4. Keywords project/work/research/about → scroll to section.
5. Queries without "hira" → "Showing results for" banner.

## Responsive
- ≤1240px: smaller left offset; bubbles under the collage.
- ≤760px: centered logo, full-width search, scrolling tabs, hero as a swipe strip, About card above results, project cards 78vw, tool groups stacked, viewer info as bottom sheet without arrow buttons.

## Analytics hooks
- `GoogleProfile.jsx` calls `track()` from `src/analytics/posthog.js` in `runSearch`, `goTab`, the `ProjectCarousel` `onPick`, and an effect on `viewer`. See `.claude/analytics/flow.md`.

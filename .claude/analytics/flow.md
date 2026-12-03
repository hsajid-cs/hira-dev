# Analytics (PostHog): Flow

## Setup
- `src/main.jsx` calls `initAnalytics()` (`src/analytics/posthog.js`) once, before React renders.
- `initAnalytics` reads `VITE_POSTHOG_KEY` and `VITE_POSTHOG_HOST` (default `https://us.i.posthog.com`) from `import.meta.env`.
  - No key → returns; `posthog-js` is never loaded, `track()` is a no-op, nothing is sent.
  - Key set → adds the outbound-link listener, dynamically imports `posthog-js` (separate chunk, ~138 kB gzip),
    calls `posthog.init` (`person_profiles: 'identified_only'`, pageview + pageleave; autocapture on by default),
    then flushes events queued before the SDK arrived (queue capped at 50).
- Config: real values in `.env.local` (gitignored); `.env.example` is the committed template. Deploys: Cloudflare Pages builds
  from git; set the same vars in Pages > Settings > Variables and Secrets (Production + Preview). `dist/` is not in git.

## Custom events (`track(event, props)`)
| Event | Fired from | Props |
|---|---|---|
| `search` | `runSearch` in `GoogleProfile.jsx`, one per search | `query`, `result` (`easter_egg` / `project` / `section` / `none`), plus `egg` / `project` / `section` |
| `tab_selected` | `goTab` | `tab` |
| `project_opened` | `ProjectCarousel` `onPick` (opening only, not closing) | `project` |
| `photo_viewed` | effect on `viewer` state (covers collage, sticker, Wikipedia thumb, Images tab, in-viewer nav) | `photo` (title) |
| `outbound_link_clicked` | one delegated capture-phase `click` listener on `document` for `a[href]` to another origin | `url`, `label` |

To add an event: `import { track } from '../analytics/posthog'` and call it; never import `posthog-js` directly.

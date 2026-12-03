# Analytics (PostHog): Decisions

- **Env vars only, never hardcoded** (user asked that PostHog variables not be exposed). `.gitignore` ignores `.env` and
  `.env.*` except `.env.example`.
- **Limits of "not exposed"**: Vite inlines `VITE_*` vars into the client bundle, so the project key (`phc_…`) is visible in
  the built JS and network requests. That is unavoidable for browser analytics; PostHog's project key is write-only by design.
  Guaranteed: it is not in git source. Never put a personal API key (`phx_…`) in a `VITE_` var.
- **Deploy: Cloudflare Pages builds the site** (`npm run build`, output `dist`). `dist/` is gitignored and untracked, so a
  local build with `.env.local` can never commit the key. The key lives in `.env.local` locally and in Pages environment
  variables (Production + Preview) for deploys. Vite reads them at build time, so changing them needs a redeploy.
- **Lazy import** keeps the main bundle the same size and ships no SDK when unconfigured.
- **`track()` wrapper** instead of direct `posthog.capture`: one place for the no-key no-op and the pre-load queue.
- **Outbound links via one delegated listener**, not per-`<a>` edits, so new external links are tracked automatically.
- **`photo_viewed` from a `viewer` effect** rather than at each `setViewer` call site (there are five).
- **Search queries are sent as typed.** Visitors could type anything; acceptable for a portfolio, but drop `query` if that changes.
- **US cloud default host**, overridable via `VITE_POSTHOG_HOST` for EU.
- **No reverse proxy** yet (possible later as a Pages Function at `/ingest`). One would reduce ad-blocker loss; it would not hide the key.

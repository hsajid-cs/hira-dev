// PostHog analytics. Config comes only from env vars (see .env.example);
// the real values live in .env.local, which is gitignored.
// With no key set (e.g. a fresh clone), nothing is loaded or sent.
const key = import.meta.env.VITE_POSTHOG_KEY
const host = import.meta.env.VITE_POSTHOG_HOST || 'https://us.i.posthog.com'

let client = null
// Events fired before the lazily loaded SDK is ready.
const queue = []

export function initAnalytics() {
  if (!key) return
  trackOutboundLinks()
  // Loaded lazily so the SDK stays out of the main bundle.
  import('posthog-js').then(({ default: posthog }) => {
    posthog.init(key, {
      api_host: host,
      person_profiles: 'identified_only',
      capture_pageview: true,
      capture_pageleave: true,
    })
    client = posthog
    queue.splice(0).forEach(([event, props]) => client.capture(event, props))
  })
}

// Safe to call anywhere: a no-op when analytics is not configured.
export function track(event, props) {
  if (!key) return
  if (client) client.capture(event, props)
  else if (queue.length < 50) queue.push([event, props])
}

// One delegated listener for every external link, instead of wiring each <a>.
function trackOutboundLinks() {
  document.addEventListener('click', e => {
    const a = e.target.closest?.('a[href]')
    if (!a || a.origin === window.location.origin) return
    track('outbound_link_clicked', {
      url: a.href,
      label: (a.getAttribute('aria-label') || a.textContent || '').trim().slice(0, 80),
    })
  }, { capture: true })
}

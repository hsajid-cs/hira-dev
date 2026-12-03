# Feature Implementation Order

## 1. Portfolio Content

Directory:

.claude/portfolio-content/

Status: Complete

Dependencies:

None

---

## 2. Scrapbook Design

Directory:

.claude/scrapbook-design/

Status: Superseded (no longer the entry; src/App.jsx + src/styles/index.css kept on disk, unused)

Dependencies:

- Portfolio Content

Before modifying this feature, read:

- .claude/portfolio-content/flow.md
- .claude/portfolio-content/decisions.md

---

## 3. Search Results Profile

Directory:

.claude/search-profile/

Status: In Progress (main site: index.html -> src/main.jsx -> src/google/GoogleProfile.jsx + src/styles/google.css)

Dependencies:

- Portfolio Content (src/data/portfolioData.js, src/assets/hira.jpg.jpg, src/assets/hira-grad.jpeg)

Independent of Scrapbook Design (shares no components or styles).

Before modifying this feature, read:

- .claude/portfolio-content/flow.md
- .claude/portfolio-content/decisions.md

---

## 4. Analytics (PostHog)

Directory:

.claude/analytics/

Status: Complete (needs VITE_POSTHOG_KEY in .env.local / host env to send events). Custom events instrumented in src/google/GoogleProfile.jsx.

Dependencies:

- Search Results Profile (hooks into its entry, src/main.jsx)

Before modifying this feature, read:

- .claude/search-profile/flow.md
- .claude/search-profile/decisions.md

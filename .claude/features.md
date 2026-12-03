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

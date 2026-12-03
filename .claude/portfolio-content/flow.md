# Portfolio Content: Flow

- All portfolio text lives in `src/data/portfolioData.js` as named exports:
  `aboutData`, `projectsData`, `experienceData`, `researchData`, `certificationsData`, `volunteeringData`.
- Each export has `{ title, sub, deco, entries: [...] }`. Entries have `title`, `meta`, `body`, plus optional
  `tags`/`link` (projects), `highlights`/`toolGroups` (experience), `gpa`/`classRank` (education).
- `src/App.jsx` imports these and renders them. Education is the `experienceData` entry whose title contains
  "computer science"; everything else in `experienceData` is work history.

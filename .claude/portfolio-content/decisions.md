# Portfolio Content: Decisions

- Content is kept apart from layout so redesigns only touch `App.jsx` and CSS.
- Education is stored inside `experienceData` (historical); App splits it out by title. Keep the
  "Computer Science" wording in the degree title or the split breaks.
- GPA and class rank are structured fields (`gpa`, `classRank`), not baked into `body`.
- `aboutData` bodies are written casually (lowercase, simple, a bit goofy) to match the scrapbook design.
  Facts in them must stay true; don't add made-up hobbies or details.

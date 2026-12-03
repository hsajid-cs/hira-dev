# Scrapbook Design: Decisions

- Vibe: messy craft table / scrapbook, cute and goofy, a bit hopeless-romantic (hearts, love letter, wax seal).
  UI copy is lowercase, short and simple. Avoid buzzwordy "AI" phrasing.
- Palette lives in CSS variables in `:root` (pink, hot pink, butter, mint, lilac, sky, peach on cream paper, ink text).
- Fonts: Shrikhand for big headings, Caveat for handwritten labels, Patrick Hand for body (readable at 18-19px).
- Card tilts use the `rotate` / `transform` properties while scroll-reveal uses the separate `translate` / `scale`
  properties, so the two never overwrite each other. Keep that split when adding new animated pieces.
- Washi tape is a reusable `<Tape color=...>` span; colors come from `tapeColors` in App.jsx.
- No new npm dependencies; all animation is CSS plus two small effects in App.jsx.
- Text the user didn't provide is kept clearly playful (e.g. the visitor counter is labeled as made up).

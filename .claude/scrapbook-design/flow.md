# Scrapbook Design: Flow

Entry: `index.html` (Google Fonts: Caveat, Patrick Hand, Shrikhand) -> `src/main.jsx` -> `src/App.jsx` + `src/styles/index.css`.
Only `index.css` is loaded. The other CSS files and `src/components/**` are leftovers from older designs and are not used.

Page order in `App.jsx`:
1. `Doodles`: fixed background layer of floating SVG doodles.
2. Sticky `topbar`: logo + colored paper tabs (nav). Active tab is set by an IntersectionObserver on `main section[id]`.
3. Hero: name with an animated scribble underline, polaroid photo with washi tape, stickers, rising hearts.
4. Ribbon marquee.
5. Sections ("pages"): about (lined notebook + like-stickers), projects (index cards + like button),
   experience (diary timeline + "pencil case" tool groups), education (report card + grade stamps),
   research (sticky note), junk drawer (currently / volunteering / certificates / visitor counter),
   contact (love letter sliding out of an envelope).
6. Footer.

Behaviour:
- `.reveal` elements get `.is-visible` when scrolled into view (IntersectionObserver); CSS bounces them in.
- A window `pointerdown` listener spawns `.burst` hearts/sparkles at the click point; they remove themselves on `animationend`.
- `ProjectCard` holds local `liked` state only (not saved anywhere).
- `prefers-reduced-motion`: reveal shows everything immediately, click bursts are off, CSS animations are cut.

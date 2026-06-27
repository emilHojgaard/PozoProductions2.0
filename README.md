# Escarleth Romo Pozo — Portfolio (v2.0)

Portfolio site for performer/choreographer Escarleth Romo Pozo. Built with React, Vite, and Tailwind CSS, styled with a grip.house-inspired aesthetic: off-white/black palette, bold uppercase Inter typography, and a neon-green accent.

## Getting started

```bash
npm install
npm run dev      # start the dev server (http://localhost:5173 or next free port)
npm run build    # production build to dist/
npm run preview  # preview the production build locally
npm run lint     # run eslint
```

## Structure

- `src/pages/` — one component per route (`homepage`, `workpage`, `detailsPage`, `aboutpage`, `contactpage`).
- `src/pages/works.js` — content/data for each work (title, slug, description HTML, photo/video albums). Edit this file to add or update a piece.
- `src/components/` — shared UI: `Navbar` (site-wide nav), `Carousel` (photo viewer on work detail pages), `CursorFollower` (the green glow that follows the cursor, disabled on the homepage and on touch devices).
- `src/assets/` — images, PDFs, and fonts used across the site.
- `src/index.css` — global styles, CSS variables for the color palette (`--bg`, `--ink`, `--gray`, `--accent`), and the `.work-description` / `.on-photo` rules that style the rich-text work descriptions.

## Notes

- The homepage background is a layered effect (several blurred/scaled copies of the same photo plus colored glow blobs) to create an ambient, edge-free backdrop — see `src/pages/homepage.jsx` if you need to retune it.
- Work detail pages use a fixed, full-bleed background photo (`bg-fixed`) per work; some works override which photo is used (see the `backgroundImage` logic in `src/pages/detailsPage.jsx`).
- Deployed via GitHub Pages (see `.github/workflows/static.yml` and the `homepage` field in `package.json`).

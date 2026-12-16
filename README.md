# IHN — Iran Happy Nation

Static, trilingual (EN / FA / AR, with RTL), light/dark corporate site. No build step, no dependencies.

## Files
- `index.html` — page shell
- `style.css` — design system, themes, RTL, illustration animation
- `app.js` — translations (`T`), five businesses, ecosystem map, illustrations, form

## Run locally
Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000

## Publish on GitHub Pages
1. Create a repository and upload the three files to the repository root.
2. Settings → Pages → Source: "Deploy from a branch" → Branch: `main`, folder `/ (root)` → Save.
3. After about a minute the site is live at `https://<username>.github.io/<repo>/`.

## Edit
- Contact email and default language: `CFG` at the top of `app.js`.
- Text: the `T` object in `app.js` (one block per language).
- Add a sixth business: add an entry to `biz` in each language, an illustration in `ILL`, and its name in `IC`, `P` and `EV`.
- Colors and fonts: CSS variables at the top of `style.css`.

## Notes
- Fonts load from Google Fonts, so an internet connection is needed.
- The contact form opens the visitor's email app (`mailto:`). For a real backend, use a form service such as Formspree.
- Project status, website links and company history are placeholders until verified.

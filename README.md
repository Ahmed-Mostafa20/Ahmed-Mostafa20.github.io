# ahmed-mostafa — portfolio site

A static personal site: plain HTML, CSS and JavaScript, no build step, no dependencies. Fonts are bundled locally, so it works offline and on GitHub Pages as-is.

```
index.html
Ahmed-Mostafa-CV.pdf   the file the "download CV" button serves - replace it with the final CV, same name
css/styles.css      layout, colour, motion
css/fonts.css       @font-face rules for the bundled fonts
js/main.js          typing line, scroll reveals, nav highlight
fonts/              Inter + JetBrains Mono (woff2)
.nojekyll           tells GitHub Pages to serve the files untouched
```

## Preview locally

Open `index.html` in a browser, or serve the folder so relative paths behave exactly like production:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy to GitHub Pages

1. Create a repository, for example `portfolio`, and push these files to the root of its default branch:

   ```bash
   git init
   git add .
   git commit -m "Portfolio site"
   git branch -M main
   git remote add origin https://github.com/<username>/portfolio.git
   git push -u origin main
   ```

2. On GitHub: **Settings → Pages → Build and deployment**.
   - Source: **Deploy from a branch**
   - Branch: **main**, folder: **/ (root)**
   - Save.

3. Wait a minute, then the site is live at `https://<username>.github.io/portfolio/`.

All paths in the site are relative (`css/…`, `js/…`, `fonts/…`), so it works at a project URL like `username.github.io/portfolio/` and at a custom domain without changes.

### Custom domain (optional)

Add a file named `CNAME` at the root containing the domain, then point the domain's DNS at GitHub Pages (an `A` record set or a `CNAME` to `<username>.github.io`) and enable **Enforce HTTPS** in Settings → Pages.

## The CV download

The hero's **download CV** button points at `Ahmed-Mostafa-CV.pdf` in the site root. To update it, drop the final PDF in at that exact path and name (replace the current file). Any other filename needs the `href` in `index.html` changed to match.

## Editing

- Text lives directly in `index.html`, grouped by section (`#work`, `#background`, `#stack`, `#contact`).
- Colours and spacing are CSS custom properties at the top of `css/styles.css`.
- To add a project, copy one `<article class="proj">` block and change the number, title, dates, description and tags.
- Motion is opt-out: the page respects `prefers-reduced-motion`, and adding `?static=1` to the URL freezes every animation (handy for screenshots).

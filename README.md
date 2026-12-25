# withshubham.com

Source code for the personal portfolio of **Shubham Yadav** — WordPress & WooCommerce plugin developer based in Lucknow, India.

Live site: [withshubham.com](https://withshubham.com) (GitHub Pages preview: [shubhamkr33142612.github.io/portfolio](https://shubhamkr33142612.github.io/portfolio/))

## What's here

A single static page — no framework, no build step, no analytics, no cookies.

| File | Purpose |
| --- | --- |
| `index.html` | All page content and metadata |
| `styles.css` | Design tokens, layout and responsive styles |
| `script.js` | Reveal-on-scroll, scroll-spy, copy-email button |
| `assets/` | Self-hosted fonts, project screenshots, OG image, icons |
| `404.html` | Branded not-found page |
| `robots.txt` / `sitemap.xml` | Search engine basics |
| `site.webmanifest` | Basic PWA manifest |
| `.nojekyll` | Tells GitHub Pages to serve files as-is |
| `.github/workflows/pages.yml` | GitHub Actions workflow that deploys the site to Pages |

## Run locally

Any static file server works:

```bash
npx serve .
# or
python -m http.server 4173
```

Then open `http://localhost:4173`.

## Editing content

- Copy lives directly in `index.html`.
- Colours and spacing are CSS custom properties at the top of `styles.css`.
- Project screenshots live in `assets/work/` (1280×800 JPG).
- After editing, commit and push to `main` — the GitHub Actions workflow in `.github/workflows/pages.yml` redeploys the site automatically.

## Credits

- Typefaces: [Inter](https://rsms.me/inter/) and [JetBrains Mono](https://www.jetbrains.com/lp/mono/), both under the SIL Open Font License, served locally via [Fontsource](https://fontsource.org/).
- Icons: inline SVG (GitHub mark, LinkedIn mark, simple line icons).
- Screenshots of [Learnomy](https://learnomy.app) and [MediaVerse](https://wpmediaverse.com) are used to illustrate those products.

## Contact

- Email: [sk33142612@gmail.com](mailto:sk33142612@gmail.com)
- LinkedIn: [in/shubham-yadav-766628177](https://www.linkedin.com/in/shubham-yadav-766628177/)
- GitHub: [@shubhamkr33142612](https://github.com/shubhamkr33142612)

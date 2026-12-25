# withshubham.com

Source code for the personal portfolio of **Shubham Yadav** — WordPress & WooCommerce plugin developer based in Lucknow, India.

Live site: [withshubham.com](https://withshubham.com) (GitHub Pages preview: [shubhamkr33142612.github.io/portfolio](https://shubhamkr33142612.github.io/portfolio/))

## What's here

A single static page with an editorial **Paper & Cobalt** design — no framework, no build step, no analytics, no cookies.

| File | Purpose |
| --- | --- |
| `index.html` | All page content, metadata and structured data |
| `styles.css` | Design tokens, layout, components and responsive styles |
| `script.js` | Reveal-on-scroll, scroll-spy, copy-email button |
| `assets/` | Product screenshots, OG image, favicon, apple-touch icon |
| `assets/fonts/` | Space Grotesk, Inter and JetBrains Mono (variable WOFF2, self-hosted) |
| `404.html` | Branded not-found page (self-contained, works on preview and custom domain) |
| `robots.txt` / `sitemap.xml` | Search engine basics |
| `site.webmanifest` | Basic PWA manifest |
| `.nojekyll` | Tells GitHub Pages to serve files as-is |

## Highlights

- Bold typographic masthead, real product screenshots (Learnomy, MediaVerse) and typographic panels for the commercial WooCommerce plugins.
- All 7 verified projects, including a clearly labelled "no public listing" row for the internal WhatsApp product.
- Full keyboard support, visible focus states, skip link, WCAG AA contrast, reduced-motion and no-JavaScript fallbacks.
- No trackers, cookies, external font requests or third-party scripts at runtime.
- Content facts are limited to the verified dossier (`docs/02-verified-content.md`). No invented metrics or ownership claims.

## Fonts

Self-hosted variable fonts under the SIL Open Font License 1.1:

- **Space Grotesk** — Florian Karsten
- **Inter** — Rasmus Andersson
- **JetBrains Mono** — JetBrains

## Run locally

Any static file server works:

```bash
npx serve .
# or
python -m http.server 4173
```

Then open `http://localhost:4173`.

## Editing content

1. Update `../docs/02-verified-content.md` first (single source of truth).
2. Edit copy in `index.html`; keep project URLs, dates and team wording intact.
3. If you change styles, check desktop, tablet and mobile widths plus reduced-motion and JS-off modes.

## Deployment

- Hosted with GitHub Pages from `main` (root). Pushing to `main` publishes automatically; no Actions workflow is used.
- `withshubham.com` is not connected yet. When the domain is registered:
  1. Add a `CNAME` file containing `withshubham.com`.
  2. GitHub repo → Settings → Pages → Custom domain → `withshubham.com`.
  3. DNS: four apex `A` records to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`; `www` `CNAME` to `shubhamkr33142612.github.io` (DNS only).
  4. Enable **Enforce HTTPS**.
- Canonical, Open Graph, JSON-LD and sitemap URLs already point to `https://withshubham.com/`.

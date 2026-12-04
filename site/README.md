# Balletopia product site

The one-page site at **https://gadominas.github.io/Balletopia/**, built from app-blueprints' [product site template](https://github.com/gadominas/app-blueprints/blob/main/repo-site/PRODUCT-SITE.md) and deployed by `.github/workflows/site.yml` on every push to `main` that touches it.

| Path | What it is |
| --- | --- |
| `index.html` | The whole page: HTML, CSS and JavaScript in one file, no build step |
| `assets/screens/`, `assets/cards/`, `assets/qr-install.svg`, `assets/media/poster.jpg` | Written by `repo-site/tools/site-assets.js` from `docs/site/site.json` |
| `assets/fonts/` | The two typefaces, self-hosted, with their licences |

The deploy copies files in from `docs/` so they aren't stored twice: `docs/media/promo.mp4` (the film), `docs/icon-1024.png`, and `docs/banner.png` as `assets/og.png`. Balletopia has no intro video yet; the README shows the GIF wall instead.

```sh
node ../app-blueprints/repo-site/tools/site-assets.js .        # after new screenshots or a new video
node ../app-blueprints/repo-site/tools/check-site.js . --render  # then look at docs/site/raw/site-*.png
```

## Fonts

Two families, chosen for this app, served from `assets/fonts/` (never from Google). Fontsource publishes most open-licence families on npm:

**Bodoni Moda** (display, variable 400–900) and **Plus Jakarta Sans** (body, 400–700), both from Fontsource 5.3.0, under the SIL Open Font License (`OFL-*.txt`).

Keep each family's licence next to its files. Latin subsets are enough for English; add `latin-ext` files and a second `@font-face` with a `unicode-range` for a page in another language.

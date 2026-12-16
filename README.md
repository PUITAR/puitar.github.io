# Ming Yang · Personal website

Live site: **https://puitar.github.io/**

A responsive academic portfolio built with HTML, CSS, and JavaScript. Six research poster cards use original figures for DeepSlide, HAMMER, DiPO, TSPO, Hi-PNG, and CSPG. Includes topic filters, accessible figure enlargement, expandable paper details, a persistent light/dark theme, and experience. Content is based on the public [GitHub profile](https://github.com/PUITAR).

Research poster: **https://puitar.github.io/poster.html**. Download the single-page [research poster PDF](ming-yang-research-poster.pdf) for sharing or printing. Figure provenance is documented in [FIGURE_SOURCES.md](FIGURE_SOURCES.md).

## Update the site

- Edit `index.html` for biography, publications, projects, and experience.
- Edit `poster.html` for the standalone research poster; keep research content in sync with `index.html`.
- Replace the corresponding `*-figure.webp` file to update a research figure. Keep the original aspect ratio, alt text, and source attribution.
- Edit `style.css` for layout, colors, and typography.
- Edit `script.js` for theme switching, topic filters, and figure enlargement.
- Commit changes to `main`; GitHub Pages publishes the repository root automatically.

No build step or package installation is required. To preview locally:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000`. Typography uses Google Fonts with system fallbacks. The page remains readable without JavaScript. No analytics or visitor tracking are included.

Publication and acceptance information follows the profile owner's public README; citation counts are intentionally omitted. Update under-review statuses and current experience as needed.

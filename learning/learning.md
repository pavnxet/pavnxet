<!-- verified-at: e4305e1 · 2026-12-07 -->
## [area: pages]
- [FACT] Repo uses `.nojekyll` and serves static root files to GitHub Pages; `copilot/add-export-import-projects-functionality` branch previously added `#btnExport` and `#importFile` while `main` held `.github/workflows/update-readme.yml` and `profile/*.svg`. (v:2026-12-07 · high · S-20261207-0918)
- [PITFALL] Calling `fetch('projects.json')` or external `gstatic.com/faviconV2` for GitHub Pages repo cards produces HTTP 404 console/network noise when absent; use inline SVG monograms by default and reserve `faviconUrl()` for explicit modal auto-fetch or custom bookmarks. (v:2026-12-07 · med · S-20261207-0925)

## [area: design]
- [CONVENTION] Uses Hallmark v2.0.0 `Console` (`graphite` colourway) tokens (`tokens.css` / `base.css`) with dual-signal semantics: amber for operator identity/actions, cool blue for instrument/API telemetry. (v:2026-12-07 · high · S-20261207-0918)
- [PITFALL] Mobile flex rows in `.nav-links` and `.telemetry-head` clip right-edge chips/buttons at 375px unless `flex-wrap: wrap` is set without `overflow-x: auto`. (v:2026-12-07 · med · S-20261207-0925)

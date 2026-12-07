<!-- verified-at: e4305e1 · 2026-12-07 · rewritten whole, not appended -->
# BRIEF: pavnxet

## State (<= 5 lines)
GitHub profile README and GitHub Pages showcase hub (`index.html`, `tokens.css`, `base.css`, `style.css`, `app.js`) using Hallmark v2.0.0 (`Console` theme, `graphite` colourway, `modern-minimal` genre), zero build step (`.nojekyll`).
Displays live GitHub profile telemetry and non-fork repositories with instant snapshot fallback, alongside preserved localStorage custom bookmarks (`projectMuseum_v1`) and JSON Export/Import.

## Active work / handoff
- S-20261207-0925 · DONE · next: Review `git status` and approve commit/push to `main` + switching GitHub Pages source branch to `main` · blocked on: user confirmation for git push

## Top pitfalls
- Keep `.github/workflows/update-readme.yml` SVG paths (`./profile/stats.svg`, `./profile/top-langs.svg`) intact in `README.md`.
- Preserve all 20 Project Museum script hooks and `localStorage` key `projectMuseum_v1` plus `#btnExport` / `#importFile`.
- Avoid calling `tryLoadGlobalProjects()` or Google `s2/favicons` on GitHub Pages repos automatically, as missing `projects.json` or subdomain favicons trigger browser 404s.

## Verified commands
- lint: `node ../.agents/skills/hallmark/scripts/sloplint.mjs index.html --genre modern-minimal --kept` (0 FAIL, 0 REFLEX, 0 WARN)
- syntax: `node --check app.js` (exit 0)

## Where to look
- Web UI -> `pavnxet/index.html`, `pavnxet/tokens.css`, `pavnxet/base.css`, `pavnxet/style.css`, `pavnxet/app.js`
- GitHub Profile -> `pavnxet/README.md`, `pavnxet/.github/workflows/update-readme.yml`

<!-- verified-at: e4305e1 · 2026-12-07 -->
## Entry Points
- `pavnxet/index.html` — GitHub Pages entry point
- `pavnxet/README.md` — GitHub profile page markdown

## Module Map
- `pavnxet/tokens.css` — Hallmark Console OKLCH palette, typography, spacing, and radii tokens
- `pavnxet/base.css` — Hallmark Floor resets, `.container`, `overflow-x: clip`, focus/selection/reduced-motion rules
- `pavnxet/style.css` — Page layout, Console hairline bento, project ledger, timeline trail, and modal styles
- `pavnxet/app.js` — Snapshot seed, GitHub API hydration (`sessionStorage` cached), category/search filter, and `projectMuseum_v1` CRUD + JSON Export/Import
- `pavnxet/.github/workflows/update-readme.yml` — Daily GitHub Actions job regenerating `profile/stats.svg` and `profile/top-langs.svg`

## Call Paths
- Page load -> render static flagship bento & snapshot -> `loadProjects()` -> `tryLoadGlobalProjects()` -> `fetchGitHubData()` (if cache stale) -> `render()`
- Search / category tab -> update active filter state -> `render()`
- `+ Add` / `Edit` / `Delete` / `Export` / `Import` -> mutate `projects` in `localStorage` (`projectMuseum_v1`) -> `render()`

## Data & Config
- Zero runtime secrets; unauthenticated public GitHub REST API (`api.github.com`) with `sessionStorage` 15-minute cache and static fallback.

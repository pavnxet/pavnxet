# Architecture Decision Records: pavnxet

## ADR-001: Hallmark Console Developer Hub & Snapshot-Backed GitHub API Hydration
- **Date**: 2026-12-07
- **Status**: Accepted
- **Context**: The repository serves both as a GitHub profile README and a GitHub Pages site (`index.html`), previously containing an empty manual "Project Museum" app in stock dark-indigo styling.
- **Options**:
  - A: Static-only portfolio page (drops Project Museum CRUD).
  - B: Hallmark Console Developer Hub with static verified repository snapshot + non-blocking GitHub REST API refresh + preserved `projectMuseum_v1` custom bookmark CRUD and JSON Export/Import.
- **Decision**: Option B. Ensures instant first-paint content without JS or under API rate limits while preserving existing user bookmarks and adding live repository sync.
- **Consequences**: `index.html` must render flagship content statically (Hallmark Floor 62) and `app.js` hydrates live GitHub stats/repos cleanly with `sessionStorage` caching.

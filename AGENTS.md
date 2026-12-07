# Subproject Instructions: pavnxet

Inherits all rules from [Root AGENTS.md](../AGENTS.md) and [tools.md](../tools.md).

## Subproject Scope
- GitHub profile repository (`README.md`) and GitHub Pages site (`index.html`, `style.css`, `tokens.css`, `base.css`, `app.js`).
- Zero build step: static HTML5, CSS3, and ES6+ JavaScript hosted via GitHub Pages (`.nojekyll`).

## Design & Verification
- Uses Hallmark v2.0.0 (`Console` theme, `graphite` colourway, `modern-minimal` genre).
- Keep all CSS tokens in `tokens.css` and baseline rules in `base.css`; keep Hallmark CSS stamp at the top of `style.css`.
- Verify changes with `node ../.agents/skills/hallmark/scripts/sloplint.mjs index.html --genre modern-minimal --redesign full` and `node --check app.js`.
- Never commit or push without explicit approval.

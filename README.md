# Physics & Mathematics — From First Principles

A living academic notebook for rigorous derivations, solved problems, theoretical concepts, entrance practice, computations and research.

**Website (after GitHub Pages is enabled):** https://krazad0.github.io/PHYSICS-MATHEMATICS-ARCHIVE/

## Repository
- `index.html` — responsive academic homepage
- `assets/style.css` — light/dark design
- `assets/app.js` — search, filters, counts, journal and local checklist
- `assets/entries.js` — single source of truth for archive entries and dated study logs
- `templates/` — problem, journal and revision templates
- [Maintenance guide](CONTRIBUTING.md)

The initial entries are illustrative starter notes, not claims of personal completion or independent verification. The research note is a proposed investigation.

## Publish
In repository Settings → Pages, select **Deploy from a branch**, choose **main** and **/ (root)**, then Save. No custom domain is required. All internal paths are relative. MathJax loads from a CDN; internet access is needed for typeset equations.

## Daily workflow
Add an entry with a unique ID in assets/entries.js, record actual study activity in STUDY_LOG, commit and push. The site derives its counts and index from this data. Keep the existing MIT license.

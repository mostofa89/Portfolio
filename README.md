# Mostofa Kamal Joy — Machine Learning Engineer

[Portfolio](https://mostofa89.github.io/Portfolio/) · [GitHub](https://github.com/mostofa89)

React, Vite, Tailwind CSS and Framer Motion power this portfolio. It includes a browser-based CatBoost estimator, project case studies, an interactive toolkit and a searchable repository archive.

## Local development

Use Node.js 24. Run `npm ci`, then `npm run dev` and open http://localhost:3000/Portfolio/.

## Build and publish

Run `npm run build` before committing. Vite builds `docs/` for GitHub Pages and writes a root entry point that references the same files for branch-based hosting. Edit `src/index.html` for metadata. Commit the generated `docs/` and `index.html` alongside source changes. The Pages workflow builds and uploads the site on pushes to main.

## Maintenance

- Edit the sections in `src/components/` and the project archive in `src/data/repos.json`.
- Regenerate the PDF with `python scripts/build_cv.py` using ReportLab.
- To rebuild the freight models, use the Python environment from [freight-rate-prediction](https://github.com/mostofa89/freight-rate-prediction). Run `python scripts/export_freight.py /path/to/freight-rate-prediction /tmp/checks.json` and then `node scripts/check-freight.mjs /tmp/checks.json`.
- See [ASSETS.md](ASSETS.md) for the artwork.

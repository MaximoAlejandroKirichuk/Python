# Programación en Python — Roadmap de Estudio

Static study site (no build step). Topics follow the canonical tree in `scripts/ARBOL.md`;
content per unit lives in `site/data/n1.js` … `n8.js` (schema: `scripts/CONTENT_SPEC.md`).

## Local preview

```bash
python3 -m http.server 8732 --directory site
```

## Validate content

```bash
node scripts/validate.mjs
```

## Deploy to Netlify

`netlify.toml` publishes only `site/` (no build command).

- Drag and drop: open https://app.netlify.com/drop and drop the `site` folder.
- CLI: `netlify deploy --prod` from the project root.
- Git: push the repo and import it in Netlify; settings are read from `netlify.toml`.

`_sources/` holds raw NotebookLM dumps used to write the content; it is git-ignored and never published.

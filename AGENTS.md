# Architecture

- Keep consumer-facing library code in `src/components/`, `src/lib/`, `src/assets/`, and `src/styles.css`; the scratch-library attach flow copies these paths, while `src/routes/` and `src/showcase/` are preview-only.
- Export every consumer component from `src/index.ts` so publish catalogs it and attached projects can import it.
- Use Tailwind v4 CSS-first configuration in `src/styles.css`; do not add a JavaScript Tailwind config.

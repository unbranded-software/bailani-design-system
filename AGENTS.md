# Architecture

- Keep consumer-facing library code in `src/components/`, `src/lib/`, `src/assets/`, and `src/styles.css`; the scratch-library attach flow copies these paths, while `src/routes/` and `src/showcase/` are preview-only.
- Export every consumer component from `src/index.ts` so publish catalogs it and attached projects can import it.
- Compose call-to-action bands with `CallToAction` and supplied action slots using `Button` or `buttonVariants` links; this keeps the library independent of a consumer's router while preserving accessible navigation.
- Use Tailwind v4 CSS-first configuration in `src/styles.css`; do not add a JavaScript Tailwind config.
- Keep checkbox input semantics native and switch thumbs anchored to the track’s left inset; this preserves keyboard/form behaviour and prevents cumulative or out-of-track movement.
- Keep email export helpers preview-only in src/showcase; export absolute public HTTPS image URLs (default: the raw GitHub email-assets folder) as a table snippet by default so recipients never receive editor-session URLs.

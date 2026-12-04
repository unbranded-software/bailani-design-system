---
description: "Brand assets shipped by the Bailani Design System design system (logos, icons, illustrations, photography, fonts, videos) with exact import paths. Read before adding any logo, icon, illustration, image, video, or font to the app: use these real assets instead of placeholders, stock photos, or generated images."
---

# Bailani Design System — Assets

These files are copied into `src/design-system/{slug}/assets/` in this project — never generate, placeholder, or substitute an asset that exists here.

Raw files import directly, e.g. `import logo from "@/design-system/{slug}/assets/logos/logo.svg"`.
R2 pointer files (`.asset.json`) are imported as JSON — use the `url` property, e.g. `import hero from "@/design-system/{slug}/assets/hero.png.asset.json"` then `<img src={hero.url} />`.
The full machine-readable catalog lives in this library's `design-system.json` (`assets` array).

## Logos

- `@/design-system/{slug}/assets/email/bailani-logo.png.asset.json` (png, R2 pointer)
- `@/design-system/{slug}/assets/email/bailani-white-logo.png.asset.json` (png, R2 pointer)
- `@/design-system/{slug}/assets/logos/bailani-black.png` (png)
- `@/design-system/{slug}/assets/logos/bailani-colour.png` (png)
- `@/design-system/{slug}/assets/logos/bailani-white.png` (png)

## Images

- `@/design-system/{slug}/assets/email/helen-portrait.png.asset.json` (png, R2 pointer)
- `@/design-system/{slug}/assets/email/hera-portrait.png.asset.json` (png, R2 pointer)


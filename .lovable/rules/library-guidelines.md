# Bailani Design System — Guidelines

## Components

The design system exports these components — import them from `@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243` and compose them before building anything from scratch:

`Accordion`, `Activity`, `Alert`, `ArrowRight`, `Avatar`, `Badge`, `BrandLogo`, `Breadcrumb`, `Button`, `CalendarDays`, `CallToAction`, `CardContent`, `CardDescription`, `CardFooter`, `CardHeader`, `CardTitle`, `Card`, `CheckCircle2`, `Check`, `Checkbox`, `ChevronDown`, `CircleHelp`, `ClipboardCheck`, `Clock3`, `Dialog`, `Download`, `FileText`, `HeartPulse`, `Input`, `Microscope`, `PackageCheck`, `Plus`, `Progress`, `Search`, `Select`, `Separator`, `Settings2`, `ShieldCheck`, `Skeleton`, `Stethoscope`, `Switch`, `TableBody`, `TableCaption`, `TableCell`, `TableHead`, `TableHeader`, `TableRow`, `Table`, `Tabs`, `Textarea`, `Thermometer`, `UserRound`, `X`

Per-component details (import stanzas, props, variants, examples) live in `.lovable/rules/libraries/{slug}/components.md` — on disk, not auto-loaded. Read that file or the component source when the name alone isn't enough.

## Theme Files

The design system's theme is delivered through the following files. The author's original source files carry the full wiring the design system needs — variable declarations, framework-specific directives, provider objects, etc. — and are the canonical import target.

- `@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243/styles.css` (source — preferred import)
- `@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243/dist/tokens.css` (auto-generated flat list of CSS custom properties — a raw-values fallback only; does NOT carry framework-specific wiring that the source files above provide)


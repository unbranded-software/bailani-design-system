import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent } from "@/index";
import { PageBody, PageHeader, ShowcaseShell } from "@/showcase/ShowcaseShell";

export const Route = createFileRoute("/colors")({
  head: () => ({ meta: [
    { title: "Color Tokens — Bailani Design System" },
    { name: "description", content: "Bailani brand colors and semantic interface tokens in light and dark themes." },
    { property: "og:title", content: "Color Tokens — Bailani Design System" },
    { property: "og:description", content: "Deep navy, steel blue, silver, and accessible semantic color roles." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ColorsPage,
});

const brandColors = [
  { name: "bg-navy", variable: "--navy", role: "Primary brand and high-trust surfaces", className: "bg-navy" },
  { name: "bg-steel", variable: "--steel", role: "Supporting type and wayfinding", className: "bg-steel" },
  { name: "bg-silver", variable: "--silver", role: "Dividers and brand separation", className: "bg-silver" },
  { name: "bg-white", variable: "--white", role: "Reversed branding and clean space", className: "bg-white" },
];
const semanticColors = [
  { name: "bg-background", role: "Application canvas", className: "bg-background" },
  { name: "bg-foreground", role: "Primary text and strong icons", className: "bg-foreground" },
  { name: "bg-card", role: "Raised content surface", className: "bg-card" },
  { name: "bg-primary", role: "Primary action", className: "bg-primary" },
  { name: "bg-secondary", role: "Subtle interactive surface", className: "bg-secondary" },
  { name: "bg-muted", role: "Quiet grouped content", className: "bg-muted" },
  { name: "bg-muted-foreground", role: "Supporting readable text", className: "bg-muted-foreground" },
  { name: "bg-accent", role: "Selected and emphasized surface", className: "bg-accent" },
  { name: "bg-border", role: "Structural boundaries", className: "bg-border" },
  { name: "bg-input", role: "Control boundaries", className: "bg-input" },
  { name: "bg-ring", role: "Keyboard focus indication", className: "bg-ring" },
  { name: "bg-success", role: "Verified and successful states", className: "bg-success" },
  { name: "bg-warning", role: "Attention and pending states", className: "bg-warning" },
  { name: "bg-destructive", role: "Errors and destructive actions", className: "bg-destructive" },
];

function SwatchGrid({ items }: { items: { name: string; role: string; className: string; variable?: string }[] }) {
  return <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{items.map((item) => <Card key={item.name} className="overflow-hidden"><div className={`h-32 border-b border-border ${item.className}`} /><CardContent className="p-5"><p className="font-mono text-sm font-semibold">{item.name}</p><p className="mt-1 font-mono text-xs text-steel">{item.variable ?? `--${item.name.replace("bg-", "")}`}</p><p className="mt-3 text-xs leading-5 text-muted-foreground">{item.role}</p></CardContent></Card>)}</div>;
}

function ColorsPage() {
  return <ShowcaseShell><PageBody><PageHeader eyebrow="Foundations / 01" title="Color with clinical purpose." description="A restrained palette derived from Bailani’s identity. Use semantic roles for interfaces and brand colors only where the brand itself needs to speak." />
    <section className="py-12"><div className="mb-6"><h2 className="type-h2">Brand palette</h2><p className="mt-2 text-sm text-muted-foreground">The four source colors, preserved exactly.</p></div><SwatchGrid items={brandColors} /></section>
    <section className="py-12"><div className="mb-6"><h2 className="type-h2">Semantic tokens</h2><p className="mt-2 text-sm text-muted-foreground">Theme-aware roles for product surfaces, text, actions, and feedback.</p></div><SwatchGrid items={semanticColors} /></section>
    <section className="grid gap-6 py-12 md:grid-cols-2"><div className="rounded-lg bg-primary p-8 text-primary-foreground"><p className="eyebrow opacity-75">Primary pairing</p><h3 className="type-h3 mt-4">Trust at the point of care.</h3><p className="mt-3 text-sm leading-6 opacity-80">Primary foreground on primary background.</p></div><div className="rounded-lg bg-secondary p-8 text-secondary-foreground"><p className="eyebrow text-steel">Secondary pairing</p><h3 className="type-h3 mt-4">Supporting information, clearly read.</h3><p className="mt-3 text-sm leading-6 opacity-80">Secondary foreground on secondary background.</p></div></section>
  </PageBody></ShowcaseShell>;
}

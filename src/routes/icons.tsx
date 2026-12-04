import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent, Input, iconSet } from "@/index";
import { PageBody, PageHeader, ShowcaseShell } from "@/showcase/ShowcaseShell";

export const Route = createFileRoute("/icons")({
  head: () => ({ meta: [
    { title: "Iconography — Bailani Design System" },
    { name: "description", content: "Search Bailani's curated outline icon set for clinical and operational interfaces." },
    { property: "og:title", content: "Iconography — Bailani Design System" },
    { property: "og:description", content: "A focused, consistent outline icon set for medical technology interfaces." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: IconsPage,
});

function IconsPage() {
  const [query, setQuery] = useState("");
  const icons = useMemo(() => Object.entries(iconSet).filter(([name]) => name.toLowerCase().includes(query.toLowerCase())), [query]);
  return <ShowcaseShell><PageBody><PageHeader eyebrow="Foundations / 03" title="Clear at a glance." description="A curated Lucide outline set for clinical actions, records, quality, and navigation. Pair unfamiliar icons with visible labels." />
    <div className="sticky top-24 z-20 -mx-1 bg-background p-1 lg:top-0"><div className="mt-8 max-w-md"><Input type="search" label="Search icons" placeholder="Try “quality” or “patient”" value={query} onChange={(event) => setQuery(event.target.value)} /></div></div>
    <p className="mb-5 mt-6 text-xs text-muted-foreground" aria-live="polite">{icons.length} of {Object.keys(iconSet).length} icons</p>
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6">{icons.map(([name, Icon]) => <Card key={name}><CardContent className="flex min-h-36 flex-col items-center justify-center gap-4 p-4 text-center"><Icon aria-hidden="true" className="size-6 text-primary" strokeWidth={1.75} /><code className="text-xs text-muted-foreground">{name}</code></CardContent></Card>)}</div>
    {icons.length === 0 && <div className="rounded-lg border border-dashed border-border p-12 text-center"><p className="font-display text-xl">No matching icons</p><p className="mt-2 text-sm text-muted-foreground">Try a broader clinical or interface term.</p></div>}
    <section className="mt-16"><h2 className="type-h2">Standard sizes</h2><Card className="mt-6"><CardContent className="flex flex-wrap items-end gap-10 p-8">{[["size-4", "16 px · Dense controls"], ["size-5", "20 px · Default actions"], ["size-6", "24 px · Feature icons"], ["size-8", "32 px · Empty states"]].map(([size, label]) => <div key={size} className="flex flex-col items-center gap-3"><iconSet.Activity aria-hidden="true" className={size} strokeWidth={1.75} /><span className="text-xs text-muted-foreground">{label}</span></div>)}</CardContent></Card></section>
  </PageBody></ShowcaseShell>;
}

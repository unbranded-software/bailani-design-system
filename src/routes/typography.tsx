import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent, Separator } from "@/index";
import { PageBody, PageHeader, ShowcaseShell } from "@/showcase/ShowcaseShell";

export const Route = createFileRoute("/typography")({
  head: () => ({ meta: [
    { title: "Typography — Bailani Design System" },
    { name: "description", content: "Cinzel display typography and Montserrat interface type for Bailani experiences." },
    { property: "og:title", content: "Typography — Bailani Design System" },
    { property: "og:description", content: "Editorial precision for headings, practical clarity for clinical interfaces." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: TypographyPage,
});

const scale = [
  { token: "type-display", label: "Display", className: "type-display", text: "Better outcomes" },
  { token: "type-h1", label: "Heading 1", className: "type-h1", text: "Precision in practice" },
  { token: "type-h2", label: "Heading 2", className: "type-h2", text: "Quality at every step" },
  { token: "type-h3", label: "Heading 3", className: "type-h3", text: "Near Patient Testing" },
  { token: "type-h4", label: "Heading 4", className: "type-h4 font-semibold", text: "Patient Care and Wellbeing" },
  { token: "text-lead", label: "Lead paragraph", className: "text-lead leading-7", text: "Trusted technology helps clinicians make informed decisions with confidence." },
  { token: "type-body", label: "Body", className: "type-body", text: "Fast, quality-assured results support timely treatment and a better experience for every patient." },
  { token: "text-caption", label: "Caption", className: "text-caption", text: "Result verified by a registered medical technologist." },
];

function TypographyPage() {
  return <ShowcaseShell><PageBody><PageHeader eyebrow="Foundations / 02" title="A voice of quiet authority." description="Cinzel brings editorial distinction to short display moments. Montserrat carries the working interface with clarity, warmth, and excellent readability." />
    <section className="py-12"><h2 className="type-h2 mb-3">Font Type Families</h2><p className="mb-6 text-sm text-muted-foreground">Cinzel for distinctive display moments; Montserrat for clear, everyday communication.</p><div className="grid gap-6 md:grid-cols-2"><Card><CardContent className="p-8"><p className="eyebrow text-steel">Display family</p><p className="mt-8 font-display text-5xl">Cinzel</p><div className="mt-4 space-y-1 font-display text-sm leading-6 text-muted-foreground"><p className="font-normal">Regular 400</p><p className="font-medium">Medium 500</p><p className="font-semibold">SemiBold 600</p><div aria-hidden="true" className="h-6" /></div><Separator className="mt-6" /><p className="mt-6 text-sm leading-6 text-muted-foreground">Brand names, display headings, editorial titles.</p></CardContent></Card><Card><CardContent className="p-8"><p className="eyebrow text-steel">Interface family</p><p className="mt-8 font-sans text-5xl font-medium">Montserrat</p><div className="mt-4 space-y-1 font-sans text-sm leading-6 text-muted-foreground"><p className="font-normal">Regular 400</p><p className="font-medium">Medium 500</p><p className="font-semibold">SemiBold 600</p><p className="font-bold">Bold 700</p></div><Separator className="mt-6" /><p className="mt-6 text-sm leading-6 text-muted-foreground">Body copy, controls, labels, tables, and data.</p></CardContent></Card></div></section>
    <section className="py-8"><h2 className="type-h2 mb-3">Type scale</h2><p className="mb-6 text-sm text-muted-foreground">A balanced hierarchy of headings, body text, and captions.</p><Card><CardContent className="divide-y divide-border p-0">{scale.map((item) => <div key={item.token} className="grid gap-4 p-6 lg:grid-cols-4 lg:items-center"><div><p className="text-sm font-semibold">{item.label}</p><code className="mt-1 block text-xs text-steel">{item.token}</code></div><p className={`${item.className} lg:col-span-3`}>{item.text}</p></div>)}</CardContent></Card></section>
    <section className="grid grid-cols-1 gap-16 py-12"><div className="pt-4 pb-12"><h2 className="type-h2 mb-3">Editorial details</h2><p className="mb-6 text-sm text-muted-foreground">Use a steel rule for short, meaningful quotations.</p><Separator /><div className="mt-8 space-y-10"><div><h3 className="eyebrow mb-4 text-steel">Single line</h3><blockquote className="border-l-2 border-steel pl-6 font-display text-2xl leading-9">“Our values. Our promise. Better together.”</blockquote></div><div><h3 className="eyebrow mb-4 text-steel">Multi line</h3><blockquote className="max-w-xl border-l-2 border-steel pl-6 font-display text-2xl leading-9">“Precision in every result. Quality in every decision. Together, we bring confidence to care and a better experience to every patient.”</blockquote></div></div></div><div><h2 className="type-h2 mb-3">Inline styles</h2><p className="mb-6 text-sm text-muted-foreground">Use links, code references, and lists to bring clarity to supporting text.</p><Separator /><p className="mt-6 text-sm leading-7">Review the <a href="#quality" className="font-medium text-primary underline decoration-steel underline-offset-4">quality control record</a> before releasing results. Use <code className="rounded-sm bg-muted px-1.5 py-1 font-mono text-xs">QC-2026-041</code> to reference the control sample.</p><ul className="mt-5 list-disc space-y-2 pl-5 text-sm leading-6"><li>Verify patient identifiers</li><li>Review internal quality control</li><li>Authorize the final result</li></ul></div></section>
    <Separator /><p className="eyebrow mt-8 text-primary">Precision • Quality • Wellbeing</p>
  </PageBody></ShowcaseShell>;
}

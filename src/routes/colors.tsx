import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Check, Copy } from "lucide-react";
import { PageBody, PageHeader, ShowcaseShell } from "@/showcase/ShowcaseShell";
import { cn } from "@/lib/utils";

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

type SwatchItem = { name: string; role: string; className: string; variable?: string };

const initiallyLight = new Set(["bg-silver", "bg-white", "bg-background", "bg-card", "bg-secondary", "bg-muted", "bg-accent", "bg-border", "bg-input"]);

function colorVariable(item: SwatchItem) {
  return item.variable ?? `--${item.name.replace("bg-", "")}`;
}

function isLightColor(hex: string) {
  const channels = hex.replace("#", "").match(/.{2}/g)?.map(channel => Number.parseInt(channel, 16) / 255);
  if (!channels || channels.length !== 3) return false;
  const [red = 0, green = 0, blue = 0] = channels.map(channel => channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4);
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue > 0.45;
}

function SwatchGrid({ items }: { items: SwatchItem[] }) {
  const [codes, setCodes] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState<string | null>(null);

  useEffect(() => {
    const updateCodes = () => {
      const rootStyles = getComputedStyle(document.documentElement);
      setCodes(Object.fromEntries(items.map(item => {
        const variable = colorVariable(item);
        return [item.name, rootStyles.getPropertyValue(variable).trim().toUpperCase() || variable];
      })));
    };
    updateCodes();
    const observer = new MutationObserver(updateCodes);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, [items]);

  const copyCode = async (name: string, code: string) => {
    await navigator.clipboard.writeText(code);
    setCopied(name);
    window.setTimeout(() => setCopied(current => current === name ? null : current), 1600);
  };

  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {items.map(item => {
        const variable = colorVariable(item);
        const code = codes[item.name] ?? variable;
        const light = code.startsWith("#") ? isLightColor(code) : initiallyLight.has(item.name);
        const isCopied = copied === item.name;
        return (
          <button
            key={item.name}
            type="button"
            onClick={() => void copyCode(item.name, code)}
            aria-label={`Copy ${item.name} colour code ${code}`}
            className={cn(
              "group flex min-h-64 w-full flex-col justify-between overflow-hidden rounded-lg border border-border p-6 text-left shadow-sm outline-none transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
              item.className,
              light ? "text-navy" : "text-white",
            )}
          >
            <span className="flex w-full items-start justify-between gap-4">
              <span className="font-mono text-sm font-semibold">{item.name}</span>
              {isCopied ? <Check className="size-5 shrink-0" aria-hidden="true" /> : <Copy className="size-5 shrink-0 opacity-70 transition-opacity group-hover:opacity-100" aria-hidden="true" />}
            </span>
            <span className="mt-8 block">
              <span className="block font-mono text-3xl font-semibold tracking-tight">{code}</span>
              <span className="mt-2 block font-mono text-xs opacity-70">{variable}</span>
            </span>
            <span className="mt-8 block border-t border-current/20 pt-4 text-xs leading-5 opacity-80">
              {isCopied ? "Colour code copied" : item.role}
            </span>
          </button>
        );
      })}
    </div>
  );
}

function ColorsPage() {
  return <ShowcaseShell><PageBody><PageHeader eyebrow="Foundations / 01" title="Color with clinical purpose." description="A restrained palette derived from Bailani’s identity. Select any colour card to copy its current hex code." />
    <section className="py-12"><div className="mb-6"><h2 className="type-h2">Brand palette</h2><p className="mt-2 text-sm text-muted-foreground">The four source colors, preserved exactly.</p></div><SwatchGrid items={brandColors} /></section>
    <section className="py-12"><div className="mb-6"><h2 className="type-h2">Color pairings</h2><p className="mt-2 text-sm text-muted-foreground">Approved foreground and background combinations for clear, readable communication.</p></div><div className="grid gap-6 md:grid-cols-2"><div className="rounded-lg bg-primary p-8 text-primary-foreground"><p className="eyebrow opacity-75">Primary pairing</p><h3 className="type-h3 mt-4">Trust at the point of care.</h3><p className="mt-3 text-sm leading-6 opacity-80">Primary foreground on primary background.</p></div><div className="rounded-lg bg-secondary p-8 text-secondary-foreground"><p className="eyebrow text-steel">Secondary pairing</p><h3 className="type-h3 mt-4">Supporting information, clearly read.</h3><p className="mt-3 text-sm leading-6 opacity-80">Secondary foreground on secondary background.</p></div></div></section>
    <section className="py-12"><div className="mb-6"><h2 className="type-h2">Semantic tokens</h2><p className="mt-2 text-sm text-muted-foreground">Theme-aware roles for product surfaces, text, actions, and feedback. Codes update with the selected theme.</p></div><SwatchGrid items={semanticColors} /></section>
  </PageBody></ShowcaseShell>;
}

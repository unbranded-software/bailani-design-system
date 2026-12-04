import { useState, type ReactNode } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/index";

export function CodeSnippet({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };
  return (
    <details className="group mt-6 rounded-md border border-border bg-muted">
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 px-4 text-xs font-semibold text-muted-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring">
        View usage
        <span className="transition-transform group-open:rotate-45">+</span>
      </summary>
      <div className="relative border-t border-border">
        <pre className="overflow-x-auto p-4 pr-16 text-xs leading-6 text-foreground"><code>{code}</code></pre>
        <Button variant="ghost" size="icon" onClick={copy} aria-label={copied ? "Usage copied" : "Copy usage"} className="absolute right-2 top-2 size-9">{copied ? <Check /> : <Copy />}</Button>
      </div>
    </details>
  );
}

export function ComponentSection({ id, title, description, code, children }: { id: string; title: string; description: string; code: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-8 border-b border-border py-12 first:pt-0 last:border-0">
      <div className="mb-8 max-w-3xl">
        <p className="eyebrow text-steel">Component</p>
        <h2 className="type-h2 mt-2">{title}</h2>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">{description}</p>
      </div>
      {children}
      <CodeSnippet code={code} />
    </section>
  );
}

export function Specimen({ label, children, className = "" }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div className={`flex min-h-28 flex-col gap-4 rounded-md border border-border bg-card p-5 ${className}`}>
      <div className="flex flex-1 items-center justify-center gap-3">{children}</div>
      <p className="text-caption text-muted-foreground">{label}</p>
    </div>
  );
}

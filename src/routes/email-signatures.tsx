import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Check, Copy, Download } from "lucide-react";
import { Alert, Badge, Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/index";
import { CodeSnippet } from "@/showcase/ComponentSection";
import { PageBody, PageHeader, ShowcaseShell } from "@/showcase/ShowcaseShell";

export const Route = createFileRoute("/email-signatures")({
  head: () => ({
    meta: [
      { title: "Email signatures — Bailani Design System" },
      { name: "description", content: "Branded HTML email signatures for Helen Bailanis Brown and Hera Stavrinos, with downloadable code and hosted portraits." },
      { property: "og:title", content: "Email signatures — Bailani Design System" },
      { property: "og:description", content: "Consistent Bailani sign-offs with original brand artwork, professional portraits, and copyable HTML." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EmailSignaturesPage,
});

const signatures = [
  {
    id: "helen",
    name: "Helen Bailanis Brown",
    role: "Founder",
    file: "/email-signatures/helen-bailanis-brown.html",
    filename: "helen-bailanis-brown.html",
    description: "Founder signature with HPCSA registration, independent practice number, qualifications, and operations expertise.",
  },
  {
    id: "hera",
    name: "Hera Stavrinos",
    role: "Director Regulatory, Compliance and Quality · COO",
    file: "/email-signatures/hera-stavrinos.html",
    filename: "hera-stavrinos.html",
    description: "Leadership signature covering regulatory compliance, accreditation, quality standards, and laboratory operations.",
  },
] as const;

type Signature = (typeof signatures)[number];

function SignatureCard({ signature }: { signature: Signature }) {
  const [html, setHtml] = useState<string | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(signature.file)
      .then((response) => {
        if (!response.ok) throw new Error(`Unable to load ${signature.filename}`);
        return response.text();
      })
      .then((source) => {
        if (active) setHtml(source);
      })
      .catch(() => {
        if (active) setLoadError(true);
      });
    return () => {
      active = false;
    };
  }, [signature.file, signature.filename]);

  const emailHtml = html?.replaceAll('src="/email-assets/', `src="${window.location.origin}/email-assets/`) ?? "";

  const copyHtml = async () => {
    if (!emailHtml) return;
    await navigator.clipboard.writeText(emailHtml);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  const downloadHtml = () => {
    if (!emailHtml) return;
    const url = URL.createObjectURL(new Blob([emailHtml], { type: "text/html;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = signature.filename;
    anchor.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 0);
  };

  return (
    <Card id={signature.id} className="scroll-mt-8 overflow-hidden">
      <CardHeader className="gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <CardTitle>{signature.name}</CardTitle>
            <Badge variant="info">HTML signature</Badge>
          </div>
          <CardDescription className="mt-2">{signature.role}</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <p className="max-w-3xl text-sm leading-6 text-muted-foreground">{signature.description}</p>
        <div className="mt-6 overflow-x-auto rounded-md border border-border bg-white p-4">
          <iframe
            src={signature.file}
            title={`${signature.name} email signature preview`}
            className="h-[300px] w-[760px] max-w-none border-0 bg-white"
          />
        </div>
        <div className="mt-5 flex flex-wrap gap-3">
          <Button onClick={copyHtml} disabled={!emailHtml} leftIcon={copied ? <Check /> : <Copy />}>
            {copied ? "HTML copied" : "Copy HTML"}
          </Button>
          <Button onClick={downloadHtml} disabled={!emailHtml} variant="outline" leftIcon={<Download />}>
            Download HTML
          </Button>
        </div>
        {loadError ? (
          <Alert variant="destructive" title="HTML could not be loaded" className="mt-6">
            Open the source file directly from public/email-signatures/{signature.filename}.
          </Alert>
        ) : (
          <CodeSnippet code={emailHtml || "Loading HTML…"} />
        )}
      </CardContent>
    </Card>
  );
}

function EmailSignaturesPage() {
  return (
    <ShowcaseShell>
      <PageBody>
        <PageHeader
          eyebrow="Brand applications / Email"
          title="A consistent sign-off."
          description="Two production-ready signatures combine the supplied portraits and original Bailani symbol with compact, email-client-friendly table layouts. Preview each one, copy its HTML, or download the source file."
        />
        <Alert title="Copy or download from the published site" className="mt-8">
          The buttons generate absolute image URLs from the current site address. Use them after publishing so recipients can load the portraits and logo; the same images are stored in public/email-assets/ for GitHub.
        </Alert>
        <div className="mt-10 space-y-10">
          {signatures.map((signature) => <SignatureCard key={signature.id} signature={signature} />)}
        </div>
        <section className="mt-12 border-t border-border pt-8">
          <h2 className="type-h3">Add a signature to your email</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-7 text-muted-foreground">
            <li>Publish the site, then copy or download the HTML from this page.</li>
            <li>For an HTML-aware signature editor, paste in the table markup. Otherwise, open the HTML file, select the rendered signature, and copy it.</li>
            <li>Paste the signature into your email client and send a test email to confirm that every image loads for a recipient.</li>
          </ol>
          <p className="mt-5 text-sm leading-7 text-muted-foreground">The source files live in <code className="rounded-sm bg-muted px-1.5 py-0.5 text-xs text-foreground">public/email-signatures/</code>, with all images in <code className="rounded-sm bg-muted px-1.5 py-0.5 text-xs text-foreground">public/email-assets/</code>.</p>
        </section>
      </PageBody>
    </ShowcaseShell>
  );
}

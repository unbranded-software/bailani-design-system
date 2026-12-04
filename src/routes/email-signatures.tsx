import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Check, Copy, Download } from "lucide-react";
import { Alert, Badge, Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Input } from "@/index";
import { publicImageFolder, signatureExport } from "@/showcase/emailSignatureExport";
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
    id: "helen-brand-lockup",
    name: "Helen Bailanis Brown",
    role: "Founder",
    design: "Colour lockup",
    file: "/email-signatures/helen-bailanis-brown-brand-lockup.html",
    filename: "helen-bailanis-brown-brand-lockup.html",
    previewHeight: 430,
    description: "A spacious colour logo lockup with the complete tagline, followed by Helen’s portrait, registration, qualifications, and operations expertise.",
  },
  {
    id: "hera-reversed-navy",
    name: "Hera Stavrinos",
    role: "Director Regulatory, Compliance and Quality · COO",
    design: "Reversed navy",
    file: "/email-signatures/hera-stavrinos-reversed-navy.html",
    filename: "hera-stavrinos-reversed-navy.html",
    previewHeight: 440,
    description: "The white logo and tagline reversed on Deep Navy Blue, with Hera’s regulatory, compliance, accreditation, and quality credentials.",
  },
  {
    id: "helen",
    name: "Helen Bailanis Brown",
    role: "Founder",
    design: "Classic light",
    file: "/email-signatures/helen-bailanis-brown.html",
    filename: "helen-bailanis-brown.html",
    previewHeight: 390,
    description: "The original founder signature, now with a full-width logo footer that gives the symbol, wordmark, and tagline enough room.",
  },
  {
    id: "hera",
    name: "Hera Stavrinos",
    role: "Director Regulatory, Compliance and Quality · COO",
    design: "Classic light",
    file: "/email-signatures/hera-stavrinos.html",
    filename: "hera-stavrinos.html",
    previewHeight: 370,
    description: "The original leadership signature, now with an uncrowded logo footer and the complete regulatory and quality details.",
  },
] as const;

type Signature = (typeof signatures)[number];

function SignatureCard({ signature, imageFolder, verified }: { signature: Signature; imageFolder: string; verified: boolean }) {
  const [html, setHtml] = useState<string | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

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

  const exported = html && publicImageFolder(imageFolder) ? signatureExport(html, imageFolder) : null;
  const emailHtml = verified ? exported?.snippet ?? "" : "";

  const copyHtml = async (rendered = false) => {
    if (!emailHtml) return;
    try {
      setCopyError(false);
      if (rendered) {
        const parsed = new DOMParser().parseFromString(emailHtml, "text/html");
        await navigator.clipboard.write([new ClipboardItem({
          "text/html": new Blob([emailHtml], { type: "text/html" }),
          "text/plain": new Blob([parsed.body.innerText], { type: "text/plain" }),
        })]);
      } else {
        await navigator.clipboard.writeText(emailHtml);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopyError(true);
    }
  };

  const downloadHtml = (fullDocument = false) => {
    if (!emailHtml) return;
    const url = URL.createObjectURL(new Blob([fullDocument ? exported?.document ?? emailHtml : emailHtml], { type: "text/html;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = fullDocument ? signature.filename : signature.filename.replace(".html", "-snippet.html");
    anchor.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 0);
  };

  return (
    <Card id={signature.id} className="scroll-mt-8 overflow-hidden">
      <CardHeader className="gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <CardTitle>{signature.name}</CardTitle>
            <Badge variant="info">{signature.design}</Badge>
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
            className="w-[760px] max-w-none border-0 bg-white"
            style={{ height: signature.previewHeight }}
          />
        </div>
        <div className="mt-5 flex flex-wrap gap-3">
          <Button onClick={() => copyHtml()} disabled={!emailHtml} leftIcon={copied ? <Check /> : <Copy />}>
            {copied ? "HTML copied" : "Copy signature HTML"}
          </Button>
          <Button onClick={() => copyHtml(true)} disabled={!emailHtml} variant="outline" leftIcon={<Copy />}>
            Copy for Gmail / Outlook
          </Button>
          <Button onClick={() => downloadHtml()} disabled={!emailHtml} variant="outline" leftIcon={<Download />}>
            Download snippet
          </Button>
          <Button onClick={() => downloadHtml(true)} disabled={!emailHtml} variant="ghost" leftIcon={<Download />}>
            Download full HTML
          </Button>
        </div>
        {copyError && <Alert variant="destructive" title="Copy was blocked" className="mt-6">Download the full HTML, open it in a browser, and copy the rendered signature instead.</Alert>}
        {loadError ? (
          <Alert variant="destructive" title="HTML could not be loaded" className="mt-6">
            Open the source file directly from public/email-signatures/{signature.filename}.
          </Alert>
        ) : (
          emailHtml ? <CodeSnippet code={emailHtml} /> : null
        )}
      </CardContent>
    </Card>
  );
}

function EmailSignaturesPage() {
  const [imageFolder, setImageFolder] = useState("");
  const [checkedFolder, setCheckedFolder] = useState("");
  const [checking, setChecking] = useState(false);
  const [checkError, setCheckError] = useState("");
  useEffect(() => {
    const folder = publicImageFolder(`${window.location.origin}/email-assets`);
    if (folder) setImageFolder(folder);
  }, []);
  const folder = publicImageFolder(imageFolder);
  const verified = Boolean(folder && folder === checkedFolder);
  const checkImages = async () => {
    if (!folder) return;
    setChecking(true);
    setCheckedFolder("");
    setCheckError("");
    const filenames = ["bailani-logo.png", "bailani-white-logo.png", "helen-portrait.png", "hera-portrait.png"];
    const results = await Promise.all(filenames.map(filename => new Promise<boolean>(resolve => {
      const image = new Image();
      const timeout = window.setTimeout(() => resolve(false), 10000);
      const finish = (success: boolean) => { window.clearTimeout(timeout); resolve(success); };
      image.onload = () => finish(image.naturalWidth > 0);
      image.onerror = () => finish(false);
      image.src = `${folder}/${filename}`;
    })));
    if (results.every(Boolean)) setCheckedFolder(folder);
    else setCheckError(`Images could not load: ${filenames.filter((_, index) => !results[index]).join(", ")}. Check the public folder address and access permissions.`);
    setChecking(false);
  };
  return (
    <ShowcaseShell>
      <PageBody>
        <PageHeader
          eyebrow="Brand applications / Email"
          title="A consistent sign-off."
          description="Helen Bailanis Brown and Hera Stavrinos · Colour lockup, reversed navy, and classic light signatures."
        />
        <Alert title="Public image hosting required" className="mt-8">
          Your GitHub screenshot shows a private repository. A folder named public does not make its files public, and preview links require a login. Publish this website with public access or host the four images on an existing public website; releasing the design system alone does not host email images.
        </Alert>
        <section className="mt-8 space-y-4 border-b border-border pb-8">
          <label htmlFor="image-folder" className="text-sm font-semibold">Public HTTPS image folder</label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Input id="image-folder" type="url" value={imageFolder} onChange={event => { setImageFolder(event.target.value); setCheckError(""); }} aria-describedby="image-folder-help" />
            <Button onClick={checkImages} disabled={!folder || checking} leftIcon={<Check />}>{checking ? "Checking images…" : "Check images"}</Button>
          </div>
          <p id="image-folder-help" className="text-sm text-muted-foreground">Use the published website address followed by /email-assets. Confirm each image also opens in a private browser window without signing in.</p>
          {imageFolder && !folder && <Alert variant="destructive" title="Public HTTPS address needed">GitHub file pages, preview links, and local addresses cannot be used for recipients.</Alert>}
          {checkError && <Alert variant="destructive" title="Images unavailable">{checkError}</Alert>}
          {verified && <Alert title="All four images loaded">The export buttons now use this image folder. Send a test email to confirm recipient access.</Alert>}
        </section>
        <div className="mt-10 space-y-10">
          {signatures.map((signature) => <SignatureCard key={signature.id} signature={signature} imageFolder={imageFolder} verified={verified} />)}
        </div>
        <section className="mt-12 border-t border-border pt-8">
          <h2 className="type-h3">Add a signature to your email</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-7 text-muted-foreground">
            <li>Host the images publicly, enter the image folder above, and check the images.</li>
            <li>Use only the table snippet in an HTML-aware editor—not the doctype, html, head, or body tags. For Gmail or Outlook’s visual signature editor, use Copy for Gmail / Outlook and paste the rendered signature, not source code.</li>
            <li>Paste the signature into your email client and send a test email to confirm that every image loads for a recipient.</li>
          </ol>
          <p className="mt-5 text-sm leading-7 text-muted-foreground">The source files live in <code className="rounded-sm bg-muted px-1.5 py-0.5 text-xs text-foreground">public/email-signatures/</code>, with all images in <code className="rounded-sm bg-muted px-1.5 py-0.5 text-xs text-foreground">public/email-assets/</code>.</p>
        </section>
      </PageBody>
    </ShowcaseShell>
  );
}

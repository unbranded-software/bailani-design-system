import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Check, ChevronDown, ChevronUp, Copy, Download, ExternalLink } from "lucide-react";
import { Alert, Badge, Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Input } from "@/index";
import { emailImageFilenames, githubRawImageFolder, publicImageFolder, signatureExport, signaturePreviewDocument } from "@/showcase/emailSignatureExport";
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
    id: "hera-brand-lockup",
    name: "Hera Stavrinos",
    role: "Director Regulatory, Compliance and Quality · COO",
    design: "Colour lockup",
    file: "/email-signatures/hera-stavrinos-brand-lockup.html",
    filename: "hera-stavrinos-brand-lockup.html",
    previewHeight: 430,
    description: "The same spacious colour logo lockup and complete tagline, paired with Hera’s portrait and regulatory, compliance, accreditation, and quality credentials.",
  },
  {
    id: "helen-reversed-navy",
    name: "Helen Bailanis Brown",
    role: "Founder",
    design: "Reversed navy",
    file: "/email-signatures/helen-bailanis-brown-reversed-navy.html",
    filename: "helen-bailanis-brown-reversed-navy.html",
    previewHeight: 440,
    description: "The white logo and complete tagline reversed on Deep Navy Blue, followed by Helen’s portrait, registration, qualifications, and operations expertise.",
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

function SignatureCard({ signature, imageFolder, dark }: { signature: Signature; imageFolder: string; dark: boolean }) {
  const [html, setHtml] = useState<string | null>(null);
  const previewRef = useRef<HTMLIFrameElement>(null);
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

  useEffect(() => {
    const frame = previewRef.current;
    if (!frame || !html) return;
    const updateHeight = () => {
      const document = frame.contentDocument;
      if (!document?.body) return;
      const height = Math.ceil(document.body.getBoundingClientRect().height);
      if (height > 0 && frame.style.height !== `${height}px`) frame.style.height = `${height}px`;
    };
    const observer = new ResizeObserver(updateHeight);
    const handleLoad = () => {
      updateHeight();
      if (frame.contentDocument?.body) observer.observe(frame.contentDocument.body);
    };
    frame.addEventListener("load", handleLoad);
    window.addEventListener("resize", updateHeight);
    handleLoad();
    return () => {
      observer.disconnect();
      frame.removeEventListener("load", handleLoad);
      window.removeEventListener("resize", updateHeight);
    };
  }, [html, dark]);

  const exported = html && publicImageFolder(imageFolder) ? signatureExport(html, imageFolder) : null;
  const emailHtml = exported?.snippet ?? "";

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
        <div className="mt-6 overflow-hidden rounded-md border border-border bg-background p-0">
          <iframe
            ref={previewRef}
            srcDoc={html ? signaturePreviewDocument(html, dark) : ""}
            title={`${signature.name} email signature preview`}
            className="block w-full max-w-full border-0 bg-background"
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

type ImageStatus = "checking" | "loaded" | "failed";

function loadImage(url: string) {
  return new Promise<boolean>(resolve => {
    const image = new Image();
    const timeout = window.setTimeout(() => resolve(false), 10000);
    const finish = (success: boolean) => { window.clearTimeout(timeout); resolve(success); };
    image.onload = () => finish(image.naturalWidth > 0);
    image.onerror = () => finish(false);
    image.src = `${url}?check=${Date.now()}`;
  });
}

function EmailSignaturesPage() {
  const [imageFolder, setImageFolder] = useState(githubRawImageFolder);
  const [statuses, setStatuses] = useState<Record<string, ImageStatus>>({});
  const [dark, setDark] = useState(false);
  const folder = publicImageFolder(imageFolder);
  const checking = Object.values(statuses).includes("checking");
  const allLoaded = emailImageFilenames.every(filename => statuses[filename] === "loaded");
  const anyFailed = Object.values(statuses).includes("failed");

  const checkImages = async (target = folder) => {
    if (!target) return;
    setStatuses(Object.fromEntries(emailImageFilenames.map(filename => [filename, "checking" as const])));
    const results = await Promise.all(emailImageFilenames.map(filename => loadImage(`${target}/${filename}`)));
    setStatuses(Object.fromEntries(emailImageFilenames.map((filename, index) => [filename, results[index] ? "loaded" as const : "failed" as const])));
  };

  useEffect(() => {
    void checkImages(publicImageFolder(githubRawImageFolder));
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const updateTheme = () => setDark(root.classList.contains("dark"));
    updateTheme();
    const observer = new MutationObserver(updateTheme);
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  return (
    <ShowcaseShell>
      <PageBody>
        <PageHeader
          eyebrow="Brand applications / Email"
          title="A consistent sign-off."
          description="Helen Bailanis Brown and Hera Stavrinos · Colour lockup, reversed navy, and classic light signatures."
        />
        <details className="mt-8 border-b border-border pb-8">
          <summary className="flex w-full cursor-pointer list-none items-center justify-end gap-2 rounded-sm text-sm font-medium text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
            Public image folder and raw image links
            <ChevronDown data-chevron="closed" className="size-4 shrink-0 [details[open]_&]:hidden" aria-hidden="true" />
            <ChevronUp data-chevron="open" className="hidden size-4 shrink-0 [details[open]_&]:block" aria-hidden="true" />
          </summary>
          <div className="mt-6 space-y-4">
          <label htmlFor="image-folder" className="text-sm font-semibold">Image folder used in the signature code</label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Input id="image-folder" type="url" value={imageFolder} onChange={event => { setImageFolder(event.target.value); setStatuses({}); }} aria-describedby="image-folder-help" />
            <Button type="button" onClick={() => void checkImages()} disabled={!folder || checking} leftIcon={<Check />}>{checking ? "Checking images…" : "Check images"}</Button>
          </div>
          <p id="image-folder-help" className="text-sm text-muted-foreground">Defaults to the raw GitHub folder for <code className="rounded-sm bg-muted px-1.5 py-0.5 text-xs text-foreground">public/email-assets</code> on the main branch. Every copy and download below uses this folder.</p>
          {imageFolder && !folder && <Alert variant="destructive" title="Public HTTPS address needed">GitHub file pages, preview links, and local addresses cannot be used for recipients. Use a raw.githubusercontent.com address instead.</Alert>}
          {folder && (
            <div>
              <h2 className="text-sm font-semibold">Raw image links</h2>
              <ul className="mt-3 divide-y divide-border rounded-md border border-border">
                {emailImageFilenames.map(filename => {
                  const status = statuses[filename];
                  return (
                    <li key={filename} className="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                      <a href={`${folder}/${filename}`} target="_blank" rel="noreferrer" className="inline-flex min-w-0 items-center gap-2 break-all text-sm text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                        <ExternalLink className="size-4 shrink-0" aria-hidden="true" />
                        {`${folder}/${filename}`}
                      </a>
                      {status && (
                        <Badge variant={status === "loaded" ? "success" : status === "failed" ? "destructive" : "neutral"} className="shrink-0 self-start sm:self-auto">
                          {status === "loaded" ? "Public" : status === "failed" ? "Not found" : "Checking…"}
                        </Badge>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
          {allLoaded && <Alert variant="success" title="All four images are public">The signature code below will show these images to email recipients.</Alert>}
          {anyFailed && !checking && (
            <Alert variant="warning" title="GitHub is not sharing these images yet">
              GitHub shows “404: Not Found” for raw links while the repository is private. To make them public, open the repository on GitHub, go to Settings → Danger Zone → Change visibility → Make public, then press Check images again. The code below already uses these links, so it will work as soon as the images are public.
            </Alert>
          )}
          </div>
        </details>
        <div className="mt-10 space-y-10">
          {signatures.map((signature) => <SignatureCard key={signature.id} signature={signature} imageFolder={imageFolder} dark={dark} />)}
        </div>
        <section className="mt-12 border-t border-border pt-8">
          <h2 className="type-h3">Add a signature to your email</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-7 text-muted-foreground">
            <li>Make the GitHub repository public (or enter another public image folder above), then press Check images until all four links show Public.</li>
            <li>Use only the table snippet in an HTML-aware editor—not the doctype, html, head, or body tags. For Gmail or Outlook’s visual signature editor, use Copy for Gmail / Outlook and paste the rendered signature, not source code.</li>
            <li>Paste the signature into your email client and send a test email to confirm that every image loads for a recipient.</li>
          </ol>
          <p className="mt-5 text-sm leading-7 text-muted-foreground">Previews follow the theme toggle. Exported signatures include dark-mode styling for compatible email apps; apps that strip style blocks keep the light design.</p>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">The source files live in <code className="rounded-sm bg-muted px-1.5 py-0.5 text-xs text-foreground">public/email-signatures/</code>, with all images in <code className="rounded-sm bg-muted px-1.5 py-0.5 text-xs text-foreground">public/email-assets/</code>.</p>
        </section>
      </PageBody>
    </ShowcaseShell>
  );
}

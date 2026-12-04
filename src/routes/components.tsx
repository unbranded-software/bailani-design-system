import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Download, Plus, Search } from "lucide-react";
import {
  Accordion, Alert, Avatar, Badge, BrandLogo, Breadcrumb, Button, buttonVariants, CallToAction, Card,
  CardContent, CardDescription, CardFooter, CardHeader, CardTitle, Checkbox,
  Dialog, Input, Progress, Select, Separator, Skeleton, Switch, Table,
  TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow, Tabs, Textarea,
} from "@/index";
import { ComponentSection, Specimen } from "@/showcase/ComponentSection";
import { PageBody, PageHeader, ShowcaseShell } from "@/showcase/ShowcaseShell";

export const Route = createFileRoute("/components")({
  head: () => ({ meta: [
    { title: "Components — Bailani Design System" },
    { name: "description", content: "Live examples, variants, states, and usage for every Bailani starter component." },
    { property: "og:title", content: "Components — Bailani Design System" },
    { property: "og:description", content: "Accessible clinical interface components, built with Bailani tokens." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ComponentsPage,
});

const componentLinks = [
  ["brand-logo", "Brand logo"], ["button", "Button"], ["badge", "Badge"], ["card", "Card"],
  ["input", "Input"], ["textarea", "Textarea"], ["select", "Select"], ["checkbox", "Checkbox"],
  ["switch", "Switch"], ["alert", "Alert"], ["tabs", "Tabs"], ["accordion", "Accordion"],
  ["dialog", "Dialog"], ["progress", "Progress"], ["avatar", "Avatar"], ["table", "Table"],
  ["separator", "Separator"], ["skeleton", "Skeleton"], ["breadcrumb", "Breadcrumb"], ["call-to-action", "Call to action"],
] as const;

const practiceOptions = [
  { value: "arcadia", label: "Arcadia Specialist Clinic" },
  { value: "hatfield", label: "Hatfield Family Practice" },
  { value: "centurion", label: "Centurion Day Clinic" },
];

function ComponentsPage() {
  const [query, setQuery] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const visibleLinks = useMemo(() => componentLinks.filter(([, label]) => label.toLowerCase().includes(query.toLowerCase())), [query]);
  return (
    <ShowcaseShell><PageBody>
      <PageHeader eyebrow="Library / 20 patterns" title="Built for confident care." description="Every starter component is live, theme-aware, and composed from Bailani tokens. Try the controls, inspect their states, and copy a usage example." />
      <div className="mt-10 grid items-start gap-10 xl:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="top-8 z-10 rounded-lg border border-border bg-card p-4 xl:sticky">
          <Input type="search" aria-label="Search components" placeholder="Find a component" value={query} onChange={(event) => setQuery(event.target.value)} size="sm" />
          <nav aria-label="Component index" className="mt-4 flex max-h-[70vh] flex-wrap gap-1 overflow-y-auto xl:flex-col">
            {visibleLinks.map(([id, label]) => <a key={id} href={`#${id}`} className="rounded-md px-3 py-2 text-xs font-medium text-muted-foreground outline-none transition-colors hover:bg-secondary hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring">{label}</a>)}
            {visibleLinks.length === 0 && <p className="p-3 text-xs text-muted-foreground">No components match “{query}”.</p>}
          </nav>
        </aside>
        <div className="min-w-0">
          <ComponentSection id="brand-logo" title="Brand logo" description="The supplied symbol paired with the approved Cinzel and Montserrat lockup. Choose the artwork for the surface; never recolor it." code={`<BrandLogo variant="colour" size="md" showTagline />\n<BrandLogo variant="white" size="lg" />`}>
            <div className="grid gap-4 2xl:grid-cols-2"><Specimen label="Colour · large with tagline" className="min-h-44"><BrandLogo size="lg" showTagline /></Specimen><Specimen label="White · reversed on navy" className="min-h-44 bg-navy [&_p]:text-white/60"><BrandLogo variant="white" size="lg" /></Specimen><Specimen label="Black · monochrome" className="bg-white [&_p]:text-navy"><BrandLogo variant="black" size="md" /></Specimen><Specimen label="Colour · compact"><BrandLogo size="sm" /></Specimen></div>
          </ComponentSection>

          <ComponentSection id="button" title="Button" description="Use one primary action per decision point. Secondary, outline, and ghost variants establish hierarchy without introducing new colors." code={`<Button leftIcon={<Plus />}>Add practice</Button>\n<Button variant="outline">Export record</Button>\n<Button loading>Saving results</Button>`}>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <Specimen label="Primary · default"><Button leftIcon={<Plus />}>Add practice</Button></Specimen>
              <Specimen label="Secondary"><Button variant="secondary">View quality log</Button></Specimen>
              <Specimen label="Outline"><Button variant="outline" leftIcon={<Download />}>Export report</Button></Specimen>
              <Specimen label="Ghost"><Button variant="ghost">View details</Button></Specimen>
              <Specimen label="Destructive"><Button variant="destructive">Delete draft</Button></Specimen>
              <Specimen label="Loading"><Button loading>Saving results</Button></Specimen>
              <Specimen label="Disabled"><Button disabled>Authorize result</Button></Specimen>
              <Specimen label="Focus visible"><Button className="ring-2 ring-ring ring-offset-2 ring-offset-background">Review result</Button></Specimen>
              <Specimen label="Small / large"><div className="flex flex-wrap items-center justify-center gap-2"><Button size="sm">Small</Button><Button size="lg">Large</Button></div></Specimen>
              <Specimen label="Icon only"><Button size="icon" aria-label="Add a new result"><Plus /></Button></Specimen>
            </div>
          </ComponentSection>

          <ComponentSection id="badge" title="Badge" description="Short status labels for records and workflows. Icons reinforce meaning so status never depends on color alone." code={`<Badge variant="success"><Check /> Verified</Badge>\n<Badge variant="warning">Review pending</Badge>`}>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5"><Specimen label="Neutral"><Badge>Draft</Badge></Specimen><Specimen label="Information"><Badge variant="info">Near patient</Badge></Specimen><Specimen label="Success"><Badge variant="success"><Check />Verified</Badge></Specimen><Specimen label="Warning"><Badge variant="warning">QC pending</Badge></Specimen><Specimen label="Destructive"><Badge variant="destructive">Rejected</Badge></Specimen></div>
          </ComponentSection>

          <ComponentSection id="card" title="Card" description="Group related information without crowding the canvas. Use outlined for most content, elevated for focused tasks, and quiet for secondary groups." code={`<Card>\n  <CardHeader><CardTitle>Quality control</CardTitle></CardHeader>\n  <CardContent>All controls are within range.</CardContent>\n</Card>`}>
            <div className="grid gap-5 lg:grid-cols-3">{(["outlined", "elevated", "quiet"] as const).map((variant) => <Card key={variant} variant={variant}><CardHeader><CardTitle>{variant === "quiet" ? "Consumables" : variant === "elevated" ? "Today’s focus" : "Quality control"}</CardTitle><CardDescription>{variant === "quiet" ? "Six items need restocking." : variant === "elevated" ? "Three results await authorization." : "All morning controls passed."}</CardDescription></CardHeader><CardFooter><Button size="sm" variant={variant === "elevated" ? "primary" : "outline"}>Open record</Button></CardFooter></Card>)}</div>
          </ComponentSection>

          <ComponentSection id="input" title="Input" description="Labeled text entry with optional guidance and a specific error message. Keep labels visible even after the field is filled." code={`<Input label="Practice number" placeholder="e.g. 1234567" required />\n<Input label="Email" error="Enter a valid email address" />`}>
            <div className="grid gap-5 md:grid-cols-2"><Specimen label="Default with hint"><Input label="Practice number" placeholder="e.g. 1234567" hint="Issued by the HPCSA" /></Specimen><Specimen label="Focused"><Input label="Clinician name" defaultValue="Dr Naledi Mokoena" className="border-steel ring-2 ring-ring/25" /></Specimen><Specimen label="Error"><Input label="Work email" defaultValue="info@clinic" error="Enter a valid email address" /></Specimen><Specimen label="Disabled"><Input label="Registration status" defaultValue="Verified" disabled /></Specimen><Specimen label="Small"><Input size="sm" label="Compact value" placeholder="e.g. QC-2026-041" /></Specimen><Specimen label="Large"><Input size="lg" label="Comfortable value" placeholder="e.g. Arcadia Specialist Clinic" /></Specimen></div>
          </ComponentSection>

          <ComponentSection id="textarea" title="Textarea" description="Multiline entry for notes and observations. Use a hint to set expectations before the clinician begins typing." code={`<Textarea label="Clinical notes" hint="Do not include unnecessary identifiers." />`}>
            <div className="grid gap-5 [&>div>div]:items-start [&>div>div]:justify-start [&>div>div>div]:w-full lg:grid-cols-3"><Specimen label="Default"><Textarea label="Clinical notes" placeholder="Record relevant observations" /></Specimen><Specimen label="Error"><Textarea label="Corrective action" error="Describe the action taken" /></Specimen><Specimen label="Disabled"><Textarea label="Authorization note" defaultValue="Verified by H. Bailanis Brown" disabled /></Specimen></div>
          </ComponentSection>

          <ComponentSection id="select" title="Select" description="Native selection for a fixed set of options. It remains familiar, keyboard accessible, and dependable across devices." code={`<Select label="Practice" options={practiceOptions} />`}>
            <div className="grid gap-5 [&>div>div]:items-start [&>div>div]:justify-start [&>div>div>div]:w-full lg:grid-cols-3"><Specimen label="Default"><Select label="Practice" options={practiceOptions} /></Specimen><Specimen label="Error"><Select label="Testing platform" options={[{ value: "", label: "Choose a platform" }, { value: "afinion", label: "Afinion 2" }]} error="Select a registered platform" /></Specimen><Specimen label="Disabled"><Select label="Region" options={[{ value: "gp", label: "Gauteng" }]} disabled /></Specimen></div>
          </ComponentSection>

          <ComponentSection id="checkbox" title="Checkbox" description="Independent choices and explicit confirmations. The entire text label activates the control." code={`<Checkbox label="I reviewed the quality control record" />`}>
            <div className="grid gap-5 [&>div>div]:items-start [&>div>div]:justify-start [&>div>div>div]:w-full md:grid-cols-2 2xl:grid-cols-3"><Specimen label="Unchecked · medium"><Checkbox label="Include pending results" /></Specimen><Specimen label="Checked · medium"><Checkbox defaultChecked label="Quality control reviewed" description="Required before authorization" /></Specimen><Specimen label="Disabled · unchecked"><Checkbox disabled label="External assessment complete" /></Specimen><Specimen label="Disabled · checked"><Checkbox disabled defaultChecked label="Identity verification complete" /></Specimen><Specimen label="Small"><Checkbox size="sm" defaultChecked label="Include audit notes" /></Specimen><Specimen label="Large"><Checkbox size="lg" defaultChecked label="Sample review complete" /></Specimen></div>
          </ComponentSection>

          <ComponentSection id="switch" title="Switch" description="Immediate on/off settings. Use a checkbox instead when the change requires a separate save action." code={`<Switch label="QC reminders" checked={enabled} onCheckedChange={setEnabled} />`}>
            <div className="grid gap-5 [&>div>div]:items-start [&>div>div]:justify-start [&>div>div>div]:w-full [&>div>div>div]:items-start md:grid-cols-2"><Specimen label="On"><Switch label="QC reminders" description="Notify before controls are due" checked={notifications} onCheckedChange={setNotifications} /></Specimen><Specimen label="Off"><Switch label="Auto-print reports" /></Specimen><Specimen label="Disabled · off"><Switch label="External sync" description="Managed by your administrator" disabled /></Specimen><Specimen label="Disabled · on"><Switch label="Audit logging" description="Required by your administrator" disabled defaultChecked /></Specimen></div>
          </ComponentSection>

          <ComponentSection id="alert" title="Alert" description="Concise, contextual feedback beside the work it affects. Each variant includes an icon and a clear textual title." code={`<Alert variant="success" title="Quality control passed">The analyzer is ready for patient samples.</Alert>`}>
            <div className="grid gap-4"><Alert title="Control due at 14:30">Prepare the Afinion 2 normal control before the next run.</Alert><Alert variant="success" title="Result verified">The quality record is complete and ready for release.</Alert><Alert variant="warning" title="Stock is running low">Eight Afinion test cartridges remain at Arcadia Clinic.</Alert><Alert variant="destructive" title="Control outside range">Pause patient testing and follow the corrective action procedure.</Alert></div>
          </ComponentSection>

          <ComponentSection id="tabs" title="Tabs" description="Switch between closely related views without losing context. Arrow keys, Home, and End move between tabs." code={`<Tabs items={[{ value: 'results', label: 'Results', content: <ResultsPanel /> }]} />`}>
            <Card><CardContent className="p-5"><Tabs items={[{ value: "results", label: "Results", content: <div className="flex items-center justify-between gap-4"><span>HbA1c · 6.4%</span><Badge variant="success">Verified</Badge></div> }, { value: "quality", label: "Quality control", content: <p>Normal and pathological controls passed at 08:15.</p> }, { value: "history", label: "History", content: <p>Previous HbA1c: 6.7% · 12 September 2026</p> }, { value: "audit", label: "Audit", content: "Audit available after authorization", disabled: true }]} /></CardContent></Card>
          </ComponentSection>

          <ComponentSection id="accordion" title="Accordion" description="Progressively disclose supporting detail while keeping the primary workflow short. One section opens at a time in this starter." code={`<Accordion items={[{ value: 'qc', title: 'Quality control', content: 'All controls passed.' }]} />`}>
            <Accordion defaultValue="pre" items={[{ value: "pre", title: "Before patient testing", content: "Confirm analyzer identification, calibration status, and internal quality control before running a patient sample." }, { value: "during", title: "During analysis", content: "Follow the assay instructions and do not interrupt the measurement cycle." }, { value: "after", title: "After result release", content: "Record authorization and file any corrective actions with the quality record." }, { value: "archived", title: "Archived procedure", content: "Contact quality management for access.", disabled: true }]} />
          </ComponentSection>

          <ComponentSection id="dialog" title="Dialog" description="A native modal for focused decisions that should not be lost in the page. Escape and the backdrop both dismiss it." code={`<Dialog open={open} onOpenChange={setOpen} title="Authorize result" description="This action enters the quality record.">...</Dialog>`}>
            <Specimen label="Open the live modal" className="min-h-40"><Button onClick={() => setDialogOpen(true)}>Review authorization</Button></Specimen>
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen} title="Authorize result" description="Confirm that patient identity and quality control have been reviewed." footer={<><Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button><Button onClick={() => setDialogOpen(false)} leftIcon={<Check />}>Authorize result</Button></>}>
              <Alert variant="success" title="Quality control passed">Both control levels are within their assigned ranges.</Alert>
            </Dialog>
          </ComponentSection>

          <ComponentSection id="progress" title="Progress" description="Show measurable completion for checks and uploads. The textual percentage mirrors the visual bar." code={`<Progress label="Quality checks" value={75} showValue />`}>
            <Card><CardContent className="space-y-8 p-6"><Progress label="Sample verification" value={32} showValue /><Progress label="Quality review" value={68} showValue /><Progress label="Daily checks complete" value={100} showValue /></CardContent></Card>
          </ComponentSection>

          <ComponentSection id="avatar" title="Avatar" description="A compact identity cue with deterministic initials when no photograph is available. Alternative text preserves the person’s name." code={`<Avatar alt="Helen Bailanis Brown" size="md" />`}>
            <div className="grid gap-4 sm:grid-cols-3"><Specimen label="Small"><Avatar alt="Hera Stavrinos" size="sm" /></Specimen><Specimen label="Medium"><Avatar alt="Helen Bailanis Brown" size="md" /></Specimen><Specimen label="Large"><Avatar alt="Karabo Aphane" size="lg" /></Specimen></div>
          </ComponentSection>

          <ComponentSection id="table" title="Table" description="Aligned, scannable clinical and operational data with a quiet header and responsive horizontal overflow." code={`<Table><TableHeader>...</TableHeader><TableBody>...</TableBody></Table>`}>
            <Table><TableCaption>Recent near patient test records · 4 December 2026</TableCaption><TableHeader><TableRow><TableHead>Record</TableHead><TableHead>Practice</TableHead><TableHead>Assay</TableHead><TableHead>Status</TableHead><TableHead className="text-right">Turnaround</TableHead></TableRow></TableHeader><TableBody>{[["BMT-1048", "Arcadia Clinic", "HbA1c", "Verified", "11 min"], ["BMT-1047", "Hatfield Practice", "Lipid profile", "Verified", "9 min"], ["BMT-1046", "Centurion Day Clinic", "CRP", "QC review", "—"]].map((row) => <TableRow key={row[0]}><TableCell className="font-medium">{row[0]}</TableCell><TableCell>{row[1]}</TableCell><TableCell>{row[2]}</TableCell><TableCell><Badge variant={row[3] === "Verified" ? "success" : "warning"}>{row[3]}</Badge></TableCell><TableCell className="text-right">{row[4]}</TableCell></TableRow>)}</TableBody></Table>
          </ComponentSection>

          <ComponentSection id="separator" title="Separator" description="A restrained silver-based rule that groups content without adding another container." code={`<Separator />\n<Separator orientation="vertical" />`}>
            <div className="grid gap-4 md:grid-cols-2"><Specimen label="Horizontal"><div className="w-full"><p className="text-sm">Patient details</p><Separator className="my-4" /><p className="text-sm text-muted-foreground">Clinical notes</p></div></Specimen><Specimen label="Vertical"><div className="flex h-10 items-center gap-4 text-sm"><span>Results</span><Separator orientation="vertical" /><span>Quality</span><Separator orientation="vertical" /><span>Audit</span></div></Specimen></div>
          </ComponentSection>

          <ComponentSection id="skeleton" title="Skeleton" description="A quiet loading placeholder that reserves the shape of incoming content and prevents layout shifts." code={`<Skeleton className="h-4 w-2/3" />\n<Skeleton className="h-24 w-full" />`}>
            <Card className="max-w-xl"><CardContent className="p-6"><div className="flex items-center gap-4"><Skeleton className="size-12 rounded-full" /><div className="flex-1 space-y-3"><Skeleton className="h-4 w-1/2" /><Skeleton className="h-3 w-2/3" /></div></div><Skeleton className="mt-6 h-24 w-full" /><Skeleton className="mt-4 h-4 w-3/4" /></CardContent></Card>
          </ComponentSection>

          <ComponentSection id="breadcrumb" title="Breadcrumb" description="A compact path back through hierarchical records. The current page is announced and never rendered as a link." code={`<Breadcrumb items={[{ label: 'Practices', href: '/practices' }, { label: 'Arcadia Clinic' }]} />`}>
            <Specimen label="Practice record path" className="min-h-32 [&>div]:justify-start"><Breadcrumb items={[{ label: "Practices", href: "#practices" }, { label: "Arcadia Clinic", href: "#arcadia" }, { label: "Result BMT-1048" }]} /></Specimen>
          </ComponentSection>

          <ComponentSection id="call-to-action" title="Call to action" description="A focused invitation with a clear next step. Use a secondary band for emphasis or an outlined section for a quieter transition." code={`<CallToAction eyebrow="Bring clarity to care" title="Confidence without distraction" actions={<Link to="/colors" className={buttonVariants()}>Explore colour foundations</Link>}>\n  <p>Discover the colour foundations that keep results clear and the next step visible.</p>\n</CallToAction>`}>
            <div className="space-y-8">
              <CallToAction eyebrow="Bring clarity to care" title="Confidence without distraction" actions={<><Link to="/colors" className={buttonVariants()}>Explore colour foundations <ArrowRight aria-hidden="true" /></Link><Link to="/components" className={buttonVariants({ variant: "outline" })}>View components</Link></>}>
                <p>Make the important information easy to recognise. Discover the colour foundations that keep results clear, supporting notes quiet, and the next step visible.</p>
              </CallToAction>
              <CallToAction variant="outline" size="compact" eyebrow="A shared clinical language" title="Make every word count" actions={<><Link to="/typography" className={buttonVariants()}>Explore typography <ArrowRight aria-hidden="true" /></Link><Link to="/icons" className={buttonVariants({ variant: "outline" })}>View iconography</Link></>}>
                <p>Give headings, results, and supporting notes a consistent voice, with familiar symbols that help the practice team find their way.</p>
              </CallToAction>
            </div>
          </ComponentSection>

        </div>
      </div>
    </PageBody></ShowcaseShell>
  );
}

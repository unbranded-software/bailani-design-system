import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, ClipboardCheck, HeartPulse, Microscope, PackageCheck, ShieldCheck, Stethoscope } from "lucide-react";
import {
  Accordion, Alert, Avatar, Badge, BrandLogo, Breadcrumb, Button, buttonVariants, CallToAction, Card,
  CardContent, CardDescription, CardFooter, CardHeader, CardTitle, Checkbox,
  Input, Progress, Select, Separator, Switch, Tabs, Textarea,
} from "@/index";
import { PageBody, ShowcaseShell } from "@/showcase/ShowcaseShell";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bailani Design System — Precision made visible" },
      { name: "description", content: "Explore Bailani's clinical design language, starter tokens, and accessible interface components." },
      { property: "og:title", content: "Bailani Design System — Precision made visible" },
      { property: "og:description", content: "A precise, calm interface language for Bailani Medical Technology." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: OverviewPage,
});

const foundations = [
  { number: "01", title: "Precision", text: "Clear hierarchy, measured spacing and purposeful interactions support confident clinical decisions.", icon: Microscope },
  { number: "02", title: "Quality", text: "Accessible defaults and consistent states make every screen feel considered and dependable.", icon: ShieldCheck },
  { number: "03", title: "Wellbeing", text: "Calm color, generous space and humane language keep people at the center of the technology.", icon: Stethoscope },
];

function OverviewPage() {
  return (
    <ShowcaseShell>
      <PageBody className="p-0 sm:p-0 lg:p-0">
        <section className="relative flex min-h-screen items-center overflow-hidden bg-navy px-6 py-16 text-white sm:px-10 lg:px-16">
          <div aria-hidden="true" className="absolute -right-24 -top-24 size-96 rounded-full border border-white/10" />
          <div aria-hidden="true" className="absolute -right-8 -top-8 size-72 rounded-full border border-white/10" />
          <div className="relative grid w-full items-center gap-16 xl:grid-cols-[1.05fr_0.95fr]">
            <div>
              <BrandLogo variant="white" size="lg" showTagline />
              <p className="eyebrow mt-16 text-steel">The Bailani interface language</p>
              <h1 className="type-display mt-6 max-w-4xl">Precision,<br />made visible.</h1>
              <p className="mt-8 max-w-xl text-lead leading-7 text-white/75">A calm, rigorous design system for medical technology—built to make complex information clear and every interaction feel assured.</p>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link to="/components" className={cn(buttonVariants({ size: "lg" }), "bg-white text-navy hover:bg-secondary dark:bg-primary dark:text-primary-foreground dark:hover:bg-primary/90")}>Explore components <ArrowRight /></Link>
                <Link to="/colors" className={cn(buttonVariants({ variant: "ghost", size: "lg" }), "border border-white/25 text-white hover:bg-white/10 hover:text-white dark:border-primary/40 dark:text-primary dark:hover:bg-primary/10 dark:hover:text-primary")}>View foundations</Link>
              </div>
              <Breadcrumb
                className="mt-16 [&_span]:text-white/70 [&_svg]:text-white/50 [&_[aria-current=page]]:text-white"
                items={[{ label: "Bailani" }, { label: "Design System" }, { label: "Overview" }]}
              />
            </div>
            <Card className="w-full max-w-xl justify-self-center shadow-lg xl:justify-self-end">
              <CardContent className="p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div><p className="eyebrow text-steel">Near patient testing</p><h2 className="mt-3 font-display text-2xl">Quality overview</h2></div>
                  <Badge variant="success"><CheckCircle2 className="size-3.5" /> In control</Badge>
                </div>
                <Separator className="my-6" />
                <div className="grid grid-cols-3 gap-4">
                  {[['24', 'Tests today'], ['100%', 'QC reviewed'], ['12 min', 'Median TAT']].map(([value, label]) => <div key={label}><p className="font-display text-2xl">{value}</p><p className="mt-1 text-xs text-muted-foreground">{label}</p></div>)}
                </div>
                <div className="mt-8 space-y-5">
                  <Progress label="Daily quality checks" value={100} showValue />
                  <Progress label="Sample verification" value={76} showValue />
                </div>
                <div className="mt-8 rounded-md bg-secondary p-4">
                  <div className="flex items-center gap-3"><span className="flex size-10 items-center justify-center rounded-full bg-primary text-primary-foreground"><Microscope className="size-5" /></span><div><p className="text-sm font-semibold">Afinion 2 · Room 03</p><p className="mt-1 text-xs text-muted-foreground">Next control due at 14:30</p></div></div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
        <section className="px-6 py-20 sm:px-10 lg:px-16 lg:py-24">
          <div className="max-w-2xl"><p className="eyebrow text-steel">Our values, expressed</p><h2 className="type-h1 mt-4">Technology with a human pulse.</h2><p className="mt-5 text-lead leading-7 text-muted-foreground">The system translates Bailani’s promise into three practical design principles.</p></div>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {foundations.map(({ number, title, text, icon: Icon }) => <Card key={title} className="group transition-colors hover:border-steel"><CardContent className="p-8"><div className="flex items-center justify-between"><span className="font-display text-sm text-steel">{number}</span><Icon className="size-6 text-steel" /></div><h3 className="type-h3 mt-12">{title}</h3><p className="mt-4 text-sm leading-7 text-muted-foreground">{text}</p></CardContent></Card>)}
          </div>
        </section>
        <section className="border-y border-border px-6 py-16 sm:px-10 lg:px-16">
          <div className="grid items-start gap-12 xl:grid-cols-2">
            <div>
              <p className="eyebrow text-steel">Closer to the patient</p>
              <h2 className="type-h2 mt-4">Clarity at every step.</h2>
              <p className="mt-6 text-lead leading-7">Good care begins with information that is easy to find, understand, and act on.</p>
              <p className="type-body mt-4 text-muted-foreground">From the first sample check to the final review, every detail belongs to a larger story: helping the practice team work with confidence while keeping the patient at the centre.</p>
            </div>
            <div className="xl:pt-8">
              <blockquote className="border-l-2 border-steel pl-6 font-display text-2xl leading-9">“Precision in every result. Quality in every decision. Together, we bring confidence to care.”</blockquote>
              <p className="mt-6 pl-6 text-caption text-muted-foreground">The Bailani commitment · Precision, quality, wellbeing</p>
            </div>
          </div>
        </section>
        <section className="px-6 py-20 sm:px-10 lg:px-16 lg:py-24">
          <div className="mb-6"><h2 className="type-h2">Color pairings</h2><p className="mt-2 text-sm text-muted-foreground">Approved foreground and background combinations for clear, readable communication.</p></div>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-lg bg-primary p-8 text-primary-foreground"><p className="eyebrow opacity-75">Primary pairing</p><h3 className="type-h3 mt-4">Trust at the point of care</h3><p className="mt-3 text-sm leading-6 opacity-80">Primary foreground on primary background.</p></div>
            <div className="rounded-lg bg-secondary p-8 text-secondary-foreground"><p className="eyebrow text-steel">Secondary pairing</p><h3 className="type-h3 mt-4">Improved Patient Experience</h3><p className="mt-3 text-sm leading-6 opacity-80">Secondary foreground on secondary background.</p></div>
          </div>
          <CallToAction className="mt-8" eyebrow="Bring clarity to care" title="Confidence without distraction" actions={<><Link to="/colors" className={buttonVariants()}>Explore colour foundations <ArrowRight aria-hidden="true" /></Link><Link to="/components" className={buttonVariants({ variant: "outline" })}>View components</Link></>}>
            <p>Make the important information easy to recognise. Discover the colour foundations that keep results clear, supporting notes quiet, and the next step visible.</p>
          </CallToAction>
        </section>
          <section className="border-t border-border px-6 py-20 sm:px-10 lg:px-16 lg:py-24"><p className="eyebrow text-steel">Composition</p><h2 className="type-h2 mt-3">Care in practice.</h2><p className="mt-4 max-w-2xl text-lead leading-7 text-muted-foreground">Quality control, patient results, and laboratory readiness brought together with clear hierarchy and purposeful detail.</p>
            <div id="quality-entry" className="mt-10 scroll-mt-8"><p className="eyebrow text-steel">Quality control entry</p><h3 className="type-h3 mt-3">A dependable start to patient testing</h3><p className="type-body mt-3 mb-6 max-w-2xl text-muted-foreground">A control record connects the lot, control level, and observations in one place, keeping the review beside the work it supports.</p><Card className="max-w-3xl"><CardHeader><div className="flex items-start justify-between gap-4"><div><CardTitle>New quality control record</CardTitle><CardDescription>Arcadia Specialist Clinic · Afinion 2</CardDescription></div><ShieldCheck className="size-6 text-steel" /></div></CardHeader><CardContent className="grid gap-5 sm:grid-cols-2"><Input label="Control lot" placeholder="e.g. QC-2026-041" required /><Select label="Control level" options={[{ value: "normal", label: "Normal" }, { value: "pathological", label: "Pathological" }]} /><div className="sm:col-span-2"><Textarea label="Observations" placeholder="Record anything relevant to this run" /></div><div className="sm:col-span-2"><Checkbox label="I confirm the control result has been reviewed" description="This confirmation is recorded in the quality log" /></div></CardContent><CardFooter className="flex-wrap justify-end"><Button variant="outline">Save draft</Button><Button rightIcon={<ArrowRight />}>Continue to review</Button></CardFooter></Card></div>
          <div className="my-12 border-y border-border py-10">
            <h3 className="type-h3">From preparation to review</h3>
            <p className="type-body mt-3 max-w-2xl text-muted-foreground">A connected workflow keeps the sample, the result, and the practice team in view.</p>
            <ol className="mt-8 grid gap-8 lg:grid-cols-3">
              <li className="min-w-0"><Card className="h-full"><CardContent className="p-6"><ClipboardCheck aria-hidden="true" className="size-10 text-steel" /><h4 className="type-h3 mt-6 font-semibold">Prepare with care</h4><p className="type-body mt-3 text-muted-foreground">Confirm sample identifiers and check the <a href="#quality-entry" className="font-medium text-primary underline decoration-steel underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring">quality control record</a>. Keep the lot reference, such as <code className="rounded-sm bg-muted px-1.5 py-1 font-mono text-xs text-foreground">QC-2026-041</code>, with the run.</p></CardContent></Card></li>
              <li className="min-w-0"><Card className="h-full"><CardContent className="p-6"><HeartPulse aria-hidden="true" className="size-10 text-steel" /><h4 className="type-h3 mt-6 font-semibold">Keep the result clear</h4><p className="type-body mt-3 text-muted-foreground">Bring the assay, units, and verification status together. Supporting details remain close at hand without competing with the result.</p></CardContent></Card></li>
              <li className="min-w-0"><Card className="h-full"><CardContent className="p-6"><PackageCheck aria-hidden="true" className="size-10 text-steel" /><h4 className="type-h3 mt-6 font-semibold">Support the next shift</h4><p className="type-body mt-3 text-muted-foreground">Review consumables, record outstanding checks, and leave a clear handover for the next person in the testing room.</p></CardContent></Card></li>
            </ol>
          </div>
          <div className="mt-12 grid items-start gap-8 xl:grid-cols-2">
            <div className="min-w-0">
              <p className="eyebrow text-steel">Patient result review</p><h3 className="type-h3 mt-3">The result, in context</h3><p className="type-body mt-3 mb-6 text-muted-foreground">A concise summary leads with the measurement. Quality checks and the review history stay within reach.</p>
              <Card>
                <CardHeader>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div><CardTitle>Near patient test result</CardTitle><CardDescription>Arcadia Specialist Clinic · BMT-1048</CardDescription></div>
                    <Badge variant="success"><CheckCircle2 className="size-3.5" />Verified</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="mb-6 flex items-center gap-3"><Avatar alt="Dr Naledi Mokoena" /><div><p className="text-sm font-semibold">Dr Naledi Mokoena</p><p className="text-xs text-muted-foreground">Requesting clinician · Sample PT-1048</p></div></div>
                  <Tabs items={[
                    { value: "result", label: "Result", content: <div><p className="eyebrow text-steel">HbA1c · Whole blood</p><p className="type-h1 mt-3">6.4<span className="ml-2 text-lg font-sans text-muted-foreground">%</span></p><Separator className="my-5" /><dl className="grid grid-cols-2 gap-4"><div><dt className="text-xs text-muted-foreground">Analyzer</dt><dd className="font-medium">Afinion 2</dd></div><div><dt className="text-xs text-muted-foreground">Turnaround</dt><dd className="font-medium">11 minutes</dd></div></dl></div> },
                    { value: "quality", label: "Quality", content: <Alert variant="success" title="Internal controls passed">Normal and pathological controls reviewed at 08:15. Lot QC-2026-041.</Alert> },
                    { value: "record", label: "Record", content: <dl className="space-y-4"><div><dt className="text-xs text-muted-foreground">Sample received</dt><dd>4 December 2026 · 09:04</dd></div><div><dt className="text-xs text-muted-foreground">Result verified</dt><dd>4 December 2026 · 09:15</dd></div><div><dt className="text-xs text-muted-foreground">Reviewed by</dt><dd>Helen Bailanis Brown · Medical Technologist</dd></div></dl> },
                  ]} />
                </CardContent>
                <CardFooter className="border-t border-border pt-5"><ShieldCheck className="size-4 shrink-0 text-steel" /><p className="text-xs text-muted-foreground">Clinical interpretation remains with the treating practitioner.</p></CardFooter>
              </Card>
            </div>
            <div className="min-w-0">
              <p className="eyebrow text-steel">Laboratory readiness</p><h3 className="type-h3 mt-3">Ready for the day ahead</h3><p className="type-body mt-3 mb-6 text-muted-foreground">Completed checks and outstanding tasks give the team a shared view of what is ready and what still needs attention.</p>
              <Card>
                <CardHeader><div className="flex flex-wrap items-start justify-between gap-3"><div><CardTitle>Morning readiness review</CardTitle><CardDescription>Hatfield Family Practice · Testing room 02</CardDescription></div><Badge variant="warning">Review pending</Badge></div></CardHeader>
                <CardContent className="space-y-6">
                  <Progress label="Readiness checks" value={75} showValue />
                  <Accordion defaultValue="analyzer" items={[
                    { value: "analyzer", title: "Analyzer and quality control", content: <div className="space-y-3"><p>Analyzer identification and maintenance record checked.</p><Badge variant="success"><CheckCircle2 className="size-3.5" />Morning controls passed</Badge></div> },
                    { value: "stock", title: "Consumables and storage", content: <dl className="space-y-3"><div><dt className="font-medium">Test cartridges</dt><dd>24 available · Lot AF-2026-118</dd></div><div><dt className="font-medium">Storage log</dt><dd>Reviewed by the practice team at 07:45.</dd></div></dl> },
                    { value: "handover", title: "Team handover", content: <p>Confirm the afternoon testing cover and complete the shift handover record.</p> },
                  ]} />
                  <Alert variant="warning" title="Handover confirmation outstanding">The afternoon team’s handover record is awaiting review.</Alert>
                  <Separator />
                  <Switch label="Quality control reminders" description="Notify the practice team before the next control run" defaultChecked />
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
        <section className="border-t border-border px-6 py-16 sm:px-10 lg:px-16">
          <div className="grid gap-12 xl:grid-cols-2">
            <div><p className="eyebrow text-steel">People behind the process</p><h2 className="type-h2 mt-4">Better together.</h2><p className="mt-6 text-lead leading-7">Technology supports care. People bring the judgement, attention, and compassion that give it meaning.</p><blockquote className="mt-8 border-l-2 border-steel pl-6 font-display text-2xl leading-9">“Our values. Our promise. Better together.”</blockquote></div>
            <div><h3 className="type-h3">Every detail has a purpose</h3><p className="type-body mt-4 text-muted-foreground">The most useful record tells a clear story: what was checked, who reviewed it, and what happens next. <strong className="font-semibold text-foreground">Clear language matters</strong> as much as a clear result.</p><ul className="mt-6 list-disc space-y-3 pl-5 type-body text-muted-foreground"><li>Keep the main result easy to identify.</li><li>Give supporting notes the context they need.</li><li>Make outstanding actions visible to the team.</li></ul><Separator className="my-8" /><p className="text-caption text-muted-foreground">The records above are illustrative examples, not patient data.</p><div className="mt-6 flex flex-wrap gap-x-6 gap-y-3"><Link to="/typography" className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "px-0")}>Explore typography <ArrowRight aria-hidden="true" /></Link><Link to="/icons" className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "px-0")}>Explore iconography <ArrowRight aria-hidden="true" /></Link></div></div>
          </div>
        </section>
      </PageBody>
    </ShowcaseShell>
  );
}

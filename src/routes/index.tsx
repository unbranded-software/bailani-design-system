import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Microscope, ShieldCheck, Stethoscope } from "lucide-react";
import {
  Accordion, Alert, Avatar, Badge, BrandLogo, Button, buttonVariants, Card,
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
              <p className="mt-8 max-w-xl text-base leading-8 text-white/75">A calm, rigorous design system for medical technology—built to make complex information clear and every interaction feel assured.</p>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link to="/components" className={cn(buttonVariants({ size: "lg" }), "bg-white text-navy hover:bg-secondary dark:bg-primary dark:text-primary-foreground dark:hover:bg-primary/90")}>Explore components <ArrowRight /></Link>
                <Link to="/colors" className={cn(buttonVariants({ variant: "ghost", size: "lg" }), "border border-white/25 text-white hover:bg-white/10 hover:text-white dark:border-primary/40 dark:text-primary dark:hover:bg-primary/10 dark:hover:text-primary")}>View foundations</Link>
              </div>
              <div className="mt-16 flex flex-wrap gap-x-8 gap-y-3 text-xs font-medium text-white/60">
                <span>Cinzel + Montserrat</span><span>Light + dark</span><span>Accessible by default</span>
              </div>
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
          <div className="max-w-2xl"><p className="eyebrow text-steel">Our values, expressed</p><h2 className="type-h1 mt-4">Technology with a human pulse.</h2><p className="mt-5 text-base leading-7 text-muted-foreground">The system translates Bailani’s promise into three practical design principles.</p></div>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {foundations.map(({ number, title, text, icon: Icon }) => <Card key={title} className="group transition-colors hover:border-steel"><CardContent className="p-8"><div className="flex items-center justify-between"><span className="font-display text-sm text-steel">{number}</span><Icon className="size-6 text-steel" /></div><h3 className="type-h3 mt-12">{title}</h3><p className="mt-4 text-sm leading-7 text-muted-foreground">{text}</p></CardContent></Card>)}
          </div>
        </section>
        <section className="px-6 py-20 sm:px-10 lg:px-16 lg:py-24">
          <div className="mb-6"><h2 className="type-h2">Color pairings</h2><p className="mt-2 text-sm text-muted-foreground">Approved foreground and background combinations for clear, readable communication.</p></div>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-lg bg-primary p-8 text-primary-foreground"><p className="eyebrow opacity-75">Primary pairing</p><h3 className="type-h3 mt-4">Trust at the point of care</h3><p className="mt-3 text-sm leading-6 opacity-80">Primary foreground on primary background.</p></div>
            <div className="rounded-lg bg-secondary p-8 text-secondary-foreground"><p className="eyebrow text-steel">Secondary pairing</p><h3 className="type-h3 mt-4">Improved Patient Experience</h3><p className="mt-3 text-sm leading-6 opacity-80">Secondary foreground on secondary background.</p></div>
          </div>
        </section>
          <section className="border-t border-border px-6 py-20 sm:px-10 lg:px-16 lg:py-24"><p className="eyebrow text-steel">Composition</p><h2 className="type-h2 mt-3">Care in practice.</h2><p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">Quality control, patient results, and laboratory readiness brought together with clear hierarchy and purposeful detail.</p>
            <div className="mt-10"><h3 className="eyebrow mb-4 text-steel">Quality control entry</h3><Card className="max-w-3xl"><CardHeader><div className="flex items-start justify-between gap-4"><div><CardTitle>New quality control record</CardTitle><CardDescription>Arcadia Specialist Clinic · Afinion 2</CardDescription></div><ShieldCheck className="size-6 text-steel" /></div></CardHeader><CardContent className="grid gap-5 sm:grid-cols-2"><Input label="Control lot" placeholder="e.g. QC-2026-041" required /><Select label="Control level" options={[{ value: "normal", label: "Normal" }, { value: "pathological", label: "Pathological" }]} /><div className="sm:col-span-2"><Textarea label="Observations" placeholder="Record anything relevant to this run" /></div><div className="sm:col-span-2"><Checkbox label="I confirm the control result has been reviewed" description="This confirmation is recorded in the quality log" /></div></CardContent><CardFooter className="flex-wrap justify-end"><Button variant="outline">Save draft</Button><Button rightIcon={<ArrowRight />}>Continue to review</Button></CardFooter></Card></div>
          <div className="mt-12 grid items-start gap-8 xl:grid-cols-2">
            <div className="min-w-0">
              <h3 className="eyebrow mb-4 text-steel">Patient result review</h3>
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
              <h3 className="eyebrow mb-4 text-steel">Laboratory readiness</h3>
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
      </PageBody>
    </ShowcaseShell>
  );
}

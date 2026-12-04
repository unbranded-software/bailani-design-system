# Components

Component catalog for **Bailani Design System**. Import all components from `@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243`.

### Accordion

```ts
import { Accordion } from "@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243"
```

Use to disclose supporting procedures and details without overwhelming the primary workflow.

**Props:**

| Prop | Type | Default |
|---|---|---|
| `items` | any | `—` |
| `defaultValue` | string | `—` |

**Examples:**

_Procedure detail_
```tsx
<Accordion items={[{ value: 'qc', title: 'Quality control', content: 'All controls passed.' }]} />
```

**Avoid:**

- Do not hide required errors inside a closed section.
- Do not use for primary page navigation.

### Activity

```ts
import { Activity } from "@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243"
```

### Alert

```ts
import { Alert } from "@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243"
```

Use for timely, contextual feedback beside the task or record it concerns.

**Props:**

| Prop | Type | Default |
|---|---|---|
| `variant` | info · success · warning · destructive | `info` |
| `title` | string | `—` |
| `action` | any | `—` |

**Examples:**

_Successful control_
```tsx
<Alert variant="success" title="Quality control passed">The analyzer is ready.</Alert>
```

**Avoid:**

- Do not use for permanent explanatory copy.
- Do not rely on color without the title and icon.

### ArrowRight

```ts
import { ArrowRight } from "@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243"
```

### Avatar

```ts
import { Avatar } from "@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243"
```

Use to identify a clinician or team member, with initials as a reliable fallback. Choose sm for compact identity cues, md for everyday team listings, and lg for prominent profile displays.

**Props:**

| Prop | Type | Default |
|---|---|---|
| `size` | sm · md · lg | `md` |
| `src` | string | `—` |
| `alt` | string | `—` |
| `fallback` | string | `—` |

**Examples:**

_Team member_
```tsx
<Avatar alt="Helen Bailanis Brown" size="md" />
```

**Avoid:**

- Do not use decorative images without meaningful alternative text.
- Do not use avatars as unlabeled interactive controls.

### Badge

```ts
import { Badge } from "@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243"
```

Use for short record, quality, and workflow statuses.

**Props:**

| Prop | Type | Default |
|---|---|---|
| `variant` | neutral · info · success · warning · destructive | `neutral` |

**Examples:**

_Verified status_
```tsx
<Badge variant="success"><Check />Verified</Badge>
```

**Avoid:**

- Do not put paragraphs or interactive controls inside a badge.
- Do not communicate status through color without text.

### BrandLogo

```ts
import { BrandLogo } from "@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243"
```

Use for the approved Bailani identity on application headers, login screens, and branded documents.

**Props:**

| Prop | Type | Default |
|---|---|---|
| `showTagline` | boolean | `false` |

**Examples:**

_Reversed brand header_
```tsx
<BrandLogo variant="white" size="lg" showTagline />
```

**Avoid:**

- Do not redraw, stretch, recolor, or substitute the supplied symbol.
- Do not use the white artwork on a light surface.

### Breadcrumb

```ts
import { Breadcrumb } from "@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243"
```

Use to show the current record's position in a hierarchy and provide routes back upward.

**Props:**

| Prop | Type | Default |
|---|---|---|
| `items` | any | `—` |
| `label` | string | `Breadcrumb` |

**Examples:**

_Practice record_
```tsx
<Breadcrumb items={[{ label: 'Practices', href: '/practices' }, { label: 'Arcadia Clinic' }]} />
```

**Avoid:**

- Do not make the current page a link.
- Do not use breadcrumbs for unrelated page history.

### Button

```ts
import { Button } from "@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243"
```

Use for actions and decisions; choose a variant that reflects hierarchy rather than decoration.

**Props:**

| Prop | Type | Default |
|---|---|---|
| `variant` | primary · secondary · outline · ghost · destructive | `primary` |
| `size` | sm · md · lg · icon | `md` |
| `loading` | boolean | `false` |
| `leftIcon` | any | `—` |
| `rightIcon` | any | `—` |

**Examples:**

_Primary action_
```tsx
<Button leftIcon={<Plus />}>Add practice</Button>
```

**Avoid:**

- Do not place several primary buttons in one decision group.
- Do not use an icon-only size without an accessible label.

### CalendarDays

```ts
import { CalendarDays } from "@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243"
```

### CallToAction

```ts
import { CallToAction } from "@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243"
```

Use a full-width call-to-action band at a meaningful transition to invite the reader to a clear next step. Supply one primary action and, when needed, one quieter secondary action.

**Props:**

| Prop | Type | Default |
|---|---|---|
| `variant` | secondary · outline | `secondary` |
| `size` | compact · comfortable | `comfortable` |
| `title` | any | `—` |
| `eyebrow` | any | `—` |
| `actions` | any | `—` |

**Examples:**

_Explore colour foundations_
```tsx
<CallToAction eyebrow="Bring clarity to care" title="Confidence without distraction" actions={<a href="/colors" className={buttonVariants()}>Explore colour foundations</a>}><p>Keep results clear and the next step visible.</p></CallToAction>
```

**Avoid:**

- Do not wrap the band inside a card or make the whole section clickable.
- Do not supply multiple competing primary actions or links without a real destination.
- Do not hardcode theme colours or use generic action labels such as Click here.

### Card

```ts
import { Card } from "@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243"
```

Use to group a coherent subject or task with optional header, content, and footer sections.

**Props:**

| Prop | Type | Default |
|---|---|---|
| `variant` | outlined · elevated · quiet | `outlined` |

**Examples:**

_Quality summary_
```tsx
<Card><CardHeader><CardTitle>Quality control</CardTitle></CardHeader><CardContent>All controls passed.</CardContent></Card>
```

**Avoid:**

- Do not nest cards repeatedly to create spacing.
- Do not use elevated cards for every content group.

### CardContent

```ts
import { CardContent } from "@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243"
```

### CardDescription

```ts
import { CardDescription } from "@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243"
```

### CardFooter

```ts
import { CardFooter } from "@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243"
```

### CardHeader

```ts
import { CardHeader } from "@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243"
```

### CardTitle

```ts
import { CardTitle } from "@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243"
```

### Check

```ts
import { Check } from "@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243"
```

### CheckCircle2

```ts
import { CheckCircle2 } from "@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243"
```

### Checkbox

```ts
import { Checkbox } from "@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243"
```

Use for independent choices and explicit review confirmations. Circular controls default to medium size with a prominent checkmark; use size sm or lg when the surrounding layout calls for a different scale.

**Props:**

| Prop | Type | Default |
|---|---|---|
| `size` | sm · md · lg | `md` |
| `label` | string | `—` |
| `description` | string | `—` |

**Examples:**

_Quality review_
```tsx
<Checkbox size="md" label="I reviewed the quality control record" />
```

**Avoid:**

- Do not use for an immediate setting that needs a switch.
- Do not use for mutually exclusive choices.
- Do not enable a disabled control for visual consistency; disabled controls retain the same shape and scale.

### ChevronDown

```ts
import { ChevronDown } from "@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243"
```

### CircleHelp

```ts
import { CircleHelp } from "@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243"
```

### ClipboardCheck

```ts
import { ClipboardCheck } from "@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243"
```

### Clock3

```ts
import { Clock3 } from "@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243"
```

### Dialog

```ts
import { Dialog } from "@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243"
```

Use for a focused decision or short task that requires attention without losing the underlying context.

**Props:**

| Prop | Type | Default |
|---|---|---|
| `open` | boolean | `—` |
| `onOpenChange` | function | `—` |
| `title` | string | `—` |
| `description` | string | `—` |
| `footer` | any | `—` |

**Examples:**

_Authorization_
```tsx
<Dialog open={open} onOpenChange={setOpen} title="Authorize result">Review the quality record.</Dialog>
```

**Avoid:**

- Do not use for long forms that deserve a page.
- Do not remove the accessible close action.

### Download

```ts
import { Download } from "@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243"
```

### FileText

```ts
import { FileText } from "@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243"
```

### HeartPulse

```ts
import { HeartPulse } from "@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243"
```

### Input

```ts
import { Input } from "@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243"
```

Use for single-line text entry with a persistent label and specific guidance or error text.

**Props:**

| Prop | Type | Default |
|---|---|---|
| `size` | sm · md · lg | `md` |
| `invalid` | true · false | `false` |
| `label` | string | `—` |
| `hint` | string | `—` |
| `error` | string | `—` |

**Examples:**

_Required identifier_
```tsx
<Input label="Practice number" hint="Issued by the HPCSA" required />
```

**Avoid:**

- Do not use placeholder text as the only label.
- Do not show an error without explaining how to resolve it.

### Microscope

```ts
import { Microscope } from "@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243"
```

### PackageCheck

```ts
import { PackageCheck } from "@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243"
```

### Plus

```ts
import { Plus } from "@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243"
```

### Progress

```ts
import { Progress } from "@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243"
```

Use for measurable completion such as verification steps or file processing.

**Props:**

| Prop | Type | Default |
|---|---|---|
| `value` | number | `—` |
| `max` | number | `100` |
| `label` | string | `—` |
| `showValue` | boolean | `false` |

**Examples:**

_Quality checks_
```tsx
<Progress label="Quality checks" value={75} showValue />
```

**Avoid:**

- Do not show a precise percentage for unknown duration.
- Do not use a bar without an accessible label.

### Search

```ts
import { Search } from "@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243"
```

### Select

```ts
import { Select } from "@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243"
```

Use for choosing one value from a fixed option set with familiar native behavior.

**Props:**

| Prop | Type | Default |
|---|---|---|
| `label` | string | `—` |
| `hint` | string | `—` |
| `error` | string | `—` |
| `options` | any | `—` |
| `size` | sm · md · lg | `md` |

**Examples:**

_Practice selection_
```tsx
<Select label="Practice" options={practiceOptions} />
```

**Avoid:**

- Do not use for navigation.
- Do not hide the currently selected label.

### Separator

```ts
import { Separator } from "@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243"
```

Use a restrained rule to distinguish adjacent content groups.

**Props:**

| Prop | Type | Default |
|---|---|---|
| `orientation` | horizontal · vertical | `horizontal` |
| `decorative` | boolean | `true` |

**Examples:**

_Content groups_
```tsx
<Separator />
```

**Avoid:**

- Do not add separators when spacing already makes the grouping clear.
- Do not use decorative rules as interactive controls.

### Settings2

```ts
import { Settings2 } from "@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243"
```

### ShieldCheck

```ts
import { ShieldCheck } from "@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243"
```

### Skeleton

```ts
import { Skeleton } from "@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243"
```

Use to reserve the shape of content while it loads and reduce layout movement.

**Examples:**

_Loading text_
```tsx
<Skeleton className="h-4 w-2/3" />
```

**Avoid:**

- Do not use for indefinite delays without an explanation.
- Do not announce decorative skeletons to assistive technology.

### Stethoscope

```ts
import { Stethoscope } from "@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243"
```

### Switch

```ts
import { Switch } from "@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243"
```

Use for a setting that takes effect immediately and has a clear on/off state. The thumb stays within its track, moving left when off and right when on; disabled switches preserve the same geometry without accepting changes.

**Props:**

| Prop | Type | Default |
|---|---|---|
| `label` | string | `—` |
| `description` | string | `—` |
| `checked` | boolean | `—` |
| `defaultChecked` | boolean | `false` |
| `onCheckedChange` | function | `—` |

**Examples:**

_Reminders_
```tsx
<Switch label="QC reminders" checked={enabled} onCheckedChange={setEnabled} />
```

**Avoid:**

- Do not use when a separate save action is required.
- Do not leave the setting without a visible label.
- Do not override thumb position with custom translation or allow disabled switches to change state.

### Table

```ts
import { Table } from "@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243"
```

Use for aligned, comparable records such as results, stock, and quality logs.

**Examples:**

_Result log_
```tsx
<Table><TableHeader>...</TableHeader><TableBody>...</TableBody></Table>
```

**Avoid:**

- Do not use tables for visual layout.
- Do not omit header cells for column meaning.

### TableBody

```ts
import { TableBody } from "@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243"
```

### TableCaption

```ts
import { TableCaption } from "@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243"
```

### TableCell

```ts
import { TableCell } from "@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243"
```

### TableHead

```ts
import { TableHead } from "@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243"
```

### TableHeader

```ts
import { TableHeader } from "@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243"
```

### TableRow

```ts
import { TableRow } from "@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243"
```

### Tabs

```ts
import { Tabs } from "@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243"
```

Use to switch between closely related views while preserving page context.

**Props:**

| Prop | Type | Default |
|---|---|---|
| `items` | any | `—` |
| `value` | string | `—` |
| `defaultValue` | string | `—` |
| `onValueChange` | function | `—` |

**Examples:**

_Record views_
```tsx
<Tabs items={[{ value: 'results', label: 'Results', content: <ResultsPanel /> }]} />
```

**Avoid:**

- Do not use tabs for sequential steps.
- Do not hide unrelated navigation destinations in tabs.

### Textarea

```ts
import { Textarea } from "@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243"
```

Use for multiline observations, notes, and corrective-action details.

**Props:**

| Prop | Type | Default |
|---|---|---|
| `label` | string | `—` |
| `hint` | string | `—` |
| `error` | string | `—` |

**Examples:**

_Clinical notes_
```tsx
<Textarea label="Clinical notes" placeholder="Record relevant observations" />
```

**Avoid:**

- Do not use for single-line identifiers.
- Do not request unnecessary patient identifiers.

### Thermometer

```ts
import { Thermometer } from "@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243"
```

### UserRound

```ts
import { UserRound } from "@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243"
```

### X

```ts
import { X } from "@ws-ogzy5ia1llnsnim0s4pa/406952b7-6c67-4d29-92bb-45c047e2f243"
```


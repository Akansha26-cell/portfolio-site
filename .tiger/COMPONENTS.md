# Available UI Components

Always prefer these installed components over raw HTML/Tailwind `<div>` imitations:

- **shadcn/ui (`@/components/ui/*`):**
  - `Button` — Primary/secondary actions, CTAs, interactive triggers
  - `Badge` — Eyebrows, tags, semantic status indicators (Read / Write / Merge)
  - `Card` (`CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`) — Structured content blocks and feature cards
  - `Tabs` (`TabsList`, `TabsTrigger`, `TabsContent`) — Interactive pipelines, steppers, and filter views
  - `Accordion` — Expandable FAQs, payloads, or deep-dive details
  - `Dialog` — Modals or enlarged previews
  - `Separator` — Subtle horizontal/vertical dividers
  - `Tooltip` — Contextual micro-explanations
  - `ScrollArea` — Overflowing code or payload containers
  - `Avatar` — Profile or author indicators
- **Icons:** `lucide-react` (always pair key cards, steps, and buttons with clean 16–20px icons).
- **Motion:** `framer-motion` (use subtle transitions for tab switches, hover states, and fade-in reveals; avoid heavy/distracting animations).
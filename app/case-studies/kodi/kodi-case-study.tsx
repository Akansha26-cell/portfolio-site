"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Blocks,
  CalendarDays,
  Check,
  ClipboardCheck,
  ClipboardList,
  Eye,
  Hand,
  LayoutPanelLeft,
  ListFilter,
  MessageSquare,
  MessagesSquare,
  MousePointerClick,
  PenLine,
  Play,
  Puzzle,
  Search,
  Send,
  ShieldCheck,
  Undo2,
  UserRound,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

/* ------------------------------------------------------------------ */
/* Design tokens (from .tiger/DESIGN_SYSTEM.md)                         */
/* ------------------------------------------------------------------ */

const eyebrowBadge = "border-indigo-200 bg-indigo-50 text-indigo-700";
const emeraldChip = "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200";
const indigoChip = "bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200";
const amberChip = "bg-amber-50 text-amber-800 ring-1 ring-amber-200";

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" as const },
  transition: { duration: 0.5, delay, ease: "easeOut" as const },
});

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const facts: { icon: LucideIcon; label: string; value: string; metric?: boolean }[] = [
  {
    icon: UserRound,
    label: "My role",
    value: "Senior Product Designer, design lead for Kodi",
  },
  {
    icon: Users,
    label: "Team",
    value: "A PM, 3–4 engineers across frontend and the AI backend, one other designer",
  },
  { icon: CalendarDays, label: "When", value: "October to December 2026" },
  {
    icon: Blocks,
    label: "Outcome",
    value:
      "Became the standard for Kodi across Balto Cloud. Each pattern was built once and reused on every page",
    metric: true,
  },
];

const problems: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: LayoutPanelLeft,
    title: "No room",
    body: "Tables, forms and charts squeezed into a 380 px panel became worse copies of UI the page already had.",
  },
  {
    icon: MessagesSquare,
    title: "Endless chats",
    body: "Each rich answer pushed the conversation down a screen, burying the latest result.",
  },
  {
    icon: Puzzle,
    title: "No shared behaviour",
    body: "Several teams were adding Kodi with no common answer to “does it act alone, and how do I stop it?”",
  },
  {
    icon: ShieldCheck,
    title: "Fragile trust",
    body: "The previous assistant was criticised for ignoring users’ filters.",
  },
];

const signals: { stat: string; label: string; habit: string }[] = [
  {
    stat: "91%",
    label: "of call opens came from a third of users",
    habit: "Open calls one by one, go back, open the next",
  },
  {
    stat: "32%",
    label: "of sessions used the date filter (30% agent)",
    habit: "Rebuild the same filters every session",
  },
  {
    stat: "22%",
    label: "of date-filterers downloaded a CSV minutes later",
    habit: "Filter, then export to analyse elsewhere",
  },
];

type Level = "own" | "undo" | "stop";

const levelMeta: Record<Level, { label: string; tone: string; icon: LucideIcon }> = {
  own: { label: "Runs on its own", tone: emeraldChip, icon: Play },
  undo: { label: "Runs with Undo", tone: indigoChip, icon: Undo2 },
  stop: { label: "Stops one click short", tone: amberChip, icon: Hand },
};

const patterns: {
  value: string;
  name: string;
  icon: LucideIcon;
  level: Level;
  request: string;
  does: string;
}[] = [
  {
    value: "drive",
    name: "Drive the view",
    icon: ListFilter,
    level: "own",
    request: "“Show me Andrew’s calls from last week”",
    does: "Kodi sets the agent and date filters on the real table. The chat keeps a one-line receipt with Undo.",
  },
  {
    value: "point",
    name: "Point at the UI",
    icon: MousePointerClick,
    level: "own",
    request: "“Where do I change the score threshold?”",
    does: "Kodi highlights the control on the page instead of describing where it is.",
  },
  {
    value: "answer",
    name: "Answer in chat",
    icon: MessageSquare,
    level: "own",
    request: "“Why did this call fail compliance?”",
    does: "Short answers that don’t belong to any control stay in the chat.",
  },
  {
    value: "stage",
    name: "Stage edits",
    icon: PenLine,
    level: "stop",
    request: "“Tighten this AI prompt”",
    does: "Kodi proposes numbered tracked changes. The user accepts or rejects each one from the chat.",
  },
  {
    value: "prefill",
    name: "Prefill a form",
    icon: ClipboardList,
    level: "stop",
    request: "“Add these to a team playlist”",
    does: "Kodi fills the page’s own form and stops at Create, with a visible “Kodi is waiting for you” state.",
  },
  {
    value: "confirm",
    name: "Confirm before it leaves",
    icon: Send,
    level: "stop",
    request: "“Export last week’s scores”",
    does: "Kodi sets up the export and stops at Download, because the data leaves Balto.",
  },
];

const autonomy: { level: Level; when: string }[] = [
  { level: "own", when: "Only changes what the user sees" },
  { level: "undo", when: "Saves a personal setting, like column layout" },
  { level: "stop", when: "Affects other people, can’t be undone, or leaves Balto" },
];

const exampleSteps: { level: Level; text: string }[] = [
  { level: "own", text: "Filters Call Explorer to last week’s escalations" },
  { level: "own", text: "Opens the first call to show how it works, then batches the rest (“2/30”)" },
  { level: "stop", text: "Prefills the email to the team lead and waits for the user to send it" },
];

const tradeoffs: { chose: string; over: string; because: string }[] = [
  {
    chose: "Visible clicks on the real UI",
    over: "Instant results in chat",
    because: "Users can check every step and learn the product",
  },
  {
    chose: "Run the first repeated step fully, then batch",
    over: "Animating every step",
    because: "Watching 30 identical steps is waiting, not learning",
  },
  {
    chose: "Saving personal settings with Undo",
    over: "Asking approval for everything",
    because: "Approving your own column tweak adds friction, not safety",
  },
  {
    chose: "An amber hand-off state on the page",
    over: "A note in chat only",
    because: "A user not reading the chat thinks Kodi froze",
  },
  {
    chose: "Only the page’s real features",
    over: "Rebuilding UI in chat",
    because: "One component, short chats, no invented features",
  },
];

const impact: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: Blocks,
    title: "Built once",
    body: "Engineering built the “Kodi is driving” region once (shimmer, working pill with Stop, change highlights), and every page reused it.",
  },
  {
    icon: ClipboardCheck,
    title: "Rules, not new UI",
    body: "Adding Kodi to a page took a short set of rules that say where Kodi may work and which buttons stay with the user.",
  },
  {
    icon: ShieldCheck,
    title: "A shared reference",
    body: "The autonomy levels became the reference in code review for what may run on its own.",
  },
];

const aiStages: { icon: LucideIcon; stage: string; what: string }[] = [
  { icon: BarChart3, stage: "Analytics", what: "Built Fullstory segments and funnels, then reviewed replays" },
  { icon: Search, stage: "Product audit", what: "Mapped every control on the live product and what it saves" },
  { icon: MousePointerClick, stage: "Prototyping", what: "Built 20+ clickable scenarios across four product areas" },
  { icon: Wrench, stage: "Alignment", what: "Synthesised engineering threads into decisions and open questions" },
];

/* ------------------------------------------------------------------ */
/* Building blocks                                                     */
/* ------------------------------------------------------------------ */

function Section({
  id,
  eyebrow,
  title,
  className = "bg-white",
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`scroll-mt-24 border-t border-slate-200 ${className}`}
    >
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <motion.div {...reveal()} className="max-w-3xl">
          <Badge variant="outline" className={eyebrowBadge}>
            {eyebrow}
          </Badge>
          <h2
            id={`${id}-heading`}
            className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl"
          >
            {title}
          </h2>
        </motion.div>
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}

function Prose({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`max-w-3xl space-y-4 text-base leading-relaxed text-slate-600 [&_strong]:font-semibold [&_strong]:text-slate-900 ${className}`}
    >
      {children}
    </div>
  );
}

function LevelBadge({ level }: { level: Level }) {
  const meta = levelMeta[level];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-sm font-medium ${meta.tone}`}
    >
      <meta.icon aria-hidden="true" className="size-3.5" />
      {meta.label}
    </span>
  );
}

function VideoSlot({ src, poster }: { src?: string; poster?: string }) {
  const [failed, setFailed] = React.useState(false);
  const showVideo = Boolean(src) && !failed;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
      className="relative aspect-video overflow-hidden rounded-xl bg-slate-950 shadow-2xl shadow-indigo-900/10 ring-1 ring-slate-900/10"
    >
      {showVideo ? (
        <video
          className="h-full w-full object-cover"
          src={src}
          poster={poster}
          controls
          playsInline
          preload="metadata"
          aria-label="Page-aware Kodi: explainer video"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="relative flex h-full flex-col items-center justify-center gap-4 p-6 text-center">
          <span className="flex size-16 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/20">
            <Play aria-hidden="true" className="size-7 translate-x-0.5 text-white" />
          </span>
          <p className="text-base font-medium text-white">Page-aware Kodi explainer video</p>
        </div>
      )}
    </motion.div>
  );
}

function Shot({ src, alt, label }: { src: string; alt: string; label: string }) {
  return (
    <motion.figure {...reveal()} className="flex flex-col">
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
        <Image
          src={src}
          width={1352}
          height={781}
          alt={alt}
          sizes="(min-width: 768px) 520px, 100vw"
          className="h-auto w-full rounded-md"
        />
      </div>
      <figcaption className="mt-3 text-sm leading-relaxed text-slate-500">{label}</figcaption>
    </motion.figure>
  );
}

/* ------------------------------------------------------------------ */
/* Decision flow: how Kodi picks a pattern                             */
/* ------------------------------------------------------------------ */

type FlowExample = { request: string; row: number; sub?: "yes" | "no" };

const flowRows: {
  question: string;
  yesLabel?: string;
  outcome?: string;
  sub?: { question: string; yes: string; no: string; noLabel: string };
}[] = [
  { question: "Sends something or leaves Balto?", outcome: "Confirm before it leaves" },
  {
    question: "Affects what others see or rely on?",
    sub: {
      question: "Is the text already on the page?",
      yes: "Stage edits",
      no: "Prefill a form",
      noLabel: "new or big object",
    },
  },
  { question: "Changes what the page shows?", yesLabel: "filters, sort, open, tab", outcome: "Drive the view" },
  { question: "Is the answer a place on the page?", yesLabel: "explain or find", outcome: "Point at the UI" },
];

const flowExamples: FlowExample[] = [
  { request: "Export last week’s scores", row: 0 },
  { request: "Tighten this AI prompt", row: 1, sub: "yes" },
  { request: "Add these to a team playlist", row: 1, sub: "no" },
  { request: "Show Andrew’s calls from last week", row: 2 },
  { request: "Where do I change the threshold?", row: 3 },
  { request: "Why did this call fail compliance?", row: 4 },
];

function Outcome({ label, active }: { label: string; active: boolean }) {
  return (
    <span
      className={`inline-flex w-full items-center justify-center rounded-lg px-4 py-3 text-center text-base font-semibold transition-colors duration-200 ${
        active
          ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20"
          : "bg-indigo-50 text-indigo-800 ring-1 ring-indigo-200"
      }`}
    >
      {label}
    </span>
  );
}

function Branch({ label, active }: { label: string; active: boolean }) {
  return (
    <span
      className={`flex items-center gap-2 text-sm font-medium whitespace-nowrap ${active ? "text-indigo-600" : "text-slate-400"}`}
    >
      <ArrowRight aria-hidden="true" className="hidden size-4 md:block" />
      <ArrowDown aria-hidden="true" className="size-4 md:hidden" />
      {label}
    </span>
  );
}

function DecisionFlow() {
  const [selected, setSelected] = React.useState<number | null>(null);
  const example = selected === null ? null : flowExamples[selected];

  const rowState = (index: number) => {
    if (!example) return "idle";
    if (index < example.row) return "passed";
    if (index === example.row) return "hit";
    return "idle";
  };

  const questionClass = (state: string) =>
    `rounded-lg border px-4 py-3 text-base font-medium transition-colors duration-200 ${
      state === "hit"
        ? "border-indigo-400 bg-white text-slate-900 ring-2 ring-indigo-200"
        : state === "passed"
          ? "border-slate-300 bg-slate-100 text-slate-500"
          : "border-slate-200 bg-white text-slate-900"
    }`;

  return (
    <motion.figure {...reveal()} className="mt-10">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-8">
        <p className="text-lg font-semibold tracking-tight text-slate-900">
          How Kodi picks a pattern: four questions, riskiest first
        </p>
        <p className="mt-1 text-base text-slate-600">
          Kodi asks these top to bottom and stops at the first yes. Pick a request to trace it.
        </p>

        <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Example requests">
          {flowExamples.map((item, index) => (
            <button
              key={item.request}
              type="button"
              aria-pressed={selected === index}
              onClick={() => setSelected(selected === index ? null : index)}
              className={`rounded-full px-3 py-1.5 text-base transition-colors focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:outline-none ${
                selected === index
                  ? "bg-indigo-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              “{item.request}”
            </button>
          ))}
        </div>

        <ol className="mt-8 space-y-4">
          {flowRows.map((row, index) => {
            const state = rowState(index);
            const hit = state === "hit";
            return (
              <li
                key={row.question}
                className="grid grid-cols-1 items-center gap-3 md:grid-cols-[minmax(0,1.2fr)_auto_minmax(0,1fr)] md:gap-5"
              >
                <div className={questionClass(state)}>
                  <span className="mr-2 text-slate-400 tabular-nums">{index + 1}.</span>
                  {row.question}
                  {state === "passed" ? (
                    <span className="ml-2 text-sm font-medium text-slate-500">no</span>
                  ) : null}
                </div>
                <Branch label={row.yesLabel ? `yes: ${row.yesLabel}` : "yes"} active={hit} />
                {row.sub ? (
                  <div className="flex flex-col gap-3 rounded-xl bg-slate-50 p-3 ring-1 ring-slate-200">
                    <p className="text-base font-medium text-slate-700">{row.sub.question}</p>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      <div className="flex flex-col gap-1">
                        <span className="text-sm text-slate-500">yes</span>
                        <Outcome label={row.sub.yes} active={hit && example?.sub === "yes"} />
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="text-sm text-slate-500">no: {row.sub.noLabel}</span>
                        <Outcome label={row.sub.no} active={hit && example?.sub === "no"} />
                      </div>
                    </div>
                  </div>
                ) : (
                  <Outcome label={row.outcome ?? ""} active={hit} />
                )}
              </li>
            );
          })}
          <li className="grid grid-cols-1 items-center gap-3 md:grid-cols-[minmax(0,1.2fr)_auto_minmax(0,1fr)] md:gap-5">
            <div className="text-base text-slate-500 md:text-right">
              No to all four: a question about the data
            </div>
            <Branch label="otherwise" active={rowState(4) === "hit"} />
            <Outcome label="Answer in chat" active={rowState(4) === "hit"} />
          </li>
        </ol>
      </div>
      <figcaption className="mt-3 text-sm leading-relaxed text-slate-500">
        The first three questions catch changes that reach other people, so they decide which
        patterns stop one click short.
      </figcaption>
    </motion.figure>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export function KodiCaseStudy({
  videoSrc,
  videoPoster,
}: {
  videoSrc?: string;
  videoPoster?: string;
}) {
  return (
    <MotionConfig reducedMotion="user">
      <main className="flex-1 bg-white text-slate-900">
        {/* Hero */}
        <section className="relative overflow-hidden bg-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[32rem] bg-linear-to-b from-indigo-50 via-indigo-50/30 to-white"
          />
          <div className="relative mx-auto max-w-6xl px-6 pt-8 pb-16 md:pb-20">
            <Button
              variant="ghost"
              size="sm"
              nativeButton={false}
              render={<Link href="/" />}
              className="-ml-2 text-slate-600"
            >
              <ArrowLeft aria-hidden="true" />
              Back to home
            </Button>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="mx-auto mt-10 flex max-w-3xl flex-col items-center text-center"
            >
              <Badge variant="outline" className={eyebrowBadge}>
                <Image src="/images/kodi/kodi-icon.svg" width={14} height={14} alt="" unoptimized />
                Case Study · Page-aware Kodi
              </Badge>
              <h1 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
                Teaching AI{" "}
                <span className="text-indigo-600">when not to click</span>
              </h1>
              <p className="mt-4 text-lg leading-relaxed text-balance text-slate-600">
                How Kodi, Balto’s AI assistant, learned to use the product like a
                person, and when to hand back control.
              </p>
              <p className="mt-4 text-base font-medium text-slate-500">Akansha Dubey</p>
            </motion.div>

            <div className="mx-auto mt-10 max-w-5xl">
              <VideoSlot src={videoSrc} poster={videoPoster} />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
              className="mx-auto mt-10 max-w-3xl text-center"
            >
              <p className="text-lg leading-relaxed text-slate-600">
                <strong className="font-semibold text-slate-900">
                  I designed the interaction system that lets Balto’s AI assistant operate any
                  product page like a person: six reusable patterns and one autonomy rule.
                </strong>{" "}
                Together they became the standard for Kodi across Balto Cloud.
              </p>
            </motion.div>

            <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {facts.map((fact, index) => (
                <motion.div key={fact.label} {...reveal(index * 0.05)}>
                  <Card
                    className={`h-full transition-shadow hover:shadow-md ${fact.metric ? "bg-indigo-50/40 ring-indigo-100" : "bg-white"}`}
                  >
                    <CardContent className="flex h-full flex-col gap-3">
                      <p className="flex items-center gap-2 text-base font-medium text-slate-500">
                        <fact.icon
                          aria-hidden="true"
                          className={`size-4 ${fact.metric ? "text-indigo-600" : "text-amber-500"}`}
                        />
                        {fact.label}
                      </p>
                      <p
                        className={
                          fact.metric
                            ? "text-base leading-relaxed font-semibold tracking-tight text-slate-900"
                            : "text-base leading-relaxed text-slate-700"
                        }
                      >
                        {fact.value}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Problem */}
        <Section
          id="problem"
          eyebrow="The Problem"
          title="A 380 px panel can’t hold a product’s worth of answers"
          className="bg-slate-50"
        >
          <Prose>
            <p>
              Kodi started as a chatbot on its own page. When it moved into a side panel on every
              page, one question framed the project: when a user asks{" "}
              <strong>“Show me Andrew’s calls from the last 7 days”</strong>, should Kodi list calls
              in the chat, or filter the table itself?
            </p>
          </Prose>
          <ul className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {problems.map((problem, index) => (
              <motion.li key={problem.title} {...reveal(index * 0.08)}>
                <Card className="h-full bg-white transition-shadow hover:shadow-md">
                  <CardHeader className="gap-4">
                    <span className="flex size-10 items-center justify-center rounded-lg bg-slate-900 text-white">
                      <problem.icon aria-hidden="true" className="size-5" />
                    </span>
                    <CardTitle>
                      <h3 className="text-lg font-semibold tracking-tight text-slate-900">
                        {problem.title}
                      </h3>
                    </CardTitle>
                    <CardDescription>
                      <p className="text-base leading-relaxed text-slate-600">{problem.body}</p>
                    </CardDescription>
                  </CardHeader>
                </Card>
              </motion.li>
            ))}
          </ul>
        </Section>

        {/* Research */}
        <Section
          id="research"
          eyebrow="Research"
          title="Users were already doing Kodi’s job by hand"
        >
          <Prose>
            <p>
              I analysed 90 days of customer sessions in Fullstory and watched replays to understand
              intent. Three loops stood out on Call Explorer.
            </p>
          </Prose>
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            {signals.map((signal, index) => (
              <motion.div key={signal.stat} {...reveal(index * 0.06)}>
                <Card className="h-full bg-white transition-shadow hover:shadow-md">
                  <CardContent className="flex h-full flex-col gap-2">
                    <span className="text-5xl font-bold tracking-tight text-indigo-600 tabular-nums">
                      {signal.stat}
                    </span>
                    <p className="text-base font-medium text-slate-900">{signal.label}</p>
                    <p className="mt-auto pt-3 text-base leading-relaxed text-slate-500">
                      {signal.habit}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
          <Card className="mt-8 max-w-3xl border-l-4 border-indigo-400 bg-indigo-50/50 ring-indigo-100">
            <CardContent>
              <p className="text-lg leading-relaxed font-semibold tracking-tight text-slate-900">
                Kodi’s value was taking over these loops, not answering questions.
              </p>
              <p className="mt-2 text-base leading-relaxed text-slate-600">
                A page-by-page audit of every control (what saves instantly, what needs Save, what
                doesn’t exist) later shaped the rules.
              </p>
            </CardContent>
          </Card>
        </Section>

        {/* Solution + patterns */}
        <Section
          id="patterns"
          eyebrow="The Solution"
          title="Kodi does the clicking; the chat keeps the receipt"
          className="bg-slate-50"
        >
          <motion.blockquote
            {...reveal()}
            className="max-w-4xl rounded-2xl border border-indigo-100 bg-linear-to-br from-indigo-50 to-white p-6 md:p-8"
          >
            <p className="text-lg leading-relaxed text-slate-700 md:text-xl">
              I proposed designing Kodi by{" "}
              <span className="font-semibold text-slate-900">what it is doing</span>, not by which
              page it is on. Each kind of job became one pattern, built once and reused everywhere.
            </p>
          </motion.blockquote>

          <Tabs
            defaultValue="drive"
            orientation="vertical"
            className="mt-10 flex-col gap-6 md:flex-row md:gap-10"
          >
            <TabsList
              aria-label="The six Kodi patterns"
              className="w-full shrink-0 items-stretch justify-start gap-1 self-start p-1.5 md:sticky md:top-24 md:w-72"
            >
              {patterns.map((pattern) => (
                <TabsTrigger
                  key={pattern.value}
                  value={pattern.value}
                  className="h-auto justify-start gap-3 px-3 py-3 text-left text-base whitespace-normal"
                >
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-white text-indigo-600 ring-1 ring-slate-200">
                    <pattern.icon aria-hidden="true" />
                  </span>
                  <span>{pattern.name}</span>
                </TabsTrigger>
              ))}
            </TabsList>

            {patterns.map((pattern) => (
              <TabsContent key={pattern.value} value={pattern.value} className="min-w-0 text-base">
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                >
                  <Card className="bg-white">
                    <CardContent className="flex flex-col gap-5">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <h3 className="text-2xl font-semibold tracking-tight text-slate-900">
                          {pattern.name}
                        </h3>
                        <LevelBadge level={pattern.level} />
                      </div>
                      <div className="rounded-lg bg-slate-50 p-4 ring-1 ring-slate-200">
                        <p className="text-base font-medium text-slate-500">User asks</p>
                        <p className="mt-1 text-lg text-slate-900">{pattern.request}</p>
                      </div>
                      <div>
                        <p className="text-base font-medium text-slate-500">Kodi</p>
                        <p className="mt-1 text-base leading-relaxed text-slate-700">{pattern.does}</p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </TabsContent>
            ))}
          </Tabs>
        </Section>

        {/* Autonomy */}
        <Section
          id="autonomy"
          eyebrow="The Rule"
          title="One question sets Kodi’s autonomy: who does this change affect?"
        >
          <ol className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {autonomy.map((item, index) => (
              <motion.li key={item.level} {...reveal(index * 0.06)}>
                <Card className="h-full bg-white transition-shadow hover:shadow-md">
                  <CardContent className="flex h-full flex-col gap-4">
                    <LevelBadge level={item.level} />
                    <p className="text-lg leading-relaxed font-medium tracking-tight text-slate-900">
                      {item.when}
                    </p>
                  </CardContent>
                </Card>
              </motion.li>
            ))}
          </ol>
          <Prose className="mt-8">
            <p>
              Each page declares where Kodi may work and which buttons stay with the user. Kodi
              reads those rules every time it opens, so the same rule works on every page.
            </p>
          </Prose>

          <DecisionFlow />
        </Section>

        {/* Worked example */}
        <Section
          id="example"
          eyebrow="In the product"
          title="Mixed requests split: the read runs, the send waits"
          className="bg-slate-50"
        >
          <motion.div {...reveal()}>
            <Card className="max-w-3xl bg-white">
              <CardContent>
                <p className="text-base font-medium text-slate-500">User asks</p>
                <p className="mt-1 text-lg text-slate-900">
                  “Find last week’s escalations and email them to the team lead”
                </p>
                <ol className="mt-6 space-y-4">
                  {exampleSteps.map((step, index) => (
                    <li key={step.text} className="flex items-start gap-4">
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-base font-semibold text-white">
                        {index + 1}
                      </span>
                      <div className="flex flex-col gap-2 pt-0.5">
                        <p className="text-base leading-relaxed text-slate-700">{step.text}</p>
                        <LevelBadge level={step.level} />
                      </div>
                    </li>
                  ))}
                </ol>
              </CardContent>
            </Card>
          </motion.div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            <Shot
              src="/images/kodi/kodi-handoff.jpg"
              alt="The New Playlist form filled in by Kodi, with an amber Kodi is waiting for you label"
              label="The hand-off: a team playlist is shared, so Kodi fills the form and waits for the user."
            />
            <Shot
              src="/images/kodi/kodi-stage-edits.jpg"
              alt="Numbered tracked changes in a prompt editor, reviewed from a table in the Kodi chat"
              label="Staged edits: numbered tracked changes, accepted or rejected one by one from the chat."
            />
          </div>
        </Section>

        {/* Trade-offs */}
        <Section id="tradeoffs" eyebrow="Design decisions" title="The trade-offs I chose">
          <motion.div {...reveal()}>
            <Card className="overflow-hidden p-0">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[40rem] text-left text-base">
                  <thead className="bg-slate-50 text-base text-slate-500">
                    <tr>
                      <th scope="col" className="px-6 py-3 font-medium">I chose</th>
                      <th scope="col" className="px-6 py-3 font-medium">Over</th>
                      <th scope="col" className="px-6 py-3 font-medium">Because</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tradeoffs.map((row) => (
                      <tr key={row.chose} className="border-t border-slate-200">
                        <th scope="row" className="px-6 py-4 font-medium text-slate-900">
                          <span className="inline-flex items-start gap-2">
                            <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-emerald-600" />
                            {row.chose}
                          </span>
                        </th>
                        <td className="px-6 py-4 text-slate-500">{row.over}</td>
                        <td className="px-6 py-4 text-slate-700">{row.because}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </motion.div>
        </Section>

        {/* Impact */}
        <Section
          id="impact"
          eyebrow="Impact"
          title="Built once, adopted by every page"
          className="bg-slate-50"
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {impact.map((item, index) => (
              <motion.div key={item.title} {...reveal(index * 0.06)}>
                <Card className="h-full bg-white transition-shadow hover:shadow-md">
                  <CardHeader className="gap-3">
                    <span className={`flex size-10 items-center justify-center rounded-lg ${emeraldChip}`}>
                      <item.icon aria-hidden="true" className="size-5" />
                    </span>
                    <CardTitle>
                      <h3 className="text-lg font-semibold tracking-tight text-slate-900">{item.title}</h3>
                    </CardTitle>
                    <CardDescription>
                      <p className="text-base leading-relaxed text-slate-600">{item.body}</p>
                    </CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </div>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            <Card className="bg-white">
              <CardContent className="flex items-start gap-4">
                <Eye aria-hidden="true" className="mt-1 size-5 shrink-0 text-indigo-600" />
                <p className="text-base leading-relaxed text-slate-700">
                  <strong className="font-semibold text-slate-900">For users:</strong> Kodi behaves
                  the same on every page, shows each step, and always leaves the last click on
                  anything shared to them.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-white">
              <CardContent className="flex items-start gap-4">
                <Wrench aria-hidden="true" className="mt-1 size-5 shrink-0 text-indigo-600" />
                <p className="text-base leading-relaxed text-slate-700">
                  <strong className="font-semibold text-slate-900">For engineers:</strong> one
                  shared component and a short set of rules per page, instead of a custom Kodi UI
                  on every screen.
                </p>
              </CardContent>
            </Card>
          </div>
        </Section>

        {/* AI in process */}
        <Section
          id="ai"
          eyebrow="AI in my process"
          title="AI sped up the evidence; the judgement stayed mine"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {aiStages.map((item, index) => (
              <motion.div key={item.stage} {...reveal(index * 0.05)}>
                <Card className="h-full bg-white transition-shadow hover:shadow-md">
                  <CardContent className="flex h-full flex-col gap-3">
                    <span className={`flex size-10 items-center justify-center rounded-lg ${indigoChip}`}>
                      <item.icon aria-hidden="true" className="size-5" />
                    </span>
                    <p className="text-lg font-semibold tracking-tight text-slate-900">{item.stage}</p>
                    <p className="text-base leading-relaxed text-slate-600">{item.what}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </Section>

        {/* Learnings */}
        <Section
          id="learnings"
          eyebrow="What I learned"
          title="What I’d carry to the next AI product"
          className="bg-slate-50"
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Card className="bg-white">
              <CardContent>
                <p className="text-lg font-semibold tracking-tight text-slate-900">
                  Design the behaviour, not the screens.
                </p>
                <p className="mt-2 text-base leading-relaxed text-slate-600">
                  For an AI that acts, deciding what it may do without asking matters more than any
                  layout.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-white">
              <CardContent>
                <p className="text-lg font-semibold tracking-tight text-slate-900">
                  Let the real product write the rules.
                </p>
                <p className="mt-2 text-base leading-relaxed text-slate-600">
                  My best rules came from auditing live screens, not from principles.
                </p>
              </CardContent>
            </Card>
          </div>

          <Separator className="mt-16 bg-slate-200" />
          <div className="mt-8 flex justify-end">
            <Button variant="outline" nativeButton={false} render={<Link href="/" />}>
              <ArrowLeft aria-hidden="true" />
              Back to home
            </Button>
          </div>
        </Section>
      </main>
    </MotionConfig>
  );
}

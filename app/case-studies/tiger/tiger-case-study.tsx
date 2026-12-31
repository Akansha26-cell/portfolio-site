"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  BookOpen,
  CalendarDays,
  Code,
  Eraser,
  FlaskConical,
  Handshake,
  MessagesSquare,
  MousePointerClick,
  Play,
  Presentation,
  Rocket,
  Sparkles,
  Target,
  Timer,
  UserRound,
  Users,
  Wrench,
  Zap,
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
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

/* ------------------------------------------------------------------ */
/* Design tokens (from .tiger/DESIGN_SYSTEM.md)                         */
/* ------------------------------------------------------------------ */

const tigerBadge = "border-amber-200 bg-amber-50 text-amber-800";
const indigoChip = "bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200";
const emeraldChip = "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200";

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" as const },
  transition: { duration: 0.5, delay, ease: "easeOut" as const },
});

const CONTENT_SIZES = "(min-width: 1152px) 1056px, 100vw";

// Product-flow diagram. Swap to "/images/tiger/tiger-flow.png" (and its real
// width/height) once the revamped diagram is added to public/images/tiger.
const FLOW_IMAGE = {
  src: "/images/tiger/chart-beced01f8e3b8c42.png",
  width: 1344,
  height: 524,
};

/* ------------------------------------------------------------------ */
/* Content (verbatim from "Tiger MCP case study – V2 final.md")        */
/* ------------------------------------------------------------------ */

const facts: {
  icon: LucideIcon;
  label: string;
  value: string;
  wide?: boolean;
  metric?: boolean;
}[] = [
  {
    icon: UserRound,
    label: "My role",
    value:
      "Product designer. I identified the problem and came up with the concept, then worked with engineers and Claude to get the pipeline built. Once teams adopted it, I took ownership of its continuous improvement and built the evaluator flow for it",
    wide: true,
  },
  {
    icon: Wrench,
    label: "What I own",
    value:
      "Continuous improvement: the design guides, design rules, experiments and evaluator, built with Claude Code. Engineers built Tiger MCP’s AI pipeline",
    wide: true,
  },
  { icon: CalendarDays, label: "When", value: "August to December 2026" },
  {
    icon: Timer,
    label: "Speed",
    value: "Median 3 minutes to a first build",
    metric: true,
  },
  {
    icon: Users,
    label: "Reach",
    value: "About 50 ideas on the product board have a Tiger MCP prototype",
    metric: true,
  },
  {
    icon: BadgeCheck,
    label: "Quality",
    value:
      "Unrequested UI per draft cut from about 19 elements to about 3 in a blind test",
    metric: true,
  },
];

const blockers: { icon: LucideIcon; who: string; rest: string }[] = [
  {
    icon: MessagesSquare,
    who: "Product",
    rest: "got customer feedback late, after work had already started.",
  },
  {
    icon: Presentation,
    who: "Customer-facing teams",
    rest: "had to describe features instead of showing them.",
  },
  {
    icon: Code,
    who: "Engineers",
    rest: "had to guess the behaviour behind a flat picture.",
  },
];

const goals = [
  "Cut the time from idea to clickable prototype.",
  "Validate with customers while changing direction is still cheap.",
  "Let customer-facing teams demo a feature before it ships.",
  "Give engineers a working reference instead of a static file.",
];

const outcomes: { icon: LucideIcon; goal: string; result: string }[] = [
  {
    icon: Zap,
    goal: "Faster prototypes",
    result:
      "Median 3 minutes to a first build, across 20 recent prototypes. About $2 of AI cost per build",
  },
  {
    icon: MessagesSquare,
    goal: "Earlier validation",
    result: "A customer sent feedback within 24 hours of receiving a prototype",
  },
  {
    icon: Presentation,
    goal: "Easier demos",
    result:
      "Used in an enterprise sales demo, where the presenter called it “a game changer”",
  },
  {
    icon: Handshake,
    goal: "Better handoff",
    result:
      "22 engineering tickets for one feature point to a Tiger MCP prototype",
  },
  {
    icon: Rocket,
    goal: "Faster delivery",
    result:
      "One customer request became a prototype in 12 minutes and shipped in about 2.5 days",
  },
];

const decisionTabs: { value: string; label: string; icon: LucideIcon }[] = [
  { value: "ask", label: "Only what you ask for", icon: Eraser },
  { value: "standard", label: "One design standard", icon: BookOpen },
  { value: "outcome", label: "Ask for the outcome", icon: Target },
];

const evaluatorStats: { measure: string; before: string; after: string }[] = [
  { measure: "Builds per prototype (median)", before: "3.5", after: "2" },
  {
    measure: "#. of iterations needed to get the final prototype (avg)",
    before: "19",
    after: "7",
  },
  {
    measure: "AI cost per prototype (median)",
    before: "about $5.80",
    after: "about $4",
  },
  {
    measure: "Revisions that ask for a deletion",
    before: "38%",
    after: "under 10%",
  },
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
      className={`scroll-mt-8 border-t border-slate-200 ${className}`}
    >
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <motion.div {...reveal()} className="max-w-3xl">
          <Badge variant="outline" className={tigerBadge}>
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

function Prose({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`max-w-3xl space-y-4 text-base leading-relaxed text-slate-600 [&_strong]:font-semibold [&_strong]:text-slate-900 ${className}`}
    >
      {children}
    </div>
  );
}

function IconChip({
  icon: Icon,
  tone = indigoChip,
}: {
  icon: LucideIcon;
  tone?: string;
}) {
  return (
    <span
      className={`flex size-10 shrink-0 items-center justify-center rounded-lg ${tone}`}
    >
      <Icon aria-hidden="true" className="size-5" />
    </span>
  );
}

function Figure({
  src,
  width,
  height,
  alt,
  caption,
  textVersion,
  kind = "diagram",
  sizes = CONTENT_SIZES,
  imageClassName = "h-auto w-full",
}: {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: React.ReactNode;
  textVersion?: React.ReactNode;
  kind?: "diagram" | "chart";
  sizes?: string;
  imageClassName?: string;
}) {
  return (
    <motion.figure {...reveal()} className="mt-10">
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
        <Image
          src={src}
          width={width}
          height={height}
          alt={alt}
          sizes={sizes}
          className={imageClassName}
        />
      </div>
      {caption ? (
        <figcaption className="mt-3 text-sm leading-relaxed text-slate-500">
          {caption}
        </figcaption>
      ) : null}
      {textVersion ? (
        <Accordion className="mt-2">
          <AccordionItem value="text-version">
            <AccordionTrigger className="text-slate-600">
              Read this {kind} as text
            </AccordionTrigger>
            <AccordionContent>
              <div className="text-sm leading-relaxed text-slate-600">
                {textVersion}
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      ) : null}
    </motion.figure>
  );
}

function VideoSlot({ src, poster }: { src?: string; poster?: string }) {
  // Falls back to the placeholder if the file is missing or can't play.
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
          aria-label="Meet Tiger: explainer video"
          onError={() => setFailed(true)}
        />
      ) : (
        <>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-br from-indigo-500/25 via-transparent to-amber-500/15"
          />
          <div className="relative flex h-full flex-col items-center justify-center gap-4 p-6 text-center">
            <span className="flex size-16 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/20 backdrop-blur">
              <Play
                aria-hidden="true"
                className="size-7 translate-x-0.5 text-white"
              />
            </span>
            <p className="text-base font-medium text-white">
              Tiger explainer video
            </p>
          </div>
        </>
      )}
    </motion.div>
  );
}

function StepList({ items }: { items: string[] }) {
  return (
    <ol className="list-none space-y-1.5">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ol>
  );
}

function TabPanelMotion({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

function DecisionCopy({
  lead,
  children,
}: {
  lead: string;
  children: React.ReactNode;
}) {
  return (
    <div className="max-w-3xl">
      <h3 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
        {lead}
      </h3>
      <p className="mt-4 text-base leading-relaxed text-slate-600">
        {children}
      </p>
    </div>
  );
}

function BigNumber({
  before,
  after,
  label,
}: {
  before: string;
  after: string;
  label: string;
}) {
  return (
    <Card className="mt-8 w-fit max-w-full bg-white">
      <CardContent className="py-2 pr-8">
        <div
          aria-hidden="true"
          className="flex flex-wrap items-center gap-x-5 gap-y-2"
        >
          <span className="text-5xl font-bold tracking-tight text-slate-400 tabular-nums md:text-7xl">
            {before}
          </span>
          <ArrowRight className="size-8 text-slate-400 md:size-10" />
          <span className="text-5xl font-bold tracking-tight text-indigo-600 tabular-nums md:text-7xl">
            {after}
          </span>
        </div>
        <p className="mt-3 text-lg font-medium tracking-tight text-slate-900">
          {label}
        </p>
      </CardContent>
    </Card>
  );
}

function Shot({
  src,
  width,
  height,
  alt,
  label,
  tone,
}: {
  src: string;
  width: number;
  height: number;
  alt: string;
  label: string;
  tone: "before" | "after";
}) {
  return (
    <figure className="flex flex-col">
      <figcaption className="mb-3 flex items-center gap-2 text-sm font-medium text-slate-700">
        <span
          aria-hidden="true"
          className={`size-2 rounded-full ${tone === "after" ? "bg-emerald-500" : "bg-slate-400"}`}
        />
        {label}
      </figcaption>
      <div
        className={`flex-1 overflow-hidden rounded-xl border bg-white p-4 shadow-sm ${tone === "after" ? "border-emerald-200" : "border-slate-200"}`}
      >
        <Image
          src={src}
          width={width}
          height={height}
          alt={alt}
          sizes="(min-width: 768px) 520px, 100vw"
          className="mx-auto h-auto w-full max-w-[22rem] rounded-md"
        />
      </div>
    </figure>
  );
}

function GuidelinesFlow() {
  const targets: { icon: LucideIcon; label: string }[] = [
    { icon: MousePointerClick, label: "Prototypes" },
    { icon: Code, label: "Features engineers build with Claude" },
  ];
  return (
    <figure className="mt-8 max-w-3xl">
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
        <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-[1fr_auto_1fr] md:gap-6">
          <div className="flex items-center gap-3 rounded-xl bg-amber-50 p-4 ring-1 ring-amber-200">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-amber-500 text-white">
              <BookOpen aria-hidden="true" className="size-5" />
            </span>
            <span className="text-base font-semibold tracking-tight text-slate-900">
              Design guidelines
            </span>
          </div>

          <div
            aria-hidden="true"
            className="flex justify-center text-slate-400 md:flex-col md:gap-10"
          >
            <ArrowDown className="size-6 md:hidden" />
            <ArrowRight className="hidden size-6 -rotate-[20deg] md:block" />
            <ArrowRight className="hidden size-6 rotate-[20deg] md:block" />
          </div>

          <ul className="flex flex-col gap-3">
            {targets.map((target) => (
              <li
                key={target.label}
                className="flex items-center gap-3 rounded-xl bg-indigo-50/60 p-4 ring-1 ring-indigo-100"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-white text-indigo-600 ring-1 ring-indigo-200">
                  <target.icon aria-hidden="true" className="size-4" />
                </span>
                <span className="text-sm font-medium text-slate-800">
                  {target.label}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <figcaption className="sr-only">
        Design guidelines feed both prototypes and features engineers build with
        Claude.
      </figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export function TigerCaseStudy({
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
            className="pointer-events-none absolute inset-x-0 top-0 h-[32rem] bg-linear-to-b from-indigo-50 via-amber-50/40 to-white"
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

            <div className="mt-10 grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              >
                <Badge variant="outline" className={tigerBadge}>
                  <Sparkles aria-hidden="true" />
                  Case Study · Tiger MCP
                </Badge>
                <h1 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
                  Tiger MCP: from a sentence to a{" "}
                  <span className="text-indigo-600">
                    clickable product screen
                  </span>
                </h1>
                <p className="mt-4 text-sm font-medium text-slate-500">
                  Akansha Dubey
                </p>
                <Prose className="mt-6">
                  <p className="text-lg">
                    <strong>
                      Tiger MCP is Balto’s AI prototyping tool. It turns a
                      written idea into a clickable screen inside our real
                      product, usually in minutes.
                    </strong>{" "}
                    Teams use it to validate, demo and hand off work before
                    engineering commits to building it. I own Tiger MCP’s design
                    quality: what its screens look like, the rules it designs
                    by, and the system that keeps improving it.
                  </p>
                </Prose>
              </motion.div>

              <VideoSlot src={videoSrc} poster={videoPoster} />
            </div>

            <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {facts.map((fact, index) => (
                <motion.div
                  key={fact.label}
                  {...reveal(index * 0.05)}
                  className={fact.wide ? "sm:col-span-2" : ""}
                >
                  <Card
                    className={`h-full transition-shadow hover:shadow-md ${fact.metric ? "bg-indigo-50/40 ring-indigo-100" : "bg-white"}`}
                  >
                    <CardContent className="flex h-full flex-col gap-3">
                      <p className="flex items-center gap-2 text-sm font-medium text-slate-500">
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
                            : "text-sm leading-relaxed text-slate-700"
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
          title="Good ideas were stuck waiting for a prototype"
          className="bg-slate-50"
        >
          <Prose>
            <p>
              Ideas at Balto travelled as tickets, calls and static mockups.
              That slowed down everyone who depended on them:
            </p>
          </Prose>
          <ul className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {blockers.map((blocker, index) => (
              <motion.li key={blocker.who} {...reveal(index * 0.08)}>
                <Card className="h-full bg-white transition-shadow hover:shadow-md">
                  <CardHeader className="gap-4">
                    <span className="flex size-10 items-center justify-center rounded-lg bg-slate-900 text-white">
                      <blocker.icon aria-hidden="true" className="size-5" />
                    </span>
                    <CardDescription>
                      <p className="text-base leading-relaxed text-slate-600">
                        <strong className="font-semibold text-slate-900">
                          {blocker.who}
                        </strong>{" "}
                        {blocker.rest}
                      </p>
                    </CardDescription>
                  </CardHeader>
                </Card>
              </motion.li>
            ))}
          </ul>
        </Section>

        {/* Goal */}
        <Section
          id="goal"
          eyebrow="The Goal"
          title="The goal: decide on something real, before building it"
        >
          <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {goals.map((goal, index) => (
              <motion.li key={goal} {...reveal(index * 0.06)}>
                <Card className="h-full transition-shadow hover:shadow-md">
                  <CardContent className="flex items-start gap-4">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-sm font-semibold text-white">
                      {index + 1}
                    </span>
                    <p className="pt-0.5 text-base leading-relaxed text-slate-700">
                      {goal}
                    </p>
                  </CardContent>
                </Card>
              </motion.li>
            ))}
          </ol>
        </Section>

        {/* The Idea & Architecture (merged "The Idea" + "Under the hood") */}
        <Section
          id="how-it-works"
          eyebrow="The Idea & Architecture"
          title="How it works: from a sentence to a live product screen"
          className="bg-slate-50"
        >
          <motion.blockquote
            {...reveal()}
            className="max-w-4xl rounded-2xl border border-indigo-100 bg-linear-to-br from-indigo-50 to-white p-6 md:p-8"
          >
            <p className="text-lg leading-relaxed text-slate-700 md:text-xl">
              Most AI prototyping tools produce a generic app.{" "}
              <span className="font-semibold text-slate-900">
                Tiger MCP works inside a copy of Balto, with our own components
                and design guides.
              </span>{" "}
              The result behaves like a screen we could ship, and anyone can
              change it by asking in plain words.
            </p>
          </motion.blockquote>

          {/* First visual: product flow */}
          <Figure
            src={FLOW_IMAGE.src}
            width={FLOW_IMAGE.width}
            height={FLOW_IMAGE.height}
            alt="Diagram: From a sentence to a clickable product screen (how Tiger MCP works · 6 steps)"
            caption="How Tiger MCP works · 6 steps"
            textVersion={
              <StepList
                items={[
                  "1. Describe the idea · In plain language, from any role in the company",
                  "2. Tiger MCP asks questions · Then writes a brief with scope and acceptance checks",
                  "3. Tiger MCP builds it · In a copy of the product, with its components and guides",
                  "4. Share a live link · Anyone with access can click through it",
                  "5. Validate and demo · With customers, prospects and stakeholders",
                  "6. Hand off · Engineers get the brief, the code and a working screen",
                  "From 4. Share a live link back to 3. Tiger MCP builds it: ask for a change",
                ]}
              />
            }
          />

          {/* Technical bridge + pipeline visual */}
          <div className="mt-16 border-t border-slate-200 pt-10">
            <motion.div {...reveal()}>
              <h3
                id="under-the-hood"
                className="scroll-mt-8 text-xl font-semibold tracking-tight text-slate-900 md:text-2xl"
              >
                Under the hood: two repos and a preview link
              </h3>
              <Prose className="mt-3">
                <p>
                  One repo holds the tool. The other holds a copy of our
                  product, so prototypes never touch the live one.
                </p>
              </Prose>
            </motion.div>

            <motion.figure {...reveal()} className="mt-8">
              <div className="w-full rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <div
                  className="overflow-x-auto"
                  tabIndex={0}
                  aria-label="Tiger prototyping pipeline diagram, scrollable on small screens"
                >
                  <Image
                    src="/images/tiger/tiger-pipeline.png"
                    width={2567}
                    height={715}
                    alt="Tiger Prototyping Pipeline: Claude Desktop to Tiger MCP Server to Balto repo to Netlify Deploy Preview to Approved Merge"
                    sizes="(min-width: 1152px) 1072px, 100vw"
                    className="h-auto w-full min-w-[52rem] rounded-lg md:min-w-0"
                  />
                </div>
              </div>
              <figcaption className="mt-3 text-center text-sm text-slate-500">
                <span className="md:hidden">
                  Scroll sideways to see all five stages.{" "}
                </span>
                The Tiger prototyping pipeline, from a prompt in Claude Desktop
                to an approved merge.
              </figcaption>
            </motion.figure>
          </div>
        </Section>

        {/* Results */}
        <Section
          id="results"
          eyebrow="Results"
          title="Tiger MCP moved validation, demos and handoff earlier"
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {outcomes.map((outcome, index) => (
              <motion.div key={outcome.goal} {...reveal(index * 0.06)}>
                <Card className="h-full bg-white transition-shadow hover:shadow-md">
                  <CardHeader className="gap-3">
                    <IconChip icon={outcome.icon} tone={emeraldChip} />
                    <CardTitle>
                      <h3 className="text-lg font-semibold tracking-tight text-slate-900">
                        {outcome.goal}
                      </h3>
                    </CardTitle>
                    <CardDescription>
                      <p className="text-base leading-relaxed text-slate-600">
                        {outcome.result}
                      </p>
                    </CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </div>
          <Prose className="mt-8">
            <p>
              Tiger MCP also spread beyond design. At least seven people in
              product, design and customer-facing roles have made or shaped
              prototypes with it.
            </p>
          </Prose>
        </Section>

        {/* Design decisions */}
        <Section
          id="decisions"
          eyebrow="Design decisions"
          title="Three decisions that made its designs better"
          className="bg-slate-50"
        >
          <Tabs
            defaultValue="ask"
            orientation="vertical"
            className="flex-col gap-6 md:flex-row md:gap-10"
          >
            <TabsList
              aria-label="Design decisions"
              className="w-full shrink-0 items-stretch justify-start gap-1 self-start p-1.5 md:sticky md:top-8 md:w-64"
            >
              {decisionTabs.map((tab, index) => (
                <TabsTrigger
                  key={tab.value}
                  value={tab.value}
                  className="h-auto justify-start gap-3 px-3 py-3 text-left whitespace-normal"
                >
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-white text-indigo-600 ring-1 ring-slate-200">
                    <tab.icon aria-hidden="true" />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-xs font-medium text-slate-500">
                      Decision {index + 1}
                    </span>
                    <span>{tab.label}</span>
                  </span>
                </TabsTrigger>
              ))}
            </TabsList>

            {/* Tab 1 */}
            <TabsContent value="ask" className="min-w-0">
              <TabPanelMotion>
                <DecisionCopy lead="It builds what you ask for, and nothing extra.">
                  AI tools like to decorate. Ours kept adding cards, side panels
                  and labels nobody had asked for, and designers spent their
                  time deleting them. I wrote a short set of design rules,
                  starting with &ldquo;build only what was asked&rdquo;.
                </DecisionCopy>

                <BigNumber
                  before="19"
                  after="3"
                  label="Brought down unrequested elements per draft from 19 to 3"
                />

                <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                  <Shot
                    src="/images/tiger/call-explorer-before.png"
                    width={365}
                    height={500}
                    tone="before"
                    label="Before: extra cards push the table down"
                    alt="Call Explorer built before the rules: three stat cards sit above the call table"
                  />
                  <Shot
                    src="/images/tiger/call-explorer-after.png"
                    width={327}
                    height={500}
                    tone="after"
                    label="After: straight to the table"
                    alt="Call Explorer built with the rules: the page opens straight on the call table"
                  />
                </div>
              </TabPanelMotion>
            </TabsContent>

            {/* Tab 2 */}
            <TabsContent value="standard" className="min-w-0">
              <TabPanelMotion>
                <DecisionCopy lead="The guidelines I created for the tool are now a company standard.">
                  They tell AI which components to use, how to lay out a page,
                  and what to show when something is empty or fails. They now
                  live in Balto&rsquo;s main code repo too. When an engineer
                  builds a small feature with Claude, it&rsquo;s told to read
                  them first.
                </DecisionCopy>

                <Card className="mt-8 max-w-3xl border-l-4 border-amber-400 bg-amber-50/60 ring-amber-100">
                  <CardContent>
                    <p className="text-lg leading-relaxed font-semibold tracking-tight text-slate-900">
                      Even features built without a designer now start from our
                      design rules.
                    </p>
                  </CardContent>
                </Card>

                <GuidelinesFlow />
              </TabPanelMotion>
            </TabsContent>

            {/* Tab 3 */}
            <TabsContent value="outcome" className="min-w-0">
              <TabPanelMotion>
                <DecisionCopy lead="Describe what you need, not how it should look.">
                  People often told the tool which pop-ups and panels to use. I
                  tested the same request both ways, and the design was better
                  when the guidelines made those choices.
                </DecisionCopy>

                <BigNumber
                  before="17"
                  after="10"
                  label="Brought down design problems from 17 to 10"
                />
              </TabPanelMotion>
            </TabsContent>
          </Tabs>
        </Section>

        {/* Evaluator loop */}
        <Section
          id="evaluator"
          eyebrow="The Evaluator"
          title="I built the loop that keeps Tiger MCP improving"
        >
          <Prose>
            <p>
              A prototyping tool is only as good as its last draft. So I built
              an evaluator, with Claude Code as my hands: 24 yes/no checks for
              noise, hierarchy, cognitive load, user journey, minimal design and
              spacing. The results tell me which rule to change next.
            </p>
          </Prose>

          <Figure
            src="/images/tiger/chart-1542feeb7bf8ba9f.png"
            width={1344}
            height={510}
            alt="Diagram: How a rule earns its place in Tiger MCP (Tiger MCP improvement loop · 6 steps)"
            caption="Tiger MCP improvement loop · 6 steps"
            textVersion={
              <StepList
                items={[
                  "1. Tiger MCP builds a draft · From one written brief",
                  "2. Score it live · 24 yes/no checks, clicking through every screen",
                  "3. Find the pattern · Which checks fail again and again across drafts",
                  "4. Change one rule · In the design guides or in the instructions",
                  "5. Test old against new · Same brief, both versions, scored the same way",
                  "6. Ship it if it wins · The next draft starts from the better rule",
                  "Then back to 1. Tiger MCP builds a draft",
                ]}
              />
            }
          />

          <Prose className="mt-8">
            <p>
              The evaluator improves too. It missed spacing flaws, so I added
              four checks. Scoring from screenshots hid problems, so every
              prototype is now scored by clicking through it live.
            </p>
          </Prose>
        </Section>

        {/* Before / after stats */}
        <Section
          id="stats"
          eyebrow="Before & after"
          title="Some stats on Tiger MCP before & after the introduction of Tiger MCP evaluator"
          className="bg-slate-50"
        >
          <motion.div {...reveal()}>
            <Card className="overflow-hidden p-0">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[36rem] text-left text-base">
                  <thead className="bg-slate-50 text-sm text-slate-500">
                    <tr>
                      <th scope="col" className="px-6 py-3 font-medium">
                        Measure
                      </th>
                      <th scope="col" className="px-6 py-3 font-medium">
                        Tiger before evaluator
                      </th>
                      <th scope="col" className="px-6 py-3 font-medium">
                        <span className="inline-flex items-center gap-1.5 text-emerald-700">
                          <FlaskConical aria-hidden="true" className="size-4" />
                          Tiger after evaluator
                        </span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {evaluatorStats.map((row) => (
                      <tr
                        key={row.measure}
                        className="border-t border-slate-200"
                      >
                        <th
                          scope="row"
                          className="px-6 py-4 font-medium text-slate-900"
                        >
                          {row.measure}
                        </th>
                        <td className="px-6 py-4 text-slate-500 tabular-nums">
                          {row.before}
                        </td>
                        <td className="px-6 py-4 font-semibold text-emerald-700 tabular-nums">
                          {row.after}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </motion.div>

          <Separator className="mt-16 bg-slate-200" />
          <div className="mt-8 flex justify-end">
            <Button
              variant="outline"
              nativeButton={false}
              render={<Link href="/" />}
            >
              <ArrowLeft aria-hidden="true" />
              Back to home
            </Button>
          </div>
        </Section>
      </main>
    </MotionConfig>
  );
}

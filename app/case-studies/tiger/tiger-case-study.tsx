"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import {
  ArrowLeft,
  BadgeCheck,
  CalendarDays,
  Code,
  FileText,
  FlaskConical,
  GitBranch,
  GitPullRequest,
  Globe,
  Hammer,
  Handshake,
  MessagesSquare,
  Play,
  Presentation,
  RefreshCw,
  Rocket,
  Sparkles,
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
const amberChip = "bg-amber-50 text-amber-800 ring-1 ring-amber-200";
const emeraldChip = "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200";

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" as const },
  transition: { duration: 0.5, delay, ease: "easeOut" as const },
});

const CONTENT_SIZES = "(min-width: 1152px) 1056px, 100vw";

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

const pipelineSteps: { icon: LucideIcon; label: string; body: string }[] = [
  {
    icon: FileText,
    label: "Brief",
    body: "someone describes an idea to Claude. The tool asks a few questions and writes the brief.",
  },
  {
    icon: GitBranch,
    label: "Branch",
    body: "it creates a new GitHub branch in the product copy.",
  },
  {
    icon: Hammer,
    label: "Build",
    body: "it reads the design guides and components, writes the screen and runs automated checks.",
  },
  {
    icon: GitPullRequest,
    label: "Pull request",
    body: "the changes open as a pull request, so every prototype can be reviewed.",
  },
  {
    icon: Globe,
    label: "Preview",
    body: "netlify, a hosting service, turns the pull request into a live link to share.",
  },
  {
    icon: RefreshCw,
    label: "Change",
    body: "each follow-up request updates the same branch and the same link.",
  },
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
                  Dec 31, 2026 · Akansha Dubey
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

        {/* Idea */}
        <Section
          id="idea"
          eyebrow="The Idea"
          title="The idea: describe it, and see it in the real product"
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

          <Figure
            src="/images/tiger/chart-beced01f8e3b8c42.png"
            width={1344}
            height={524}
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
        </Section>

        {/* Under the hood */}
        <section
          id="under-the-hood"
          aria-labelledby="under-the-hood-heading"
          className="scroll-mt-8 border-t border-slate-200 bg-white"
        >
          <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
            <motion.div {...reveal()} className="max-w-3xl">
              <Badge variant="outline" className={tigerBadge}>
                Under the hood
              </Badge>
              <h3
                id="under-the-hood-heading"
                className="mt-4 text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl"
              >
                Under the hood: two repos and a preview link
              </h3>
            </motion.div>
            <Prose className="mt-6">
              <p>
                One repo holds the tool. The other holds a copy of our product,
                so prototypes never touch the live one.
              </p>
            </Prose>

            <ol className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {pipelineSteps.map((step, index) => (
                <motion.li key={step.label} {...reveal(index * 0.05)}>
                  <Card className="h-full transition-shadow hover:shadow-md hover:ring-indigo-200">
                    <CardHeader className="gap-3">
                      <div className="flex items-center gap-3">
                        <IconChip
                          icon={step.icon}
                          tone={
                            index === 4
                              ? emeraldChip
                              : index === 1 || index === 3
                                ? amberChip
                                : indigoChip
                          }
                        />
                        <span className="font-mono text-xs text-slate-500">
                          Step {index + 1}
                        </span>
                      </div>
                      <CardDescription>
                        <p className="text-base leading-relaxed text-slate-600">
                          <strong className="font-semibold text-slate-900">
                            {step.label}:
                          </strong>{" "}
                          {step.body}
                        </p>
                      </CardDescription>
                    </CardHeader>
                  </Card>
                </motion.li>
              ))}
            </ol>
          </div>

          {/* Pipeline diagram, right below "Under the hood" */}
          <div className="px-6 pb-16 md:pb-20">
            <motion.figure {...reveal()} className="mx-auto max-w-5xl">
              <div className="w-full max-w-5xl mx-auto rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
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
                    sizes="(min-width: 1024px) 992px, 100vw"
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
        </section>

        {/* Results */}
        <Section
          id="results"
          eyebrow="Results"
          title="Tiger MCP moved validation, demos and handoff earlier"
          className="bg-slate-50"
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
          title="Three design decisions that shaped what Tiger MCP makes"
        >
          <Tabs defaultValue="balto">
            <TabsList
              aria-label="Design decisions"
              className="w-full flex-col p-1 group-data-horizontal/tabs:h-auto sm:flex-row"
            >
              <TabsTrigger
                value="balto"
                className="h-auto w-full py-2 whitespace-normal"
              >
                1. Designs like Balto
              </TabsTrigger>
              <TabsTrigger
                value="guides"
                className="h-auto w-full py-2 whitespace-normal"
              >
                2. Product-owned guides
              </TabsTrigger>
              <TabsTrigger
                value="brief"
                className="h-auto w-full py-2 whitespace-normal"
              >
                3. What vs. how
              </TabsTrigger>
            </TabsList>

            <TabsContent value="balto" className="pt-6">
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                <Prose>
                  <p>
                    <strong>
                      1. Tiger MCP designs like Balto, not like a template.
                    </strong>{" "}
                    Tiger MCP was told to open every page with a label, a title
                    and a description, and to prefer a row of stat cards. Our
                    working pages go straight from filters to a table. I traced
                    the mismatch, wrote restraint rules such as “build only what
                    the brief asks”, and tested them against the current Tiger
                    MCP. The reviewer did not know which draft was which.
                  </p>
                </Prose>

                <Figure
                  src="/images/tiger/chart-d6487c41a8dff738.png"
                  width={1344}
                  height={544}
                  kind="chart"
                  alt="Chart: My rules cut unrequested elements from about 19 per draft to about 3 (unrequested elements per first draft · 3 builds per version)"
                  caption="Unrequested elements per first draft · 3 builds per version"
                  textVersion={
                    <>
                      <p>
                        Elements the brief never asked for, per first draft.
                        Same brief, scored blind.
                      </p>
                      <ul className="mt-2 space-y-1">
                        <li>Current Tiger MCP: about 21, about 19, about 17</li>
                        <li>My rules: 4, 3, 2 to 3</li>
                      </ul>
                    </>
                  }
                />

                <Figure
                  src="/images/tiger/image-597b6837e7e2b524.png"
                  width={716}
                  height={500}
                  alt="Call list built by the current Tiger MCP with three stat cards, beside my version that goes straight to the table"
                  sizes="(min-width: 768px) 716px, 100vw"
                  imageClassName="mx-auto h-auto w-full max-w-[716px]"
                  caption="The same screen after 26 rounds of replayed feedback: the current Tiger MCP (left) still opens with three stat cards, while my version (right) goes straight to the table."
                />
              </motion.div>
            </TabsContent>

            <TabsContent value="guides" className="pt-6">
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                <Prose>
                  <p>
                    <strong>
                      2. Each product brings its own design guides.
                    </strong>{" "}
                    I first proposed writing Balto’s layout straight into Tiger
                    MCP. Guides that live with each product turned out to be the
                    better option, because Tiger MCP can then serve more than
                    one. I wrote the Balto guidelines behind the guides Tiger
                    MCP now reads on every build.
                  </p>
                </Prose>
                <Card className="mt-6 max-w-3xl border-l-4 border-amber-400 bg-amber-50/50 ring-amber-100">
                  <CardContent>
                    <p className="text-base leading-relaxed text-slate-700">
                      <strong className="font-semibold text-slate-900">
                        The guides are now a company standard, not just a Tiger
                        MCP feature.
                      </strong>{" "}
                      They live in Balto’s main product repo, and the repo’s
                      instructions tell Claude to read them before it builds or
                      changes a screen. Engineers often ship smaller features
                      with Claude and no designer involved. Those features now
                      start from the same design rules as every prototype.
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>

            <TabsContent value="brief" className="pt-6">
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                <Prose>
                  <p>
                    <strong>
                      3. The brief says what, and the guides decide how.
                    </strong>{" "}
                    Four of the five large briefs I checked told Tiger MCP which
                    panels and dialogs to use. I ran one brief both ways. When
                    the brief dictated the interface, the draft had 17 problems
                    out of 24 checks. When the guides decided, it had 10.
                  </p>
                </Prose>
                <div
                  className="mt-8 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2"
                  aria-hidden="true"
                >
                  {[
                    {
                      label: "Brief dictated the interface",
                      value: 17,
                      tone: "bg-slate-300",
                    },
                    {
                      label: "Guides decided",
                      value: 10,
                      tone: "bg-indigo-600",
                    },
                  ].map((bar) => (
                    <Card key={bar.label}>
                      <CardContent className="space-y-3">
                        <p className="text-sm font-medium text-slate-500">
                          {bar.label}
                        </p>
                        <p className="text-3xl font-semibold tracking-tight text-slate-900">
                          {bar.value}
                          <span className="text-base font-medium text-slate-400">
                            {" "}
                            / 24
                          </span>
                        </p>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                          <div
                            className={`h-full rounded-full ${bar.tone}`}
                            style={{ width: `${(bar.value / 24) * 100}%` }}
                          />
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </motion.div>
            </TabsContent>
          </Tabs>
        </Section>

        {/* Evaluator loop */}
        <Section
          id="evaluator"
          eyebrow="The Evaluator"
          title="I built the loop that keeps Tiger MCP improving"
          className="bg-slate-50"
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
          title="Some stats on fox before & after the introduction of fox evaluator"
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
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-slate-500">
              Dec 31, 2026 · Akansha Dubey
            </p>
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

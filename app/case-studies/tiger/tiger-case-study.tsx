"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Clock,
  Eye,
  FileCode,
  GitBranch,
  GitMerge,
  GitPullRequest,
  Globe,
  MessageSquare,
  Play,
  Server,
  ShieldCheck,
  Shuffle,
  Sparkles,
  Terminal,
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

type Tone = "read" | "write" | "gated";

const toneBadge: Record<Tone, string> = {
  read: "border-emerald-200! bg-emerald-50 text-emerald-700!",
  write: "border-indigo-200! bg-indigo-50 text-indigo-700!",
  gated: "border-amber-200! bg-amber-50 text-amber-800!",
};

const toneChip: Record<Tone, string> = {
  read: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200",
  write: "bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200",
  gated: "bg-amber-50 text-amber-800 ring-1 ring-amber-200",
};

const toneLabel: Record<Tone, string> = {
  read: "Read",
  write: "Write",
  gated: "Human-Gated",
};

const toneIcon: Record<Tone, LucideIcon> = {
  read: Eye,
  write: GitBranch,
  gated: ShieldCheck,
};

const tigerBadge = "border-amber-200! bg-amber-50 text-amber-800!";
const primaryButton = "bg-indigo-600! text-white! hover:bg-indigo-700!";

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" as const },
  transition: { duration: 0.5, delay, ease: "easeOut" as const },
});

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const stack = ["Next.js", "Node.js MCP Server", "Octokit / GitHub API", "Netlify"];

const problems: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: Shuffle,
    title: "Handoffs lose intent",
    body: "An idea goes from a prompt to a mockup, a ticket and finally code. Each step loses context, and the result drifts away from the design system.",
  },
  {
    icon: GitBranch,
    title: "Branch admin buries the idea",
    body: "Even a one-line change means pulling main, branching, running the dev server, committing, pushing and opening a PR by hand.",
  },
  {
    icon: Clock,
    title: "Feedback arrives too late",
    body: "No one can react to a change until it's built locally and screenshotted. By then, the moment for a quick idea has passed.",
  },
];

const principles: { icon: LucideIcon; tone: Tone; title: string; body: string }[] = [
  {
    icon: BookOpen,
    tone: "read",
    title: "The design system is the source of truth",
    body: "Tiger reads DESIGN_SYSTEM.md, COMPONENTS.md and PROMPT_RULES.md before writing a single line, so every change starts on-system.",
  },
  {
    icon: GitBranch,
    tone: "write",
    title: "Branches, never main",
    body: "Every change lands on a proto/* branch with its own pull request and preview. Main is never edited directly.",
  },
  {
    icon: ShieldCheck,
    tone: "gated",
    title: "A human holds the merge key",
    body: "Only one tool can reach production, and it runs only after I've reviewed the preview and said yes.",
  },
];

type Step = {
  value: string;
  label: string;
  icon: LucideIcon;
  tone: Tone;
  title: string;
  body: string;
  snippet: { kind: "terminal" | "json"; file: string; code: string };
};

const steps: Step[] = [
  {
    value: "prompt",
    label: "Claude Desktop",
    icon: MessageSquare,
    tone: "read",
    title: "Describe the change in plain English",
    body: "I write what I want in Claude Desktop, the same way I'd brief a teammate. No branch to create and no files to open.",
    snippet: {
      kind: "terminal",
      file: "Claude Desktop",
      code: `> Using Tiger, read my design system and build a case study
  page at app/case-studies/tiger/page.tsx. Open a PR so I
  can review the Netlify Deploy Preview.`,
    },
  },
  {
    value: "mcp",
    label: "tiger-prototypes MCP",
    icon: Server,
    tone: "read",
    title: "A custom MCP server gives Claude the right tools",
    body: "A small Node.js server exposes five tightly scoped tools. Claude calls get_design_system and read_repo_file first, so it knows the rules before it writes anything.",
    snippet: {
      kind: "json",
      file: "claude_desktop_config.json",
      code: `{
  "mcpServers": {
    "tiger-prototypes": {
      "command": "node",
      "args": ["<path-to>/tiger/index.js"],
      "env": {
        "GITHUB_TOKEN": "<fine-grained token>",
        "GITHUB_REPO": "Akansha26-cell/portfolio-site"
      }
    }
  }
}`,
    },
  },
  {
    value: "github",
    label: "GitHub API",
    icon: GitPullRequest,
    tone: "write",
    title: "Octokit creates the branch, commits and opens a PR",
    body: "Tiger creates a proto/* branch from main, commits the full updated files and opens a pull request with a review summary of what changed and what to check.",
    snippet: {
      kind: "json",
      file: "commit_prototype_changes",
      code: `{
  "branch": "proto/tiger-case-study",
  "commitMessage": "Add Tiger case study page",
  "prTitle": "Prototype: Tiger case study page",
  "files": [
    { "path": "app/case-studies/tiger/page.tsx", "content": "…" }
  ]
}

→ Opened PR #2 on branch 'proto/tiger-case-study'`,
    },
  },
  {
    value: "preview",
    label: "Netlify Deploy Preview",
    icon: Globe,
    tone: "write",
    title: "Every PR gets a live preview",
    body: "Netlify builds the branch automatically and posts a Deploy Preview URL on the PR, so I can review the real page on any device within about a minute.",
    snippet: {
      kind: "terminal",
      file: "netlify · deploy preview",
      code: `$ netlify build
✔ Installed dependencies
✔ Built Next.js app
✔ Deploy Preview ready

  https://deploy-preview-2--<your-site>.netlify.app`,
    },
  },
  {
    value: "merge",
    label: "Approved merge",
    icon: GitMerge,
    tone: "gated",
    title: "Production only after a human says yes",
    body: "Once I've reviewed the preview and approved it, Tiger calls merge_prototype. Without that explicit go-ahead, nothing reaches main.",
    snippet: {
      kind: "json",
      file: "merge_prototype",
      code: `// Only after: "I've reviewed the preview, merge it."
{
  "prNumber": 2
}

→ Merged PR #2 into main`,
    },
  },
];

type Tool = {
  name: string;
  icon: LucideIcon;
  tone: Tone;
  body: string;
  example: string;
};

const tools: Tool[] = [
  {
    name: "get_design_system",
    icon: BookOpen,
    tone: "read",
    body: "Loads the design system, component inventory, prompt rules and globals.css, so every change starts on-system.",
    example: `{}`,
  },
  {
    name: "read_repo_file",
    icon: FileCode,
    tone: "read",
    body: "Reads any file from main or a prototype branch before Tiger edits it.",
    example: `{
  "path": "app/page.tsx",
  "branch": "main"
}`,
  },
  {
    name: "create_prototype_branch",
    icon: GitBranch,
    tone: "write",
    body: "Branches from main and adds the proto/ prefix automatically, so main is never touched.",
    example: `{
  "branchName": "proto/tiger-case-study"
}`,
  },
  {
    name: "commit_prototype_changes",
    icon: GitPullRequest,
    tone: "write",
    body: "Commits full-file updates to the branch and opens a pull request with a review summary.",
    example: `{
  "branch": "proto/tiger-case-study",
  "commitMessage": "…",
  "prTitle": "…",
  "prBody": "…",
  "files": [{ "path": "…", "content": "…" }]
}`,
  },
  {
    name: "merge_prototype",
    icon: GitMerge,
    tone: "gated",
    body: "Merges an approved PR into main. It runs only after I confirm that I've reviewed the preview.",
    example: `{
  "prNumber": 2
}`,
  },
];

type Filter = "all" | Tone;

const filters: { value: Filter; label: string; icon?: LucideIcon }[] = [
  { value: "all", label: "All tools" },
  { value: "read", label: "Read", icon: Eye },
  { value: "write", label: "Write", icon: GitBranch },
  { value: "gated", label: "Human-Gated", icon: ShieldCheck },
];

/* ------------------------------------------------------------------ */
/* Building blocks                                                     */
/* ------------------------------------------------------------------ */

function Section({
  id,
  eyebrow,
  title,
  intro,
  className = "bg-white",
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  intro?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`scroll-mt-8 border-t border-slate-200 ${className}`}
    >
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
        <motion.div {...reveal()} className="max-w-2xl">
          <Badge variant="outline" className={tigerBadge}>
            {eyebrow}
          </Badge>
          <h2
            id={`${id}-heading`}
            className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl"
          >
            {title}
          </h2>
          {intro ? (
            <div className="mt-4 space-y-4 text-base leading-relaxed text-slate-600">
              {intro}
            </div>
          ) : null}
        </motion.div>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}

function IconChip({ icon: Icon, tone }: { icon: LucideIcon; tone: Tone }) {
  return (
    <span
      className={`flex size-10 shrink-0 items-center justify-center rounded-lg ${toneChip[tone]}`}
    >
      <Icon aria-hidden="true" className="size-5" />
    </span>
  );
}

function CodeBlock({
  kind,
  file,
  code,
}: {
  kind: "terminal" | "json";
  file: string;
  code: string;
}) {
  const FileIcon = kind === "terminal" ? Terminal : FileCode;
  return (
    <div className="overflow-hidden rounded-xl bg-slate-950 ring-1 ring-slate-800">
      <div className="flex items-center gap-2 border-b border-slate-800 px-4 py-2.5">
        <span aria-hidden="true" className="size-2.5 rounded-full bg-slate-700" />
        <span aria-hidden="true" className="size-2.5 rounded-full bg-slate-700" />
        <span aria-hidden="true" className="size-2.5 rounded-full bg-slate-700" />
        <span className="ml-2 flex items-center gap-1.5 font-mono text-xs text-slate-400">
          <FileIcon aria-hidden="true" className="size-3.5" />
          {file}
        </span>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-slate-200 sm:text-sm">
        <code>{code}</code>
      </pre>
    </div>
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
              <Play aria-hidden="true" className="size-7 translate-x-0.5 text-white" />
            </span>
            <div>
              <p className="text-base font-medium text-white">Tiger explainer video</p>
              <p className="mt-1 text-sm text-slate-400">Coming soon</p>
            </div>
          </div>
        </>
      )}
    </motion.div>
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
  const [filter, setFilter] = React.useState<Filter>("all");
  const visibleTools =
    filter === "all" ? tools : tools.filter((tool) => tool.tone === filter);

  return (
    <MotionConfig reducedMotion="user">
      <main className="flex-1 bg-white text-slate-900">
        {/* 1. Hero */}
        <section className="relative overflow-hidden bg-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[32rem] bg-linear-to-b from-indigo-50 via-amber-50/40 to-white"
          />
          <div className="relative mx-auto max-w-6xl px-6 pt-8 pb-20 md:pb-24">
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

            <div className="mt-12 grid items-center gap-12 lg:grid-cols-[1fr_1.15fr]">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              >
                <Badge variant="outline" className={tigerBadge}>
                  <Sparkles aria-hidden="true" />
                  Case Study · Tiger
                </Badge>
                <h1 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 md:text-6xl">
                  Prompt to production,{" "}
                  <span className="text-indigo-600">with a human in the loop.</span>
                </h1>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600">
                  From natural language prompt to live Netlify Deploy Preview via
                  a custom MCP server
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Button
                    size="lg"
                    nativeButton={false}
                    render={<a href="#how-it-works" />}
                    className={`px-4! ${primaryButton}`}
                  >
                    See how it works
                    <ArrowRight aria-hidden="true" />
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    nativeButton={false}
                    render={<a href="#tools" />}
                    className="px-4!"
                  >
                    Explore the 5 tools
                  </Button>
                </div>

                <dl className="mt-10 grid gap-6 border-t border-slate-200 pt-6 sm:grid-cols-[auto_1fr] sm:gap-x-12">
                  <div>
                    <dt className="text-sm font-medium text-slate-500">Role</dt>
                    <dd className="mt-2 text-sm font-medium text-slate-900">
                      Design Engineer
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-slate-500">Stack</dt>
                    <dd className="mt-2">
                      <ul className="flex flex-wrap gap-2">
                        {stack.map((item) => (
                          <li key={item}>
                            <Badge variant="outline" className="bg-white">
                              {item}
                            </Badge>
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                </dl>
              </motion.div>

              <VideoSlot src={videoSrc} poster={videoPoster} />
            </div>
          </div>
        </section>

        {/* 2. The Problem */}
        <Section
          id="problem"
          eyebrow="The Problem"
          title="Good UI ideas die in the handoff"
          className="bg-slate-50"
          intro={
            <>
              <p>
                A UI idea is most valuable in the first few minutes, when it&apos;s
                still clear and exciting. In a typical workflow, that&apos;s
                exactly when it gets stuck: written into a ticket, waiting for a
                branch, waiting for a build, waiting for a screenshot.
              </p>
              <p>
                By the time anyone can see it running, the context is gone and
                the change has quietly drifted from the design system.
              </p>
            </>
          }
        >
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {problems.map((problem, index) => (
              <motion.div key={problem.title} {...reveal(index * 0.08)}>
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
                      <p className="text-sm leading-relaxed text-slate-600">
                        {problem.body}
                      </p>
                    </CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </div>
        </Section>

        {/* 3. The Idea */}
        <Section id="idea" eyebrow="The Idea" title="Let AI do the round trip, not the release">
          <motion.blockquote
            {...reveal()}
            className="rounded-2xl border border-indigo-100 bg-linear-to-br from-indigo-50 to-white p-8 md:p-10"
          >
            <p className="text-xl leading-relaxed font-medium tracking-tight text-slate-900 md:text-2xl">
              What if an AI could read my design rules, write on-system code,
              open a branch and a pull request, and hand me a live preview,{" "}
              <span className="text-indigo-600">
                without ever being able to ship to production on its own?
              </span>
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              That&apos;s Tiger: Claude does all the busywork between an idea and
              a reviewable preview, and I keep the one decision that matters.
            </p>
          </motion.blockquote>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {principles.map((principle, index) => (
              <motion.div key={principle.title} {...reveal(index * 0.08)}>
                <Card className="h-full transition-shadow hover:shadow-md">
                  <CardHeader className="gap-4">
                    <IconChip icon={principle.icon} tone={principle.tone} />
                    <CardTitle>
                      <h3 className="text-lg font-semibold tracking-tight text-slate-900">
                        {principle.title}
                      </h3>
                    </CardTitle>
                    <CardDescription>
                      <p className="text-sm leading-relaxed text-slate-600">
                        {principle.body}
                      </p>
                    </CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </div>
        </Section>

        {/* 4. How It Works */}
        <Section
          id="how-it-works"
          eyebrow="How It Works"
          title="Five steps from prompt to production"
          className="bg-slate-50"
          intro={<p>Click through each step to see what happens and what it looks like.</p>}
        >
          <motion.div {...reveal()}>
            <Tabs
              defaultValue={steps[0].value}
              orientation="vertical"
              className="flex-col gap-6 md:flex-row"
            >
              <TabsList
                aria-label="Tiger pipeline steps"
                className="w-full! shrink-0 p-1.5! md:w-72!"
              >
                {steps.map((step, index) => (
                  <TabsTrigger
                    key={step.value}
                    value={step.value}
                    className="h-auto! justify-start gap-3 px-3! py-2.5! text-left whitespace-normal!"
                  >
                    <span
                      className={`flex size-8 shrink-0 items-center justify-center rounded-md ${toneChip[step.tone]}`}
                    >
                      <step.icon aria-hidden="true" />
                    </span>
                    <span className="flex flex-col">
                      <span className="font-mono text-xs text-slate-500">
                        Step {index + 1}
                      </span>
                      <span>{step.label}</span>
                    </span>
                  </TabsTrigger>
                ))}
              </TabsList>

              {steps.map((step, index) => (
                <TabsContent key={step.value} value={step.value} className="min-w-0">
                  <motion.div
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                  >
                    <Card className="bg-white">
                      <CardHeader className="gap-3">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant="outline" className={toneBadge[step.tone]}>
                            Step {index + 1} of {steps.length}
                          </Badge>
                          <span className="font-mono text-xs text-slate-500">
                            {step.label}
                          </span>
                        </div>
                        <CardTitle>
                          <h3 className="text-xl font-semibold tracking-tight text-slate-900">
                            {step.title}
                          </h3>
                        </CardTitle>
                        <CardDescription>
                          <p className="text-base leading-relaxed text-slate-600">
                            {step.body}
                          </p>
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <CodeBlock {...step.snippet} />
                      </CardContent>
                    </Card>
                  </motion.div>
                </TabsContent>
              ))}
            </Tabs>
          </motion.div>
        </Section>

        {/* 5. The 5 MCP Tools */}
        <Section
          id="tools"
          eyebrow="The 5 MCP Tools"
          title="A small, deliberate toolset"
          intro={
            <p>
              Two tools read, two write to prototype branches, and only one can
              touch main, behind an explicit human approval. Filter by access
              level to see which is which.
            </p>
          }
        >
          <div
            role="group"
            aria-label="Filter tools by access level"
            className="flex flex-wrap gap-2"
          >
            {filters.map((option) => {
              const active = filter === option.value;
              const count =
                option.value === "all"
                  ? tools.length
                  : tools.filter((tool) => tool.tone === option.value).length;
              return (
                <Button
                  key={option.value}
                  variant={active ? "default" : "outline"}
                  aria-pressed={active}
                  onClick={() => setFilter(option.value)}
                  className={`rounded-full! px-3.5! ${active ? primaryButton : ""}`}
                >
                  {option.icon ? <option.icon aria-hidden="true" /> : null}
                  {option.label}
                  <span className="tabular-nums opacity-70">{count}</span>
                </Button>
              );
            })}
          </div>

          <motion.div
            layout
            className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {visibleTools.map((tool) => {
                const ToneIcon = toneIcon[tool.tone];
                return (
                  <motion.div
                    key={tool.name}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                  >
                    <Card className="h-full transition-shadow hover:shadow-md hover:ring-indigo-200">
                      <CardHeader className="gap-3">
                        <div className="flex items-center justify-between gap-3">
                          <IconChip icon={tool.icon} tone={tool.tone} />
                          <Badge variant="outline" className={toneBadge[tool.tone]}>
                            <ToneIcon aria-hidden="true" />
                            {toneLabel[tool.tone]}
                          </Badge>
                        </div>
                        <CardTitle>
                          <h3 className="mt-1 font-mono text-base font-semibold break-all text-slate-900">
                            {tool.name}
                          </h3>
                        </CardTitle>
                        <CardDescription>
                          <p className="text-sm leading-relaxed text-slate-600">
                            {tool.body}
                          </p>
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="mt-auto">
                        <Accordion>
                          <AccordionItem value={tool.name} className="border-t border-slate-200">
                            <AccordionTrigger className="text-slate-700">
                              Example call
                            </AccordionTrigger>
                            <AccordionContent>
                              <pre className="overflow-x-auto rounded-lg bg-slate-950 p-3 font-mono text-xs leading-relaxed text-slate-200">
                                <code>{tool.example}</code>
                              </pre>
                            </AccordionContent>
                          </AccordionItem>
                        </Accordion>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </Section>

        {/* 6. Meta Proof */}
        <section aria-labelledby="meta-heading" className="border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
            <motion.div
              {...reveal()}
              className="relative overflow-hidden rounded-2xl bg-slate-950 p-8 text-white shadow-2xl shadow-indigo-900/20 md:p-12"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-linear-to-br from-indigo-600/30 via-transparent to-amber-500/20"
              />
              <div className="relative">
                <Badge
                  variant="outline"
                  className="border-amber-400/40! bg-amber-400/10 text-amber-300!"
                >
                  <Sparkles aria-hidden="true" />
                  Meta Proof
                </Badge>
                <h2
                  id="meta-heading"
                  className="mt-5 max-w-3xl text-3xl font-semibold tracking-tight md:text-4xl"
                >
                  Tiger built this page.
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
                  The case study you&apos;re reading was generated, committed to a
                  prototype branch and opened as a pull request by Tiger itself.
                  It goes live only after I review its Netlify Deploy Preview and
                  approve the merge.
                </p>

                <ul className="mt-8 flex flex-wrap gap-3">
                  {[
                    { icon: GitBranch, label: "proto/tiger-case-study", mono: true },
                    { icon: GitPullRequest, label: "Pull request #2", mono: false },
                    { icon: Globe, label: "Netlify Deploy Preview", mono: false },
                    { icon: ShieldCheck, label: "Merged only with my approval", mono: false },
                  ].map((item) => (
                    <li
                      key={item.label}
                      className={`flex items-center gap-2 rounded-full bg-white/5 px-3.5 py-1.5 text-sm text-slate-200 ring-1 ring-white/10 ${item.mono ? "font-mono" : ""}`}
                    >
                      <item.icon aria-hidden="true" className="size-4 text-amber-300" />
                      {item.label}
                    </li>
                  ))}
                </ul>

                <div className="mt-10 flex flex-wrap gap-3">
                  <Button
                    size="lg"
                    nativeButton={false}
                    render={<a href="#how-it-works" />}
                    className={`px-4! ${primaryButton}`}
                  >
                    Replay the pipeline
                    <ArrowRight aria-hidden="true" />
                  </Button>
                  <Button
                    size="lg"
                    variant="ghost"
                    nativeButton={false}
                    render={<Link href="/" />}
                    className="px-4! text-slate-200! hover:bg-white/10! hover:text-white!"
                  >
                    <ArrowLeft aria-hidden="true" />
                    Back to home
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </MotionConfig>
  );
}

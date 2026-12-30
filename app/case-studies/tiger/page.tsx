import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { badgeVariants } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Tiger — Case Study",
  description:
    "From natural language prompt to live Netlify Deploy Preview via a custom MCP server.",
};

const stack = [
  "Next.js",
  "Node.js MCP Server",
  "Octokit / GitHub API",
  "Netlify",
];

const problems = [
  {
    title: "Handoffs lose intent",
    body: "A design idea passes from a prompt or mockup to a ticket and then to code. Every step strips away context, and the result drifts from the design system.",
  },
  {
    title: "Local branches add friction",
    body: "Even a one-line copy change means pulling main, creating a branch, running the dev server, committing, pushing and opening a PR by hand.",
  },
  {
    title: "Feedback arrives too late",
    body: "Reviewers can't see a change until someone builds it locally and shares a screenshot, so quick ideas are slow to judge.",
  },
];

const steps = [
  {
    title: "Claude Desktop",
    body: "I describe the change in plain language.",
  },
  {
    title: "tiger-prototypes MCP",
    body: "A custom Node.js server reads the design system and writes the code.",
  },
  {
    title: "GitHub API",
    body: "Octokit creates a proto/* branch, commits the files and opens a PR.",
  },
  {
    title: "Netlify Deploy Preview",
    body: "Every PR gets a live preview URL to review.",
  },
  {
    title: "Approved merge",
    body: "Only after explicit approval does the PR merge to production.",
  },
];

const tools = [
  {
    name: "get_design_system",
    access: "Read",
    variant: "outline" as const,
    body: "Loads the design system, component inventory, prompt rules and globals.css, so every change starts on-system.",
  },
  {
    name: "read_repo_file",
    access: "Read",
    variant: "outline" as const,
    body: "Reads any file from main or a prototype branch before it is edited.",
  },
  {
    name: "create_prototype_branch",
    access: "Write",
    variant: "secondary" as const,
    body: "Branches from main and adds the proto/ prefix, so main is never edited directly.",
  },
  {
    name: "commit_prototype_changes",
    access: "Write",
    variant: "secondary" as const,
    body: "Commits full-file updates to the branch and opens a pull request with a review summary.",
  },
  {
    name: "merge_prototype",
    access: "Approval-gated",
    variant: "default" as const,
    body: "Merges an approved PR into main. It runs only after I confirm that I have reviewed the preview.",
  },
];

export default function TigerCaseStudyPage() {
  return (
    <main className="flex-1 bg-background text-foreground">
      {/* 1. Hero */}
      <section className="mx-auto max-w-5xl px-6 py-16 md:py-24">
        <Link
          href="/"
          className={buttonVariants({
            variant: "ghost",
            className: "-ml-2.5 mb-8 text-muted-foreground",
          })}
        >
          <ArrowLeft aria-hidden="true" />
          Back to home
        </Link>

        <span className={badgeVariants({ variant: "secondary" })}>
          Case Study
        </span>
        <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
          Tiger
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
          From natural language prompt to live Netlify Deploy Preview via a
          custom MCP server
        </p>

        <dl className="mt-10 grid grid-cols-1 gap-6 border-t border-border pt-8 md:grid-cols-[auto_1fr] md:gap-x-16">
          <div className="flex flex-col gap-2">
            <dt className="text-sm font-medium text-muted-foreground">Role</dt>
            <dd className="text-sm font-medium">Design Engineer</dd>
          </div>
          <div className="flex flex-col gap-2">
            <dt className="text-sm font-medium text-muted-foreground">
              Stack
            </dt>
            <dd>
              <ul className="flex flex-wrap gap-2">
                {stack.map((item) => (
                  <li key={item} className={badgeVariants({ variant: "outline" })}>
                    {item}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
      </section>

      {/* 2. The Problem */}
      <section
        aria-labelledby="problem-heading"
        className="border-t border-border"
      >
        <div className="mx-auto max-w-5xl px-6 py-16 md:py-24">
          <h2
            id="problem-heading"
            className="text-2xl font-semibold tracking-tight md:text-3xl"
          >
            The Problem
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Rapid UI prototyping should take minutes. In practice, manual
            design-to-code handoffs and local branch management turn each small
            idea into an afternoon of setup.
          </p>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {problems.map((problem) => (
              <Card key={problem.title}>
                <CardHeader>
                  <CardTitle>
                    <h3 className="text-lg font-semibold">{problem.title}</h3>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-base leading-relaxed text-muted-foreground">
                    {problem.body}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Architecture / How It Works */}
      <section
        aria-labelledby="architecture-heading"
        className="border-t border-border bg-muted/40"
      >
        <div className="mx-auto max-w-5xl px-6 py-16 md:py-24">
          <h2
            id="architecture-heading"
            className="text-2xl font-semibold tracking-tight md:text-3xl"
          >
            How It Works
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Each prototype follows the same path from a prompt to production,
            with a human review before anything reaches main.
          </p>

          <ol className="mt-10 flex flex-col items-stretch gap-3 lg:flex-row">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="flex flex-col items-center gap-3 lg:flex-1 lg:flex-row"
              >
                <Card size="sm" className="h-full w-full">
                  <CardHeader>
                    <span className={badgeVariants({ variant: "secondary" })}>
                      Step {index + 1}
                    </span>
                    <CardTitle>
                      <h3 className="mt-2 text-lg font-semibold">
                        {step.title}
                      </h3>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{step.body}</p>
                  </CardContent>
                </Card>
                {index < steps.length - 1 && (
                  <>
                    <ArrowDown
                      aria-hidden="true"
                      className="size-5 shrink-0 text-muted-foreground lg:hidden"
                    />
                    <ArrowRight
                      aria-hidden="true"
                      className="hidden size-5 shrink-0 text-muted-foreground lg:block"
                    />
                  </>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4. The 5 MCP Tools */}
      <section
        aria-labelledby="tools-heading"
        className="border-t border-border"
      >
        <div className="mx-auto max-w-5xl px-6 py-16 md:py-24">
          <h2
            id="tools-heading"
            className="text-2xl font-semibold tracking-tight md:text-3xl"
          >
            The 5 MCP Tools
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Tiger exposes a small, deliberate set of tools. Two read, two
            write to prototype branches, and only one can touch main, behind
            an explicit approval.
          </p>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {tools.map((tool) => (
              <Card key={tool.name}>
                <CardHeader>
                  <span className={badgeVariants({ variant: tool.variant })}>
                    {tool.access}
                  </span>
                  <CardTitle>
                    <h3 className="mt-2 break-all font-mono text-lg font-semibold">
                      {tool.name}
                    </h3>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-base leading-relaxed text-muted-foreground">
                    {tool.body}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Meta Proof */}
      <section
        aria-labelledby="meta-heading"
        className="border-t border-border"
      >
        <div className="mx-auto max-w-5xl px-6 py-16 md:py-24">
          <Card className="bg-muted">
            <CardHeader>
              <span className={badgeVariants({ variant: "default" })}>
                Meta Proof
              </span>
              <CardTitle>
                <h2
                  id="meta-heading"
                  className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl"
                >
                  Tiger built this page
                </h2>
              </CardTitle>
              <CardDescription>
                <p className="text-base leading-relaxed text-muted-foreground">
                  The case study you&apos;re reading was generated, committed to
                  the{" "}
                  <code className="rounded-sm bg-background px-1.5 py-0.5 font-mono text-sm text-foreground">
                    proto/tiger-case-study
                  </code>{" "}
                  branch and opened as a pull request by Tiger itself. It
                  reached production only after I reviewed its Netlify Deploy
                  Preview and approved the merge.
                </p>
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>
    </main>
  );
}

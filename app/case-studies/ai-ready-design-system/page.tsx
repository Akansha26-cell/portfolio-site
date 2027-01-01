import { Fragment, type ReactNode } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { blocks, title, type Block } from "./content";

export const metadata: Metadata = {
  title: "Designing for a user who isn’t human: an AI-ready design system",
  description:
    "A step-by-step playbook for making a design system that AI tools can read, and using it to power Tiger MCP, Balto’s AI prototyping tool.",
};

const IMAGE_SIZES = "(min-width: 768px) 720px, 100vw";

// Turns `code` and [label](/path) into elements; everything else stays text.
function inline(text: string): ReactNode {
  return text.split(/(`[^`]+`|\[[^\]]+\]\([^)]+\))/).map((part, index) => {
    if (part.startsWith("`")) {
      return (
        <code
          key={index}
          className="rounded bg-slate-100 px-1 py-px font-mono text-[0.88em] whitespace-nowrap text-slate-900"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      return (
        <Link
          key={index}
          href={link[2]}
          className="rounded-sm font-medium text-indigo-600 underline underline-offset-4 outline-none hover:text-indigo-700 focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          {link[1]}
        </Link>
      );
    }
    return <Fragment key={index}>{part}</Fragment>;
  });
}

// One strip on wide screens, two rows on phones so the names stay readable.
function ToolsStrip() {
  return (
    <div
      role="img"
      aria-label="Tools and stack: Figma, Storybook, MCP (Model Context Protocol), Claude and FullStory"
      className="my-12"
    >
      <Image
        src="/images/ai-ready-design-system/tools-strip.png"
        width={1240}
        height={78}
        alt=""
        sizes={IMAGE_SIZES}
        className="hidden h-auto w-full sm:block"
      />
      <div className="space-y-6 sm:hidden">
        <Image
          src="/images/ai-ready-design-system/tools-row-1.png"
          width={706}
          height={78}
          alt=""
          sizes="100vw"
          className="h-auto w-full"
        />
        <Image
          src="/images/ai-ready-design-system/tools-row-2.png"
          width={473}
          height={78}
          alt=""
          sizes="67vw"
          className="h-auto w-[67%]"
        />
      </div>
    </div>
  );
}

function ArticleBlock({ block }: { block: Block }) {
  switch (block.type) {
    case "h2":
      return (
        <h2 className="mt-16 mb-5 text-3xl font-bold tracking-tight text-balance text-slate-900 md:mt-20 md:text-4xl">
          {block.text}
        </h2>
      );
    case "h3":
      return (
        <h3 className="mt-12 mb-3 text-xl font-semibold tracking-tight text-balance text-slate-900 md:text-2xl">
          {block.text}
        </h3>
      );
    case "p":
      return <p className="mb-5">{inline(block.text)}</p>;
    case "list":
      return (
        <ul className="my-5 list-disc space-y-3 pl-6 marker:text-slate-400">
          {block.items.map((item) => (
            <li key={item.text}>
              {item.lead ? (
                <>
                  <strong className="font-semibold text-slate-900">
                    {item.lead}
                  </strong>{" "}
                </>
              ) : null}
              {inline(item.text)}
            </li>
          ))}
        </ul>
      );
    case "table":
      return (
        <div
          role="group"
          aria-label="Table, scrolls sideways on small screens"
          tabIndex={0}
          className="my-8 overflow-x-auto rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          <table className="w-full min-w-140 border-collapse text-left text-base leading-normal">
            <thead>
              <tr className="border-b border-slate-400">
                {block.head.map((cell) => (
                  <th
                    key={cell}
                    scope="col"
                    className="py-3.5 pr-5 font-semibold text-slate-900"
                  >
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map(([name, ...cells]) => (
                <tr key={name} className="border-b border-slate-200 align-top">
                  <th
                    scope="row"
                    className="py-3.5 pr-5 font-semibold whitespace-nowrap text-slate-900"
                  >
                    {name}
                  </th>
                  {cells.map((cell) => (
                    <td key={cell} className="py-3.5 pr-5 text-slate-600">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "image":
      return (
        // Phones keep the image at a readable size and scroll it sideways.
        <div
          role="group"
          aria-label="Image, scrolls sideways on small screens"
          tabIndex={0}
          className={`my-10 overflow-x-auto rounded-xl border border-slate-200 bg-white outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${block.padded ? "p-3 sm:p-6" : ""}`}
        >
          <Image
            src={block.src}
            width={block.width}
            height={block.height}
            alt={block.alt}
            sizes="(min-width: 768px) 720px, (min-width: 640px) 100vw, 640px"
            className="h-auto w-full max-w-none min-w-160 sm:min-w-0"
          />
        </div>
      );
    case "tools":
      return <ToolsStrip />;
  }
}

export default function AiReadyDesignSystemPage() {
  return (
    <main className="relative flex-1 bg-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-140 bg-linear-to-b from-indigo-50 via-amber-50/40 to-white"
      />
      <article className="relative mx-auto max-w-3xl px-6 pt-8 pb-20 text-lg leading-relaxed text-slate-700 md:pb-24">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-md text-base font-medium text-slate-600 outline-none hover:text-slate-900 focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          Back to home
        </Link>

        <h1 className="mt-10 text-4xl font-bold tracking-tight text-balance text-slate-900 md:text-5xl">
          {title.lead} <span className="text-indigo-600">{title.accent}</span>
        </h1>
        <p className="mt-4 mb-9 text-lg leading-relaxed text-slate-600">
          {title.subtitle}
        </p>

        {blocks.map((block, index) => (
          <ArticleBlock key={index} block={block} />
        ))}
      </article>
    </main>
  );
}

"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  Component,
  ListChecks,
  MessageSquare,
  MonitorSmartphone,
  Plus,
  Quote,
  Sparkles,
  SquareStack,
  UserRound,
  Users,
  type LucideIcon,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { testimonials } from "./testimonials";

const FIGMA_URL =
  "https://www.figma.com/design/cbfTI4wbLU0Xv2uBytrjDH/OroSoft-2.0?node-id=111-1951";

/* ------------------------------------------------------------------ */
/* Design tokens (from .tiger/DESIGN_SYSTEM.md)                         */
/* ------------------------------------------------------------------ */

const tigerBadge = "border-amber-200 bg-amber-50 text-amber-800";
const indigoChip = "bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200";

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px 0px" as const },
  transition: { duration: 0.5, delay, ease: "easeOut" as const },
});

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const facts: { icon: LucideIcon; label: string; value: string }[] = [
  { icon: UserRound, label: "My role", value: "Sole designer, freelance" },
  { icon: Users, label: "Team", value: "In-house engineers" },
  { icon: CalendarDays, label: "When", value: "2024" },
  {
    icon: MonitorSmartphone,
    label: "Platform",
    value: "Responsive site powered by Strapi CMS",
  },
];

const steps: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: ListChecks,
    title: "List the parts",
    body: "I wrote down what the site needed: tabs, accordions, card grids, forms, carousels, a mega menu and more.",
  },
  {
    icon: Component,
    title: "Design each one once",
    body: "Every section carries its own heading, spacing and content, so it works whatever sits above or below it.",
  },
  {
    icon: MonitorSmartphone,
    title: "Fit three screens",
    body: "Each section is drawn for desktop, tablet and mobile, so nobody has to guess how it should rearrange.",
  },
  {
    icon: SquareStack,
    title: "Stack them into pages",
    body: "Engineers pick the sections a page needs, put them in order and add content. Try it in the demo at the top.",
  },
];

const requests = [
  "Add a table of contents to long blog articles.",
  "Fill the timeline bar as the visitor scrolls, on mobile too.",
  "Give carousel images a smoother transition when someone clicks next.",
];

type SectionImage = { id: string; name: string; width: number; height: number };

const pageSections: SectionImage[] = [
  { id: "header", name: "Header", width: 864, height: 48 },
  { id: "hero", name: "Hero", width: 746, height: 308 },
  { id: "products", name: "Product tabs", width: 728, height: 334 },
  { id: "services", name: "Services", width: 728, height: 400 },
  { id: "stats", name: "Stats", width: 728, height: 190 },
  { id: "testimonials", name: "Testimonials", width: 864, height: 410 },
  { id: "insights", name: "Insights", width: 726, height: 380 },
  { id: "faq", name: "FAQ", width: 728, height: 338 },
  { id: "contact", name: "Contact form", width: 726, height: 406 },
  { id: "cta", name: "CTA banner", width: 728, height: 180 },
  { id: "footer", name: "Footer", width: 720, height: 380 },
];

const presets: Record<string, string[]> = {
  Home: [
    "header",
    "hero",
    "products",
    "services",
    "testimonials",
    "insights",
    "cta",
    "footer",
  ],
  Service: ["header", "services", "stats", "faq", "cta", "footer"],
  Contact: ["header", "contact", "faq", "footer"],
};

const tokens = [
  { hex: "#ff8000", raw: "orange/500", job: "action/primary", use: "Primary button" },
  { hex: "#2263eb", raw: "blue/600", job: "text/link", use: "Links" },
  { hex: "#1e2f5f", raw: "navy/900", job: "bg/inverse", use: "Dark cards" },
  { hex: "#f1f6fc", raw: "blue/50", job: "bg/tint", use: "Tinted sections" },
  { hex: "#d92d20", raw: "red/600", job: "border/error", use: "Invalid input" },
];

const typeScale = [
  { name: "H1", spec: "Montserrat 54 px", className: "text-3xl md:text-[54px]" },
  { name: "H3", spec: "Montserrat 36 px", className: "text-2xl md:text-4xl" },
  { name: "H5", spec: "Montserrat 20 px", className: "text-xl font-medium" },
  { name: "Body Medium", spec: "DM Sans 16 px", className: "text-base" },
];

const totals = [
  { value: "88", label: "tokens for color, space, radius and breakpoints" },
  { value: "18", label: "components with states and guidelines" },
  { value: "10", label: "full-width page sections" },
  { value: "3", label: "widths: 1440, 834 and 390" },
];

const buttonStyles = [
  { name: "Brand orange", color: "#ff8000" },
  { name: "Brand blue", color: "#2263eb" },
  { name: "Navy", color: "#1e2f5f" },
];

const demoCards = [
  "Custom services",
  "Cloud hosting",
  "Neo Financials",
  "Neo Refinery",
  "Neo Trading",
  "Online reports",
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

function Prose({ children }: { children: React.ReactNode }) {
  return (
    <div className="max-w-3xl space-y-4 text-base leading-relaxed text-slate-600 [&_strong]:font-semibold [&_strong]:text-slate-900">
      {children}
    </div>
  );
}

function Shot({
  id,
  width,
  height,
  alt,
  caption,
  sizes = "(min-width: 1152px) 520px, 100vw",
}: {
  id: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  sizes?: string;
}) {
  return (
    <motion.figure {...reveal()}>
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <Image
          src={`/images/orosoft/${id}.webp`}
          width={width}
          height={height}
          alt={alt}
          sizes={sizes}
          className="h-auto w-full"
        />
      </div>
      <figcaption className="mt-3 text-sm leading-relaxed text-slate-500">
        {caption}
      </figcaption>
    </motion.figure>
  );
}

/* ------------------------------------------------------------------ */
/* Demos                                                               */
/* ------------------------------------------------------------------ */

function PageBuilder() {
  const [active, setActive] = React.useState<string[]>(presets.Home);
  const [preset, setPreset] = React.useState<string>("Home");
  const view = React.useRef<HTMLDivElement>(null);
  const shown = pageSections.filter((section) => active.includes(section.id));

  function choosePreset(value: string) {
    setPreset(value);
    setActive(presets[value]);
    view.current?.scrollTo({ top: 0 });
  }

  function toggle(id: string) {
    setPreset("");
    setActive((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
      className="min-w-0 overflow-hidden rounded-xl bg-white shadow-2xl shadow-indigo-900/10 ring-1 ring-slate-900/10"
    >
      <div className="border-b border-slate-200 bg-slate-50 p-3">
        <Tabs value={preset} onValueChange={(value) => choosePreset(String(value))}>
          <TabsList
            aria-label="Example pages"
            className="w-full bg-slate-200/70 group-data-horizontal/tabs:h-11"
          >
            {Object.keys(presets).map((name) => (
              <TabsTrigger key={name} value={name} className="text-base">
                {name}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      <div
        ref={view}
        tabIndex={0}
        role="region"
        aria-label="Page preview"
        className="h-80 overflow-y-auto outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-inset md:h-96"
      >
        {shown.map((section) => (
          <motion.div
            key={section.id}
            layout="position"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25 }}
          >
            <Image
              src={`/images/orosoft/${section.id}.webp`}
              width={section.width}
              height={section.height}
              alt={`${section.name} section`}
              sizes="(min-width: 1024px) 560px, 100vw"
              loading="eager"
              className="h-auto w-full"
            />
          </motion.div>
        ))}
      </div>

      <div className="border-t border-slate-200 p-4">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Sections">
          {pageSections.map((section) => {
            const on = active.includes(section.id);
            return (
              <Button
                key={section.id}
                variant="outline"
                aria-pressed={on}
                onClick={() => toggle(section.id)}
                className={
                  on
                    ? "h-10 border-indigo-200 bg-indigo-50 px-3 text-indigo-700 hover:bg-indigo-100 hover:text-indigo-700"
                    : "h-10 px-3 text-slate-600"
                }
              >
                {on ? (
                  <Check aria-hidden="true" />
                ) : (
                  <Plus aria-hidden="true" />
                )}
                {section.name}
              </Button>
            );
          })}
        </div>
        <p aria-live="polite" className="mt-3 text-base text-slate-600">
          {shown.length
            ? `Example page made of ${shown.length} reusable ${shown.length === 1 ? "section" : "sections"}. Select one to add or remove it.`
            : "An empty page. Select a section to start building."}
        </p>
      </div>
    </motion.div>
  );
}

function InstanceDemo() {
  const [style, setStyle] = React.useState(0);
  const [radius, setRadius] = React.useState(8);

  const button = (label: string, instance = true, wide = false) => (
    <span
      className={`inline-flex min-h-11 items-center justify-center px-4 text-base font-medium text-white transition-all duration-200 ${instance ? "outline-2 outline-offset-4 outline-indigo-400 outline-dashed" : ""} ${wide ? "w-full" : ""}`}
      style={{
        backgroundColor: buttonStyles[style].color,
        borderRadius: radius,
      }}
    >
      {label}
    </span>
  );

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_2fr]">
      <Card className="bg-white ring-2 ring-indigo-500">
        <CardContent className="flex flex-col gap-5 py-2">
          <p className="flex items-center gap-2 text-base font-semibold text-indigo-700">
            <Component aria-hidden="true" className="size-5" />
            Main component
          </p>
          <div className="flex justify-center rounded-lg bg-slate-50 py-9">
            {button("Button label", false)}
          </div>
          <div className="grid gap-2" role="group" aria-label="Button style">
            {buttonStyles.map((option, index) => (
              <Button
                key={option.name}
                variant="outline"
                aria-pressed={style === index}
                onClick={() => setStyle(index)}
                className={`h-11 justify-start gap-3 px-3 ${style === index ? "border-indigo-500 bg-indigo-50 text-indigo-700 hover:bg-indigo-50 hover:text-indigo-700" : "text-slate-600"}`}
              >
                <span
                  aria-hidden="true"
                  className="size-4 rounded-full"
                  style={{ backgroundColor: option.color }}
                />
                {option.name}
              </Button>
            ))}
          </div>
          <label htmlFor="corner-radius" className="text-base text-slate-700">
            Corner radius
            <input
              id="corner-radius"
              type="range"
              min={0}
              max={22}
              value={radius}
              onChange={(event) => setRadius(Number(event.target.value))}
              className="mt-1 block h-11 w-full accent-indigo-600"
            />
          </label>
        </CardContent>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-6 sm:col-span-2">
          <p className="text-lg font-medium text-slate-900">Header</p>
          {button("Book a demo")}
        </div>
        <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-slate-200 bg-white p-6">
          <p className="text-lg font-medium text-slate-900">Insights</p>
          {button("Explore all")}
        </div>
        <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-6">
          <p className="text-lg font-medium text-slate-900">Question form</p>
          <span className="rounded-lg border border-slate-300 px-3 py-2 text-base text-slate-500">
            name@company.com
          </span>
          <div className="mt-2">{button("Submit", true, true)}</div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-slate-950 p-6 sm:col-span-2">
          <p className="text-lg font-medium text-white">
            Transform how you manage your bullion business
          </p>
          {button("Get started")}
        </div>
      </div>
    </div>
  );
}

function getLayout(width: number) {
  const base =
    width >= 1200
      ? { device: "Desktop", margin: 80, gap: 32, padding: 80 }
      : width >= 768
        ? { device: "Tablet", margin: 40, gap: 24, padding: 64 }
        : { device: "Mobile", margin: 16, gap: 16, padding: 40 };
  const inner = width - base.margin * 2;
  const columns = Math.max(1, Math.floor((inner + base.gap) / (340 + base.gap)));
  return { ...base, columns: Math.min(columns, 3) };
}

function AutoLayoutDemo() {
  const [width, setWidth] = React.useState(1180);
  const [stageWidth, setStageWidth] = React.useState(1056);
  const [frameHeight, setFrameHeight] = React.useState(520);
  const stage = React.useRef<HTMLDivElement>(null);
  const frame = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const observer = new ResizeObserver(() => {
      if (stage.current) setStageWidth(stage.current.clientWidth);
      if (frame.current) setFrameHeight(frame.current.offsetHeight);
    });
    if (stage.current) observer.observe(stage.current);
    if (frame.current) observer.observe(frame.current);
    return () => observer.disconnect();
  }, []);

  const layout = getLayout(width);
  const scale = Math.min(Math.max(stageWidth / 1440, 0.62), stageWidth / width);

  return (
    <div>
      <label htmlFor="frame-width" className="text-base font-medium text-slate-900">
        Frame width
        <input
          id="frame-width"
          type="range"
          min={360}
          max={1440}
          value={width}
          onChange={(event) => setWidth(Number(event.target.value))}
          className="mt-1 block h-11 w-full accent-indigo-600"
        />
      </label>

      <dl className="mt-2 grid grid-cols-2 gap-4 md:grid-cols-4">
        {[
          { label: layout.device, value: `${width} px` },
          { label: layout.columns === 1 ? "column" : "columns", value: layout.columns },
          { label: "side margin", value: `${layout.margin} px` },
          { label: "gap", value: `${layout.gap} px` },
        ].map((item, index) => (
          <div key={index} className="flex flex-col-reverse">
            <dt className="text-base text-slate-600">{item.label}</dt>
            <dd className="text-2xl font-semibold tracking-tight text-indigo-600 tabular-nums md:text-3xl">
              {item.value}
            </dd>
          </div>
        ))}
      </dl>

      <div
        ref={stage}
        aria-hidden="true"
        className="relative mt-6 overflow-hidden rounded-xl bg-slate-950"
        style={{ height: frameHeight * scale }}
      >
        <div
          ref={frame}
          className="absolute top-0 left-0 origin-top-left bg-amber-200"
          style={{
            width,
            padding: `${layout.padding}px ${layout.margin}px`,
            transform: `scale(${scale})`,
          }}
        >
          <div
            className="grid bg-indigo-200"
            style={{
              gap: layout.gap,
              gridTemplateColumns: `repeat(${layout.columns}, minmax(0, 1fr))`,
            }}
          >
            {demoCards.map((card) => (
              <div key={card} className="overflow-hidden rounded-xl bg-white">
                <div className="h-28 bg-linear-to-br from-indigo-900 to-indigo-500" />
                <p className="px-6 py-5 text-2xl font-medium text-slate-900">
                  {card}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-base text-slate-600">
        <li className="flex items-center gap-2">
          <span aria-hidden="true" className="size-4 rounded bg-amber-200" />
          Margin and section padding
        </li>
        <li className="flex items-center gap-2">
          <span aria-hidden="true" className="size-4 rounded bg-indigo-200" />
          Gap between cards
        </li>
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export function OrosoftCaseStudy() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="flex-1 bg-white text-slate-900">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-linear-to-b from-indigo-50/70 via-white to-white"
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

            <div className="mt-10 grid items-center gap-12 lg:grid-cols-[1fr_1.15fr]">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="min-w-0"
              >
                <Badge variant="outline" className={tigerBadge}>
                  <Sparkles aria-hidden="true" />
                  Case Study · OroSoft
                </Badge>
                <h1 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
                  Designing for the{" "}
                  <span className="whitespace-nowrap text-indigo-600">day I leave</span>
                </h1>
                <p className="mt-4 text-base font-medium text-slate-500">
                  Akansha Dubey
                </p>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
                  OroSoft had engineers and no designer. So the website redesign
                  had a second job: leave them able to build good pages without
                  me.
                </p>
                <Button
                  nativeButton={false}
                  render={
                    <a
                      href={FIGMA_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                    />
                  }
                  className="mt-8 h-11 bg-indigo-600 px-4 text-white hover:bg-indigo-700"
                >
                  Open the Figma file
                  <ArrowUpRight aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </Button>
              </motion.div>

              <PageBuilder />
            </div>

            <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {facts.map((fact, index) => (
                <motion.div key={fact.label} {...reveal(index * 0.05)}>
                  <Card className="h-full bg-white transition-shadow hover:shadow-md">
                    <CardContent className="flex h-full flex-col gap-3">
                      <p className="flex items-center gap-2 text-base font-medium text-slate-500">
                        <fact.icon
                          aria-hidden="true"
                          className="size-4 text-amber-500"
                        />
                        {fact.label}
                      </p>
                      <p className="text-base leading-relaxed text-slate-700">
                        {fact.value}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Brief */}
        <Section
          id="brief"
          eyebrow="The Brief"
          title="The website was the easy half of the brief"
          className="bg-slate-50"
        >
          <Prose>
            <p>
              OroSoft makes software for precious metals businesses. They wanted
              a full redesign and a move to Strapi, a content system where pages
              are assembled from blocks.
            </p>
            <p>
              My contract would end. Their need for new pages wouldn’t. A set of
              polished page designs would have gone stale with the first page
              nobody had designed.
            </p>
            <p>
              <strong>
                So I stopped treating pages as the thing to design.
              </strong>{" "}
              I looked for the parts that pages share, and designed each part
              once as a finished section. A page is then a stack of those
              sections with its own words and images, which is also how Strapi
              puts pages together.
            </p>
          </Prose>
          <ol className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <motion.li key={step.title} {...reveal(index * 0.06)}>
                <Card className="h-full bg-white transition-shadow hover:shadow-md">
                  <CardContent className="flex flex-col gap-4 py-2">
                    <span
                      className={`flex size-10 items-center justify-center rounded-lg ${indigoChip}`}
                    >
                      <step.icon aria-hidden="true" className="size-5" />
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold tracking-tight text-slate-900">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-base leading-relaxed text-slate-600">
                        {step.body}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.li>
            ))}
          </ol>
        </Section>

        {/* Collaboration */}
        <Section
          id="collaboration"
          eyebrow="Working in the Open"
          title="I let everyone see the mess"
        >
          <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <Prose>
                <p>
                  I kept a page called “messy playground” where engineers and
                  stakeholders could watch the work and push back early. It held
                  eight hero directions, plus color and font studies.
                </p>
              </Prose>
              <p className="mt-8 text-6xl font-bold tracking-tight text-indigo-600 md:text-7xl">
                170+
              </p>
              <p className="mt-2 text-lg font-medium tracking-tight text-slate-900">
                comment threads in the file
              </p>
            </div>
            <figure>
              <ul className="space-y-4">
                {requests.map((request, index) => (
                  <motion.li key={request} {...reveal(index * 0.08)}>
                    <Card className="bg-white">
                      <CardContent className="flex items-center gap-4">
                        <span
                          className={`flex size-10 shrink-0 items-center justify-center rounded-lg ${indigoChip}`}
                        >
                          <MessageSquare aria-hidden="true" className="size-5" />
                        </span>
                        <p className="text-base leading-relaxed text-slate-700">
                          {request}
                        </p>
                      </CardContent>
                    </Card>
                  </motion.li>
                ))}
              </ul>
              <figcaption className="mt-3 text-sm text-slate-500">
                Requests from the file, paraphrased.
              </figcaption>
            </figure>
          </div>
        </Section>

        {/* Sections */}
        <Section
          id="sections"
          eyebrow="The Design"
          title="What the sections look like"
          className="bg-slate-50"
        >
          <Prose>
            <p>
              More than 20 page types, from product pages to job posts, designed
              at three widths with one visual language.
            </p>
          </Prose>
          <div className="mt-10 grid gap-8">
            <Shot
              id="testimonials"
              width={864}
              height={410}
              alt="Testimonial carousel with a navy photo card and a blue text card"
              caption="Testimonial section, shown with sample quotes. Cards work with or without a photo."
              sizes="(min-width: 1152px) 1056px, 100vw"
            />
            <div className="grid gap-8 md:grid-cols-2">
              <Shot
                id="services"
                width={728}
                height={400}
                alt="Two service cards with images and Learn more buttons"
                caption="Service cards for the two service lines"
              />
              <Shot
                id="insights"
                width={726}
                height={380}
                alt="Three article cards with images"
                caption="Article cards for insights and blogs"
              />
            </div>
          </div>
        </Section>

        {/* Design system */}
        <Section
          id="system"
          eyebrow="The Design System"
          title="One system holds the sections together"
        >
          <Prose>
            <p>
              Colors have names that describe their job. An engineer asks for
              “action/primary”, not a hex code, so changing the brand orange
              means changing one value.
            </p>
          </Prose>

          <motion.div {...reveal()} className="mt-8">
            <Card className="overflow-hidden p-0">
              <table className="w-full text-left text-base">
                <thead className="bg-slate-50 text-slate-500">
                  <tr>
                    <th scope="col" className="px-3 py-3 font-medium sm:px-6">
                      Raw value
                    </th>
                    <th scope="col" className="px-3 py-3 font-medium sm:px-6">
                      Job it does
                    </th>
                    <th scope="col" className="px-3 py-3 font-medium sm:px-6">
                      Where it’s used
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {tokens.map((token) => (
                    <tr key={token.raw} className="border-t border-slate-200">
                      <th
                        scope="row"
                        className="px-3 py-4 font-medium text-slate-900 sm:px-6"
                      >
                        <span className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
                          <span
                            aria-hidden="true"
                            className="size-7 shrink-0 rounded-md ring-1 ring-slate-900/10"
                            style={{ backgroundColor: token.hex }}
                          />
                          {token.raw}
                        </span>
                      </th>
                      <td className="px-3 py-4 text-slate-700 sm:px-6">
                        <span className="flex items-center gap-3">
                          <ArrowRight
                            aria-hidden="true"
                            className="hidden size-4 shrink-0 text-indigo-500 sm:block"
                          />
                          <span>
                            {token.job.split("/")[0]}/<wbr />
                            {token.job.split("/")[1]}
                          </span>
                        </span>
                      </td>
                      <td className="px-3 py-4 text-slate-700 sm:px-6">
                        {token.use}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          </motion.div>

          <motion.dl {...reveal()} className="mt-12 border-t border-slate-200">
            {typeScale.map((style) => (
              <div
                key={style.name}
                className="flex flex-col gap-1 border-b border-slate-200 py-4 md:flex-row-reverse md:items-baseline md:justify-between"
              >
                <dt className="shrink-0 text-base text-slate-500">
                  {style.name}, {style.spec}
                </dt>
                <dd
                  className={`leading-tight text-slate-900 ${style.className}`}
                  style={{
                    fontFamily: style.spec.startsWith("DM")
                      ? "var(--font-dm-sans), sans-serif"
                      : "var(--font-montserrat), sans-serif",
                  }}
                >
                  Built for precious metals
                </dd>
              </div>
            ))}
          </motion.dl>

          <dl className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {totals.map((total) => (
              <Card key={total.label} className="bg-indigo-50/40 ring-indigo-100">
                <CardContent className="flex flex-col-reverse justify-end gap-2">
                  <dt className="text-base leading-relaxed text-slate-600">
                    {total.label}
                  </dt>
                  <dd className="text-4xl font-bold tracking-tight text-indigo-600 md:text-5xl">
                    {total.value}
                  </dd>
                </CardContent>
              </Card>
            ))}
          </dl>
        </Section>

        {/* Instances */}
        <Section
          id="instances"
          eyebrow="Components & Instances"
          title="Change it once, and every copy follows"
          className="bg-slate-50"
        >
          <Prose>
            <p>
              The page sections are made of linked copies, called instances. The
              label on each can differ, but the style comes from one main
              component. Restyle the main button and watch the rest.
            </p>
          </Prose>
          <div className="mt-8">
            <InstanceDemo />
          </div>
        </Section>

        {/* Auto layout */}
        <Section
          id="auto-layout"
          eyebrow="Auto Layout"
          title="Layouts that answer “what about tablet?”"
        >
          <Prose>
            <p>
              Every section uses auto layout, so cards fill the row and wrap when
              they run out of room. Drag the width and watch the columns, margins
              and gaps change.
            </p>
          </Prose>
          <div className="mt-8">
            <AutoLayoutDemo />
          </div>
          <div className="mt-12 grid grid-cols-[746fr_444fr_214fr] items-end gap-3 sm:gap-6">
            <Shot id="hero" width={746} height={308} alt="Hero section on desktop, copy beside a laptop" caption="Desktop" />
            <Shot id="hero-tablet" width={444} height={278} alt="Hero section on tablet" caption="Tablet" />
            <Shot id="hero-mobile" width={214} height={376} alt="Hero section on mobile, image below the copy" caption="Mobile" />
          </div>
        </Section>

        {/* Testimonials: hidden until testimonials.ts has approved quotes */}
        {testimonials.length > 0 ? (
          <Section
            id="testimonials"
            eyebrow="Testimonials"
            title="What the team at OroSoft says"
            className="bg-slate-50"
          >
            <ul className="grid gap-6 md:grid-cols-2">
              {testimonials.map((item, index) => (
                <motion.li key={item.name} {...reveal(index * 0.08)}>
                  <Card className="h-full bg-white">
                    <CardContent className="h-full py-2">
                      <figure className="flex h-full flex-col gap-5">
                        <Quote aria-hidden="true" className="size-7 text-amber-500" />
                        <blockquote className="text-lg leading-relaxed text-slate-700">
                          {item.quote}
                        </blockquote>
                        <figcaption className="mt-auto text-base">
                          <span className="block font-semibold text-slate-900">
                            {item.name}
                          </span>
                          <span className="text-slate-500">{item.role}</span>
                        </figcaption>
                      </figure>
                    </CardContent>
                  </Card>
                </motion.li>
              ))}
            </ul>
          </Section>
        ) : null}

        <div className="mx-auto max-w-6xl px-6 pb-16">
          <Separator className="bg-slate-200" />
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
        </div>
      </main>
    </MotionConfig>
  );
}

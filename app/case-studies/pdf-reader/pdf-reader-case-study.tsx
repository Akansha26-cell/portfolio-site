"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import {
  Accessibility,
  ArrowLeft,
  CalendarDays,
  Component,
  Layers,
  Palette,
  Plus,
  Smartphone,
  SlidersHorizontal,
  Sparkles,
  Timer,
  Trash2,
  UserRound,
  Users,
  type LucideIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { AutoScrollDemo } from "./auto-scroll-demo";

const APP_STORE = "https://apps.apple.com/us/app/pdf-reader-auto-scroll-scan/id6755335926";
const FIGMA_FILE = "https://www.figma.com/design/UtI9tEtVLA5ElEHREIx53o";
const RAJESH = "https://www.linkedin.com/in/rajesh-kumar-155998184/";
const IMAGES = "/images/pdf-reader";

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" as const },
  transition: { duration: 0.5, delay, ease: "easeOut" as const },
});

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const facts: { icon: LucideIcon; label: string; value: React.ReactNode }[] = [
  {
    icon: UserRound,
    label: "My role",
    value: "UX audit, design strategy, interaction and visual design, design system",
  },
  { icon: CalendarDays, label: "Year", value: "2025" },
  {
    icon: Users,
    label: "Team",
    value: (
      <>
        Akansha Dubey, design; <TextLink href={RAJESH}>Rajesh Ray</TextLink>, development
      </>
    ),
  },
  { icon: Smartphone, label: "Platforms", value: "Android, then iOS" },
  {
    icon: Timer,
    label: "Redesign time",
    value: "Two weeks from redesign to Android launch",
  },
  {
    icon: Component,
    label: "Design file",
    value: <TextLink href={FIGMA_FILE}>Figma: screens, states, components and tokens</TextLink>,
  },
];

const themes: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: Sparkles,
    title: "Simplify the interface",
    body: "Fewer things competing with the document.",
  },
  {
    icon: Layers,
    title: "Strengthen the hierarchy",
    body: "Make the next action obvious on each screen.",
  },
  {
    icon: Accessibility,
    title: "Improve accessibility",
    body: "Make the app easier to read and operate.",
  },
];

const results: { stat: string; label: string }[] = [
  { stat: "70,000+", label: "downloads of the redesigned Android app" },
  { stat: "4.4", label: "rating on the Play Store" },
  { stat: "2026", label: "acquired by a Serbian company" },
];

const changes: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: Trash2,
    title: "Deleting is too easy",
    body: "Delete removes a file immediately. It needs a confirmation or an undo.",
  },
  {
    icon: Plus,
    title: "The add button doesn’t show its open state",
    body: "The close icon rotates into a plus, so open and closed look the same.",
  },
  {
    icon: SlidersHorizontal,
    title: "Presets and slider disagree",
    body: "Part of the slider’s range matches no preset, so nothing is highlighted there.",
  },
  {
    icon: Palette,
    title: "The palette grew too wide",
    body: "Similar golds and grays built up screen by screen. I would settle the shared tokens earlier.",
  },
];

/* ------------------------------------------------------------------ */
/* Building blocks                                                     */
/* ------------------------------------------------------------------ */

function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="rounded-sm font-medium text-indigo-600 underline underline-offset-4 outline-none hover:text-indigo-700 focus-visible:ring-2 focus-visible:ring-indigo-500"
    >
      {children}
    </a>
  );
}

function Section({
  id,
  title,
  className = "bg-white",
  children,
}: {
  id: string;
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
        <motion.h2
          {...reveal()}
          id={`${id}-heading`}
          className="max-w-3xl text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl"
        >
          {title}
        </motion.h2>
        <div className="mt-6">{children}</div>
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

/** One app screen in a plain phone outline. */
function Phone({
  name,
  alt,
  caption,
  delay = 0,
}: {
  name: string;
  alt: string;
  caption?: string;
  delay?: number;
}) {
  return (
    <motion.figure {...reveal(delay)} className="mx-auto w-full max-w-66">
      <div className="overflow-hidden rounded-[2.25rem] border-[6px] border-slate-900 bg-slate-900 shadow-xl shadow-slate-900/15">
        <Image
          src={`${IMAGES}/${name}.webp`}
          width={786}
          height={1704}
          alt={alt}
          sizes="264px"
          className="h-auto w-full rounded-[1.85rem]"
        />
      </div>
      {caption ? (
        <figcaption className="mt-3 text-center text-sm leading-relaxed text-slate-500">
          {caption}
        </figcaption>
      ) : null}
    </motion.figure>
  );
}

/** A decision beside the screens that show it. Every other one is mirrored. */
function Decision({
  title,
  body,
  flip = false,
  children,
}: {
  title: string;
  body: React.ReactNode;
  flip?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <motion.div {...reveal()} className={flip ? "lg:order-2" : undefined}>
        <h3 className="text-2xl font-semibold tracking-tight text-slate-900">{title}</h3>
        <div className="mt-3 space-y-4 text-base leading-relaxed text-slate-600">{body}</div>
      </motion.div>
      <div className="rounded-2xl bg-amber-50 p-6 ring-1 ring-amber-100 sm:p-10">{children}</div>
    </div>
  );
}

function IconCards({
  items,
  className,
}: {
  items: { icon: LucideIcon; title: string; body: string }[];
  className: string;
}) {
  return (
    <ul className={`grid grid-cols-1 gap-6 ${className}`}>
      {items.map((item, index) => (
        <motion.li key={item.title} {...reveal(index * 0.06)}>
          <Card className="h-full bg-white transition-shadow hover:shadow-md">
            <CardHeader className="gap-4">
              <span className="flex size-10 items-center justify-center rounded-lg bg-slate-900 text-white">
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
        </motion.li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export function PdfReaderCaseStudy() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="flex-1 bg-white text-slate-900">
        {/* Hero */}
        <section className="relative overflow-hidden bg-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[32rem] bg-linear-to-b from-amber-50 via-amber-50/40 to-white"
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

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="mx-auto mt-10 max-w-3xl text-center text-4xl font-bold tracking-tight text-balance text-slate-900 md:text-5xl"
            >
              PDF Reader Auto Scroll:{" "}
              <span className="text-indigo-600">reading without hands</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
              className="mt-10 aspect-video overflow-hidden rounded-xl bg-[#f6eee3] shadow-2xl shadow-amber-900/10 ring-1 ring-slate-900/10"
            >
              <video
                className="h-full w-full object-cover"
                src="/videos/pdf-reader-demo.mp4"
                poster="/videos/pdf-reader-demo-poster.jpg"
                controls
                playsInline
                preload="metadata"
                aria-label="PDF Reader Auto Scroll demo: opening a file, reading hands-free, changing speed, pausing, scanning and dark mode. Music only, no speech."
              />
            </motion.div>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {facts.map((fact, index) => (
                <motion.div key={fact.label} {...reveal(index * 0.05)}>
                  <Card className="h-full bg-white transition-shadow hover:shadow-md">
                    <CardContent className="flex h-full flex-col gap-3">
                      <p className="flex items-center gap-2 text-base font-medium text-slate-500">
                        <fact.icon aria-hidden="true" className="size-4 text-amber-500" />
                        {fact.label}
                      </p>
                      <p className="text-base leading-relaxed text-slate-700">{fact.value}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            <motion.p
              {...reveal()}
              className="mx-auto mt-14 max-w-3xl text-center text-lg leading-relaxed text-slate-600"
            >
              <strong className="font-semibold text-slate-900">
                I redesigned a PDF reader around one moment: wanting to keep reading when your hands
                are busy.
              </strong>{" "}
              The Android app passed 70,000 downloads with a 4.4 Play Store rating and was acquired
              in 2026. The iOS version is live on the <TextLink href={APP_STORE}>App Store</TextLink>.
            </motion.p>
          </div>
        </section>

        <Section id="story" title="Cold hands, long novel" className="bg-slate-50">
          <div className="grid items-start gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
            <div>
              <Prose>
                <p>
                  In the winter of 2022 I was reading a novel as a PDF on my phone, wrapped in a
                  blanket. Every page turn meant taking a hand out of the warmth. I wanted the page
                  to move by itself, at my speed.
                </p>
                <p>
                  I found an Android app that already did this, built by Rajesh Ray. The core idea
                  worked. The interface around it was harder to use than it needed to be, so I wrote
                  to Rajesh and proposed a redesign.
                </p>
              </Prose>
              <Card className="mt-8 max-w-3xl bg-indigo-50/50 ring-indigo-100">
                <CardContent>
                  <p className="text-base leading-relaxed text-slate-600">
                    That gave us a clear test for every decision:
                  </p>
                  <p className="mt-2 text-xl leading-snug font-semibold tracking-tight text-slate-900">
                    once reading starts, does this help the reader keep their hands off the phone?
                  </p>
                </CardContent>
              </Card>
            </div>
            <Phone
              name="reader-on"
              alt="The reader with auto scroll on and the Relaxed speed selected"
              caption="The page moves, the hands stay warm"
            />
          </div>
        </Section>

        <Section id="audit" title="Starting with an audit">
          <Prose>
            <p>
              I audited the existing app before drawing anything, then ranked the problems so we
              could ship in two weeks. Three themes came out of it:
            </p>
          </Prose>
          <div className="mt-8">
            <IconCards items={themes} className="md:grid-cols-3" />
          </div>
        </Section>

        <Section id="reader" title="Designing the reader" className="bg-slate-50">
          <Prose>
            <p>
              The reader is where the product succeeds or fails, so it got the most attention.
            </p>
          </Prose>

          <div className="mt-12 space-y-16 md:space-y-24">
            <Decision
              title="Controls that leave"
              body={
                <p>
                  One tap hides the toolbar and the control panel together, and another brings them
                  back. While auto scroll is on, the panel says so: “Tap page to hide controls.” The
                  cost is discoverability, which is why the instruction sits beside the switch that
                  makes it relevant.
                </p>
              }
            >
              <div className="grid grid-cols-2 gap-4 sm:gap-6">
                <Phone
                  name="reader-off"
                  alt="The reader with its toolbar and control panel visible"
                  caption="Controls visible"
                />
                <Phone
                  name="reader-page"
                  alt="The reader with every control hidden, only the page showing"
                  caption="One tap later"
                  delay={0.1}
                />
              </div>
            </Decision>

            <Decision
              flip
              title="Speed in words first, numbers never"
              body={
                <>
                  <p>
                    Nobody knows whether they read at speed 3 or 5. Four presets, Slow, Relaxed,
                    Steady and Fast, give readers a starting point in plain language. A slider
                    underneath handles fine tuning. The app remembers the last speed, so the next
                    session starts where the reader left off.
                  </p>
                  <p className="font-medium text-slate-900">
                    Try it: pick a pace, then hold the page to pause.
                  </p>
                </>
              }
            >
              <AutoScrollDemo />
            </Decision>

            <Decision
              title="Hold to pause"
              body={
                <p>
                  People stop to reread a line or think. Holding anywhere on the page pauses the
                  scroll, and letting go resumes it. There is no small target to find. Because a
                  hold gesture is invisible, a short hint appears the first time auto scroll is
                  turned on, stays for three seconds, and never returns.
                </p>
              }
            >
              <div className="grid grid-cols-2 gap-4 sm:gap-6">
                <Phone
                  name="reader-hint"
                  alt="A hint above the control panel reads: Hold anywhere to pause scrolling"
                  caption="The hint, shown once"
                />
                <Phone
                  name="reader-hold"
                  alt="A finger holding the middle of the page while scrolling is paused"
                  caption="Hold anywhere"
                  delay={0.1}
                />
              </div>
            </Decision>

            <Decision
              flip
              title="Brightness where you read"
              body={
                <p>
                  Brightness sits in the same panel, so a late-night reader doesn’t have to leave
                  the page. Closing the document restores the phone’s original brightness.
                </p>
              }
            >
              <div className="grid grid-cols-2 gap-4 sm:gap-6">
                <Phone
                  name="night-bright"
                  alt="The reader in dark appearance with the brightness slider past halfway"
                  caption="Before"
                />
                <Phone
                  name="night-dim"
                  alt="The same page dimmed, with the brightness slider turned down"
                  caption="Turned down for the night"
                  delay={0.1}
                />
              </div>
            </Decision>
          </div>
        </Section>

        <Section id="visual-design" title="Visual design: quiet, then warm">
          <Prose>
            <p>
              Most of the app is deliberately plain. White or black surfaces, gray text and one blue
              for actions keep attention on the document.
            </p>
            <p>
              Gold marks Premium. It carries the upgrade card in Profile, the price and the purchase
              button, so the paid offer stands apart from everyday actions. Rounded type gives the
              reader controls, Profile and Premium a softer voice than the system type used for
              files and lists.
            </p>
          </Prose>
          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-8 lg:grid-cols-4">
            <Phone name="home" alt="Home in light appearance, a plain list of files" caption="Home, light" />
            <Phone name="home-dark" alt="Home in dark appearance" caption="Home, dark" delay={0.06} />
            <Phone
              name="profile-free"
              alt="Profile with a gold upgrade card at the top"
              caption="Profile, with the upgrade card"
              delay={0.12}
            />
            <Phone
              name="premium"
              alt="Premium screen with a gold crown, price and purchase button"
              caption="Premium"
              delay={0.18}
            />
          </div>

          <div className="mt-16 grid gap-10 md:grid-cols-2 md:gap-16">
            <motion.div {...reveal()}>
              <h3 className="text-2xl font-semibold tracking-tight text-slate-900">
                From Android to iOS
              </h3>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                For Android, I built a modular system with reusable components and responsive
                layouts for phones and tablets. The iOS version follows the platform: large titles,
                sheets, SF Symbols, system text styles, and light and dark appearance.
              </p>
            </motion.div>
            <motion.div {...reveal(0.06)}>
              <h3 className="text-2xl font-semibold tracking-tight text-slate-900">
                The design file
              </h3>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                The <TextLink href={FIGMA_FILE}>Figma file</TextLink> documents the iOS app in two
                parts:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-slate-600 marker:text-slate-400">
                <li>
                  <strong className="font-semibold text-slate-900">Design System:</strong> color,
                  type, spacing, radius and effect tokens, 34 icons, and components with their
                  states.
                </li>
                <li>
                  <strong className="font-semibold text-slate-900">iOS Screens:</strong> 27 frames
                  across Home, File Details, Search, Reader, Profile and Premium, including empty,
                  error and dark versions.
                </li>
              </ul>
            </motion.div>
          </div>

          <motion.figure {...reveal()} className="mt-10">
            <div className="overflow-hidden rounded-xl ring-1 ring-slate-200">
              <Image
                src={`${IMAGES}/design-system.webp`}
                width={3200}
                height={1860}
                alt="Overview of the design system: color tokens, type styles, icons, controls, list items, menu, reader panel and Premium cards"
                sizes="(min-width: 1152px) 1104px, 100vw"
                className="h-auto w-full"
              />
            </div>
            <figcaption className="mt-3 text-sm leading-relaxed text-slate-500">
              A selection of the tokens and components
            </figcaption>
          </motion.figure>
        </Section>

        <Section id="results" title="What happened next" className="bg-slate-50">
          <dl className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {results.map((result, index) => (
              <motion.div key={result.stat} {...reveal(index * 0.06)}>
                <Card className="h-full bg-white">
                  <CardContent className="flex flex-col-reverse justify-end gap-2">
                    <dt className="text-base text-slate-600">{result.label}</dt>
                    <dd className="text-5xl font-bold tracking-tight text-indigo-600 tabular-nums">
                      {result.stat}
                    </dd>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </dl>
          <Prose className="mt-8">
            <p>
              The iOS version <TextLink href={APP_STORE}>launched in January 2026</TextLink>.
            </p>
            <p>
              The feedback widened my idea of who this was for. I had designed for a cold reader in
              bed. Musicians, chefs and other multitaskers wrote in with uses I hadn’t planned for.
              Their hands were busy for different reasons, and the same interaction served them.
            </p>
          </Prose>
        </Section>

        <Section id="reflection" title="What I would change">
          <Prose>
            <p>Reviewing the shipped iOS app, four things stand out:</p>
          </Prose>
          <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1.9fr_1fr] lg:gap-16">
            <IconCards items={changes} className="md:grid-cols-2" />
            <Phone
              name="add-menu"
              alt="The add menu open on Home, with Scan Document and Open Document above a plus button"
              caption="The add menu is open, but the button still shows a plus"
            />
          </div>
          <motion.p
            {...reveal()}
            className="mt-14 max-w-3xl text-xl leading-relaxed font-medium tracking-tight text-slate-900"
          >
            The lesson I kept is about focus. A small, specific annoyance gave us a better brief than
            “make a better PDF reader” ever could, and it turned out to belong to far more people
            than me.
          </motion.p>
        </Section>
      </main>
    </MotionConfig>
  );
}

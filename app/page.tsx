import Image from "next/image";
import Link from "next/link";

import { SplitHeadline } from "@/components/split-headline";
import { SurpriseCard } from "@/components/surprise-card";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const work: {
  href: string;
  year: string;
  /** Only for pieces that aren’t case studies. */
  label?: string;
  title: string;
  intro: string;
  icon: string;
  iconTone: string;
  iconSize?: string;
  tags: string[];
}[] = [
  {
    href: "/case-studies/ai-ready-design-system",
    year: "2027",
    label: "Blog",
    title: "Designing for a user who isn’t human",
    // Max 15 words.
    intro:
      "A step-by-step playbook for a design system that AI tools can actually build with.",
    icon: "/images/ai-ready-design-system/icon.svg",
    iconTone: "bg-emerald-50 ring-emerald-200",
    tags: ["Design systems", "Storybook & MCP", "AI prototyping"],
  },
  {
    href: "/case-studies/tiger",
    year: "2026",
    title: "Giving away the best part of my job",
    // Max 15 words.
    intro:
      "Tiger MCP turns a written idea into a clickable product screen in minutes.",
    icon: "/images/tiger/tiger-icon.svg",
    iconTone: "bg-amber-50 ring-amber-200",
    tags: ["AI prototyping", "Design systems", "Workflow automation"],
  },
  {
    href: "/case-studies/kodi",
    year: "2026",
    title: "Teaching AI when not to click",
    // Max 15 words.
    intro:
      "Page-aware Kodi uses the product for you, and knows when to hand back control.",
    icon: "/images/kodi/kodi-icon.svg",
    iconTone: "bg-indigo-50 ring-indigo-200",
    tags: ["AI interaction design", "Design systems", "Behavioural research"],
  },
  {
    href: "/case-studies/pdf-reader",
    year: "2025",
    title: "Read novels without bringing out your hands from pockets",
    // Max 15 words.
    intro:
      "A PDF reader that scrolls by itself, redesigned for anyone whose hands are busy.",
    icon: "/images/pdf-reader/app-icon.png",
    // The app icon has its own background, so it fills the tile.
    iconTone: "overflow-hidden ring-slate-200",
    iconSize: "size-full",
    tags: ["Mobile app", "Interaction design", "Design systems"],
  },
  {
    href: "/case-studies/orosoft",
    year: "2024",
    title: "Designing for the day I leave",
    // Max 15 words.
    intro:
      "OroSoft’s website, rebuilt from reusable sections so engineers can make new pages themselves.",
    icon: "/images/orosoft/orosoft-icon.svg",
    iconTone: "bg-sky-50 ring-sky-200",
    tags: ["Website redesign", "Design systems", "Strapi CMS"],
  },
];

export default function Home() {
  return (
    <main className="flex-1 bg-white text-slate-900">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-to-b from-amber-50 via-white to-white"
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:py-24 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <p className="animate-in fade-in slide-in-from-bottom-4 text-lg font-medium text-amber-700 duration-700">
              Hey I am Akansha!
            </p>
            <SplitHeadline
              className="mt-4 text-4xl font-bold tracking-tight text-slate-900 md:text-6xl"
              parts={[
                { text: "Half " },
                { text: "product designer", className: "text-indigo-600" },
                { text: ". Half " },
                { text: "workflow builder", className: "text-amber-600" },
                { text: " and all about tea & cats 🐾" },
              ]}
            />
            <p className="animate-in fade-in slide-in-from-bottom-4 mt-6 max-w-xl text-lg leading-relaxed text-slate-600 duration-700">
              I craft intuitive SaaS experiences and automate the messy parts
              between design and production with a cup of tea in my hand and my
              cats on the desk.
            </p>
            <div className="animate-in fade-in slide-in-from-bottom-4 mt-8 duration-700">
              <SurpriseCard />
            </div>
          </div>

          <div className="animate-in fade-in zoom-in-95 duration-700">
            <div className="mx-auto w-full max-w-sm overflow-hidden rounded-3xl shadow-2xl shadow-amber-900/15 ring-1 ring-amber-900/10 lg:max-w-md">
              <Image
                src="/images/akansha-caricature.jpg"
                width={1200}
                height={1600}
                alt="Illustrated caricature of Akansha smiling and holding a cup of tea"
                sizes="(min-width: 1024px) 448px, 384px"
                preload
                className="h-auto w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Recent work */}
      <section
        id="work"
        aria-labelledby="work-heading"
        className="border-t border-slate-200 bg-slate-50"
      >
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <h2
            id="work-heading"
            className="text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl"
          >
            Recent Work
          </h2>

          <ul className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {work.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="group block h-full rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
                >
                  <Card className="h-full bg-white transition-all duration-200 group-hover:-translate-y-0.5 group-hover:shadow-lg group-hover:ring-indigo-200">
                    <CardContent className="flex h-full flex-col gap-5 py-2">
                      <div className="flex items-center justify-between gap-4">
                        <span
                          className={`flex size-14 items-center justify-center rounded-xl ring-1 ${item.iconTone}`}
                        >
                          <Image
                            src={item.icon}
                            width={128}
                            height={128}
                            alt=""
                            unoptimized
                            className={item.iconSize ?? "size-10"}
                          />
                        </span>
                        <p className="text-base text-slate-500">
                          {item.label ? `${item.label} · ` : null}
                          <span className="tabular-nums">{item.year}</span>
                        </p>
                      </div>

                      <div>
                        <h3 className="text-2xl font-semibold tracking-tight text-slate-900">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-base leading-relaxed text-slate-600">
                          {item.intro}
                        </p>
                      </div>

                      <ul
                        className="mt-auto flex flex-wrap gap-2"
                        aria-label="Topics"
                      >
                        {item.tags.map((tag) => (
                          <li key={tag}>
                            <Badge variant="outline" className="bg-white">
                              {tag}
                            </Badge>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}

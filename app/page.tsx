import Image from "next/image";
import Link from "next/link";

import { SplitHeadline } from "@/components/split-headline";
import { SurpriseCard } from "@/components/surprise-card";
import { Badge } from "@/components/ui/badge";
import { WorkCardVideo } from "@/components/work-card-video";

const work: {
  href: string;
  year: string;
  /** Only for pieces that aren’t case studies. */
  label?: string;
  title: string;
  intro: string;
  /** Card image. With a video, it shows until the clip starts. */
  image: string;
  /** Alt text for cards without a video. */
  imageAlt?: string;
  /** Short silent clip, looped while the card is on screen. */
  video?: string;
  /** The full video with sound, opened from the card. */
  fullVideo?: string;
  tags: string[];
}[] = [
  {
    href: "/case-studies/ai-ready-design-system",
    year: "2026",
    label: "Blog",
    title: "Designing for a user who isn’t human",
    // Max 15 words.
    intro:
      "A step-by-step playbook for a design system that AI tools can actually build with.",
    image: "/images/work/ai-ready-design-system.webp",
    imageAlt:
      "A card component with its six parts numbered, above the tools used: Figma, Storybook, MCP, Claude and Fullstory",
    tags: ["Design systems", "Storybook & MCP", "AI prototyping"],
  },
  {
    href: "/case-studies/tiger",
    year: "2026",
    title: "Giving away the best part of my job",
    // Max 15 words.
    intro:
      "Tiger MCP turns a written idea into a clickable product screen in minutes.",
    image: "/images/work/tiger.jpg",
    video: "/videos/work/tiger.mp4",
    fullVideo: "/videos/tiger-explainer.mp4",
    tags: ["AI prototyping", "Design systems", "Workflow automation"],
  },
  {
    href: "/case-studies/kodi",
    year: "2026",
    title: "Teaching AI when not to click",
    // Max 15 words.
    intro:
      "Page-aware Kodi uses the product for you, and knows when to hand back control.",
    image: "/images/work/kodi.jpg",
    video: "/videos/work/kodi.mp4",
    fullVideo: "/videos/kodi-explainer.mp4",
    tags: ["AI interaction design", "Design systems", "Behavioural research"],
  },
  {
    href: "/case-studies/pdf-reader",
    year: "2025",
    title: "Read novels without bringing out your hands from pockets",
    // Max 15 words.
    intro:
      "A PDF reader that scrolls by itself, redesigned for anyone whose hands are busy.",
    image: "/images/work/pdf-reader.jpg",
    video: "/videos/work/pdf-reader.mp4",
    fullVideo: "/videos/pdf-reader-demo.mp4",
    tags: ["Mobile app", "Interaction design", "Design systems"],
  },
  {
    href: "/case-studies/orosoft",
    year: "2024",
    title: "Designing for the day I leave",
    // Max 15 words.
    intro:
      "OroSoft’s website, rebuilt from reusable sections so engineers can make new pages themselves.",
    image: "/images/work/orosoft.webp",
    imageAlt: "The redesigned OroSoft website on desktop and phone",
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

          <ul className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
            {work.map((item) => (
              <li
                key={item.href}
                className="group relative flex flex-col rounded-2xl border border-slate-200 bg-white p-3 transition-[border-color,box-shadow] duration-200 hover:border-slate-300 hover:shadow-xl hover:shadow-slate-900/5"
              >
                <div className="relative aspect-video overflow-hidden rounded-xl bg-slate-100">
                  {item.video && item.fullVideo ? (
                    <WorkCardVideo
                      src={item.video}
                      fullSrc={item.fullVideo}
                      poster={item.image}
                      title={item.title}
                      href={item.href}
                    />
                  ) : (
                    <Image
                      src={item.image}
                      width={1600}
                      height={900}
                      alt={item.imageAlt ?? ""}
                      sizes="(min-width: 1152px) 510px, (min-width: 768px) 50vw, 100vw"
                      className="size-full object-cover"
                    />
                  )}
                </div>

                <div className="flex flex-1 flex-col px-3 pt-6 pb-3">
                  <h3 className="text-2xl font-bold tracking-tight text-balance text-slate-900 lg:text-3xl">
                    {/* The link covers the whole card. */}
                    <Link
                      href={item.href}
                      className="outline-none after:absolute after:inset-0 after:z-10 after:rounded-2xl focus-visible:after:ring-2 focus-visible:after:ring-indigo-500 focus-visible:after:ring-offset-2"
                    >
                      {item.title}
                    </Link>
                  </h3>
                  <p className="mt-3 mb-6 text-lg leading-relaxed text-slate-600">
                    {item.intro}
                  </p>

                  {/* One wrapping row, so the year always follows the last pill. */}
                  <ul
                    className="mt-auto flex flex-wrap items-center gap-2"
                    aria-label="Topics and year"
                  >
                    {item.tags.map((tag) => (
                      <li key={tag}>
                        <Badge variant="outline" className="bg-white">
                          {tag}
                        </Badge>
                      </li>
                    ))}
                    <li className="ml-1 flex items-center gap-3 text-base whitespace-nowrap text-slate-500">
                      <span aria-hidden="true" className="text-slate-300">
                        |
                      </span>
                      <span>
                        {item.label ? `${item.label} · ` : null}
                        {item.year}
                      </span>
                    </li>
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}

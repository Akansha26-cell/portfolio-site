"use client";

import * as React from "react";
import Link from "next/link";
import { Maximize2, Pause, Play, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

/**
 * Silent looping clip for a work card. It loads and plays only while it is on
 * screen, and waits for a click when the visitor prefers reduced motion.
 * “Watch with sound” opens the full video in a large player.
 */
export function WorkCardVideo({
  src,
  fullSrc,
  poster,
  title,
  href,
}: {
  src: string;
  fullSrc: string;
  poster: string;
  title: string;
  href: string;
}) {
  const video = React.useRef<HTMLVideoElement>(null);
  // The visitor’s own choice; null until they press the button.
  const choice = React.useRef<"play" | "pause" | null>(null);
  // True if the clip was running when the large player opened.
  const resume = React.useRef(false);
  const [playing, setPlaying] = React.useState(false);

  React.useEffect(() => {
    const element = video.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const allowed =
          choice.current === "play" ||
          (choice.current === null &&
            !window.matchMedia(REDUCED_MOTION).matches);
        if (entry.isIntersecting && allowed) {
          // Browsers can refuse autoplay. The poster then stays in place.
          element.play().catch(() => {});
        } else {
          element.pause();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  function toggle() {
    const element = video.current;
    if (!element) return;
    if (element.paused) {
      choice.current = "play";
      element.play().catch(() => {});
    } else {
      choice.current = "pause";
      element.pause();
    }
  }

  function handleOpenChange(open: boolean) {
    const element = video.current;
    if (!element) return;
    if (open) {
      resume.current = !element.paused;
      element.pause();
    } else if (resume.current) {
      element.play().catch(() => {});
    }
  }

  const Icon = playing ? Pause : Play;

  return (
    <>
      <video
        ref={video}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="size-full object-cover"
      />
      {/* Sits above the card link, so pressing a button doesn’t open the page.
          The ::after on each button widens its tap area to 44px. */}
      <div className="absolute top-3 right-3 z-20 flex gap-2">
        <button
          type="button"
          onClick={toggle}
          aria-label={`${playing ? "Pause" : "Play"} preview: ${title}`}
          className="relative flex size-9 cursor-pointer items-center justify-center rounded-full bg-slate-900/75 after:absolute after:-inset-1 text-white outline-none transition-[opacity,background-color] duration-200 hover:bg-slate-900 focus-visible:ring-2 focus-visible:ring-white pointer-fine:opacity-0 pointer-fine:group-hover:opacity-100 pointer-fine:focus-visible:opacity-100"
        >
          <Icon aria-hidden="true" className="size-4" />
        </button>

        <Dialog onOpenChange={handleOpenChange}>
          <DialogTrigger
            aria-label={`Watch with sound: ${title}`}
            className="relative flex h-9 cursor-pointer items-center gap-2 rounded-full bg-slate-900/75 px-3.5 after:absolute after:-inset-1 text-sm font-medium text-white outline-none transition-colors duration-200 hover:bg-slate-900 focus-visible:ring-2 focus-visible:ring-white"
          >
            <Maximize2 aria-hidden="true" className="size-4" />
            <span>
              Watch<span className="max-sm:hidden"> with sound</span>
            </span>
          </DialogTrigger>
          <DialogContent
            showCloseButton={false}
            // As large as the window allows while keeping the video 16:9.
            className="w-[min(calc(100vw-2rem),calc((100dvh-8rem)*16/9))] max-w-none grid-cols-1 gap-0 overflow-hidden bg-slate-950 p-0 text-white sm:max-w-none"
          >
            <div className="flex items-center justify-between gap-4 py-2 pr-2 pl-5">
              <DialogTitle className="truncate text-base leading-normal font-semibold">
                {title}
              </DialogTitle>
              <div className="flex shrink-0 items-center gap-1">
                <Link
                  href={href}
                  className="rounded-md px-3 py-2 text-base text-slate-300 outline-none hover:text-white focus-visible:ring-2 focus-visible:ring-white max-sm:hidden"
                >
                  Read more
                </Link>
                <DialogClose
                  aria-label="Close"
                  render={
                    <Button
                      variant="ghost"
                      className="size-11 cursor-pointer rounded-full text-slate-300 hover:bg-white/10 hover:text-white"
                    />
                  }
                >
                  <X aria-hidden="true" className="size-5" />
                </DialogClose>
              </div>
            </div>
            <video
              src={fullSrc}
              poster={poster}
              controls
              autoPlay
              playsInline
              aria-label={`${title}: full video`}
              className="aspect-video w-full bg-black"
            />
          </DialogContent>
        </Dialog>
      </div>
    </>
  );
}

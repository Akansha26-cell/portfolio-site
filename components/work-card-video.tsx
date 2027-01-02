"use client";

import * as React from "react";
import { Pause, Play } from "lucide-react";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

/**
 * Silent looping clip for a work card. It loads and plays only while it is on
 * screen, and waits for a click when the visitor prefers reduced motion.
 */
export function WorkCardVideo({
  src,
  poster,
  title,
}: {
  src: string;
  poster: string;
  title: string;
}) {
  const video = React.useRef<HTMLVideoElement>(null);
  // The visitor’s own choice; null until they press the button.
  const choice = React.useRef<"play" | "pause" | null>(null);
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
      {/* Sits above the card link, so pressing it doesn’t open the case study. */}
      <button
        type="button"
        onClick={toggle}
        aria-label={`${playing ? "Pause" : "Play"} preview: ${title}`}
        className="absolute top-3 right-3 z-20 flex size-11 cursor-pointer items-center justify-center rounded-full bg-slate-900/70 text-white outline-none transition-[opacity,background-color] duration-200 hover:bg-slate-900 focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-white pointer-fine:opacity-0 pointer-fine:group-hover:opacity-100 pointer-fine:focus-visible:opacity-100"
      >
        <Icon aria-hidden="true" className="size-4" />
      </button>
    </>
  );
}

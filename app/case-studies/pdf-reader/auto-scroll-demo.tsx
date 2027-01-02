"use client";

import * as React from "react";
import { Hand } from "lucide-react";

import { Button } from "@/components/ui/button";

// Pixels per second. Tuned for this small demo, not taken from the app.
const SPEEDS = [
  { name: "Slow", value: 10 },
  { name: "Relaxed", value: 20 },
  { name: "Steady", value: 34 },
  { name: "Fast", value: 56 },
];

const STORY = [
  "The ferry left at six, as it did every morning, whether or not anyone was waiting for it. Mara had stopped counting the passengers. She counted gulls instead, and the lamps along the sea wall, which went out one by one as the sky turned grey, then pink, then the plain white of an ordinary day.",
  "Her grandfather used to say that a harbor was only a place where the land had learned to be patient. She had written that on the inside cover of her first notebook, and had crossed it out, and had written it again.",
  "It was cold enough that the ropes had stiffened overnight. She kept her hands deep in her coat and nudged the gate open with her shoulder. Inside, the kettle was already on. Somebody had been here before her.",
  "There was a letter on the table. It had no stamp and no name, only a small drawing of a lighthouse in blue ink, a little crooked, as though it had been made on a moving boat.",
];

/** A small working version of the reader: pick a pace, hold the page to pause. */
export function AutoScrollDemo() {
  const [on, setOn] = React.useState(false);
  const [speed, setSpeed] = React.useState(1);
  const [held, setHeld] = React.useState(false);
  const page = React.useRef<HTMLDivElement>(null);
  const copy = React.useRef<HTMLDivElement>(null);
  const offset = React.useRef(0);

  const moving = on && !held;

  React.useEffect(() => {
    if (!moving) return;
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      // Cap the step so returning to a background tab doesn’t jump the page.
      const elapsed = Math.min(now - last, 100) / 1000;
      last = now;
      const loop = copy.current?.offsetHeight ?? 0;
      if (page.current && loop > 0) {
        offset.current = (offset.current + SPEEDS[speed].value * elapsed) % loop;
        page.current.style.transform = `translateY(${-offset.current}px)`;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [moving, speed]);

  const release = () => setHeld(false);

  return (
    <div className="mx-auto w-full max-w-md overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-900/10">
      <div
        onPointerDown={() => setHeld(true)}
        onPointerUp={release}
        onPointerLeave={release}
        onPointerCancel={release}
        onContextMenu={(event) => event.preventDefault()}
        className="relative h-72 cursor-pointer touch-none overflow-hidden px-6 select-none"
      >
        <div ref={page} className="will-change-transform">
          {[0, 1].map((index) => (
            <div
              key={index}
              ref={index === 0 ? copy : undefined}
              aria-hidden={index === 1}
              className="space-y-4 pt-6 pb-2 text-base leading-relaxed text-slate-800"
            >
              {STORY.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          ))}
        </div>
        {on ? (
          <p className="pointer-events-none absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-slate-900/85 px-4 py-2 text-base whitespace-nowrap text-white">
            <Hand aria-hidden="true" className="size-4" />
            {held ? "Paused. Let go to resume" : "Hold anywhere to pause"}
          </p>
        ) : null}
      </div>

      <div className="border-t border-slate-200 bg-slate-50 p-5">
        <div className="flex items-center justify-between gap-4">
          <span id="auto-scroll-label" className="text-base font-semibold text-slate-900">
            Auto Scroll
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={on}
            aria-labelledby="auto-scroll-label"
            onClick={() => setOn((value) => !value)}
            className="flex h-11 cursor-pointer items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            <span
              className={`flex h-8 w-14 items-center rounded-full p-0.5 transition-colors ${on ? "bg-indigo-600" : "bg-slate-300"}`}
            >
              <span
                className={`size-7 rounded-full bg-white shadow-sm transition-transform motion-reduce:transition-none ${on ? "translate-x-6" : ""}`}
              />
            </span>
          </button>
        </div>
        <div role="group" aria-label="Scroll speed" className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {SPEEDS.map((option, index) => (
            <Button
              key={option.name}
              variant="outline"
              aria-pressed={speed === index}
              onClick={() => {
                setSpeed(index);
                setOn(true);
              }}
              className={`h-11 cursor-pointer text-base ${speed === index ? "border-indigo-600 bg-indigo-600 text-white hover:bg-indigo-700 hover:text-white" : "bg-white text-slate-700"}`}
            >
              {option.name}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}

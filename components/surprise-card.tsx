"use client";

import * as React from "react";
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { X } from "lucide-react";

import { Button } from "@/components/ui/button";

const QUOTES = [
  "You don’t have to have it all figured out to be doing wonderfully.",
  "Something good is quietly on its way to you. Just stay open to it.",
  "You’ve made it through every hard day you thought you wouldn’t. You’re stronger and kinder than you give yourself credit for.",
  "There are still people you haven’t met yet who are going to be so glad you exist.",
  "Pause for a second. You’re doing better than you think.",
  "Not everything heavy is yours to carry today. Set it down for a minute.",
  "You are quietly becoming someone you would feel really safe around.",
  "Even on your slowest days, you still bring warmth into the room.",
  "A year from now, you’ll be proud you didn’t rush this chapter.",
  "It’s okay to just exist and enjoy the quiet today.",
];

const STORAGE_KEY = "surprise-card-quote";

function readSavedIndex(): number | null {
  try {
    const saved = window.sessionStorage.getItem(STORAGE_KEY);
    if (saved === null || !/^\d+$/.test(saved)) return null;
    const index = Number(saved);
    return index < QUOTES.length ? index : null;
  } catch {
    return null;
  }
}

function saveIndex(index: number) {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, String(index));
  } catch {
    // Storage can be blocked. The quote then stays the same until a reload.
  }
}

/** A note for visitors: one random quote, kept for the whole browser session. */
export function SurpriseCard() {
  const [open, setOpen] = React.useState(false);
  const [quoteIndex, setQuoteIndex] = React.useState<number | null>(null);

  function handleOpenChange(nextOpen: boolean) {
    if (nextOpen && quoteIndex === null) {
      const index =
        readSavedIndex() ?? Math.floor(Math.random() * QUOTES.length);
      saveIndex(index);
      setQuoteIndex(index);
    }
    setOpen(nextOpen);
  }

  return (
    <DialogPrimitive.Root open={open} onOpenChange={handleOpenChange}>
      <DialogPrimitive.Trigger
        render={
          <Button
            // Same yellow as the background of the hero caricature.
            className="h-11 cursor-pointer gap-2 bg-[#e9a222] px-4 text-base font-semibold text-black hover:bg-[#dc9514] active:scale-[0.97] motion-reduce:active:scale-100"
          />
        }
      >
        <span aria-hidden="true" className="text-lg leading-none">
          💝
        </span>
        A Surprise For You
      </DialogPrimitive.Trigger>

      <DialogPrimitive.Portal>
        <DialogPrimitive.Backdrop className="fixed inset-0 z-50 bg-amber-950/35 backdrop-blur-[8px] transition-opacity duration-300 ease-out data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none" />
        <DialogPrimitive.Popup className="fixed top-1/2 left-1/2 z-50 max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-xl bg-amber-50 p-3 text-stone-900 shadow-lg shadow-amber-950/10 outline-none transition-[opacity,scale] duration-300 ease-[cubic-bezier(0.22,1.2,0.36,1)] data-ending-style:scale-95 data-ending-style:opacity-0 data-ending-style:ease-out data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:transition-none">
          {/* Inset rule, like the pressed edge of a printed card */}
          <div className="flex min-h-96 flex-col items-center justify-between gap-10 rounded-lg border border-amber-900/15 px-6 pt-14 pb-8 text-center sm:min-h-[26rem] sm:px-12">
            <DialogPrimitive.Title className="text-xs font-medium tracking-[0.2em] text-stone-900/65 uppercase">
              A small reminder for you
            </DialogPrimitive.Title>
            <DialogPrimitive.Description className="text-[1.75rem] leading-[1.15] font-bold tracking-tight italic text-balance text-amber-950 sm:text-[2.5rem]">
              {quoteIndex === null ? null : QUOTES[quoteIndex]}
            </DialogPrimitive.Description>
            <p className="text-sm text-balance text-stone-900/65">
              Take a breath, then close this whenever you’re ready.
            </p>
          </div>
          <DialogPrimitive.Close
            aria-label="Close"
            render={
              <Button
                variant="ghost"
                className="absolute top-4 right-4 size-11 cursor-pointer rounded-full text-stone-600 hover:bg-amber-100 hover:text-stone-900"
              />
            }
          >
            <X aria-hidden="true" className="size-5" />
          </DialogPrimitive.Close>
        </DialogPrimitive.Popup>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

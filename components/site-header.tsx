import Link from "next/link";
import { cn } from "cn";
import { ArrowUpRight } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";

export const RESUME_URL =
  "https://docs.google.com/document/d/1u9HZuG6o_mMd6Zp1mIP3CsVrWjzcdq1MLjI_By5QAW8/edit?usp=sharing";
export const LINKEDIN_URL =
  "https://www.linkedin.com/in/akansha-dubey-423a92171/";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/70">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 rounded-md text-base font-semibold whitespace-nowrap tracking-tight text-slate-900 outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          <span
            aria-hidden="true"
            className="size-2.5 rounded-full bg-amber-500"
          />
          Akansha Dubey
        </Link>

        <nav
          aria-label="Profile links"
          className="flex items-center gap-1 sm:gap-2"
        >
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ variant: "link" }),
              "h-9 px-2 text-slate-700 hover:text-indigo-600",
            )}
          >
            Open Resume
            <ArrowUpRight aria-hidden="true" className="max-[389px]:hidden" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ variant: "link" }),
              "h-9 px-2 text-slate-700 hover:text-indigo-600",
            )}
          >
            LinkedIn
            <ArrowUpRight aria-hidden="true" className="max-[389px]:hidden" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </nav>
      </div>
    </header>
  );
}

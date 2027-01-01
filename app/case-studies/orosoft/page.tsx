import type { Metadata } from "next";
import { DM_Sans, Montserrat } from "next/font/google";

import { OrosoftCaseStudy } from "./orosoft-case-study";

// Only used to show OroSoft’s own type scale; the page itself stays in Roboto.
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});
const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Designing for the day I leave: OroSoft website redesign",
  description:
    "How I redesigned OroSoft’s website as reusable sections, so its in-house engineers could build new pages without a designer.",
};

export default function OrosoftCaseStudyPage() {
  return (
    <div
      className={`${montserrat.variable} ${dmSans.variable} flex flex-1 flex-col`}
    >
      <OrosoftCaseStudy />
    </div>
  );
}

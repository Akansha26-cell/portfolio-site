import type { Metadata } from "next";

import { KodiCaseStudy } from "./kodi-case-study";

export const metadata: Metadata = {
  title: "Page-aware Kodi: teaching an AI assistant to use the product like a person",
  description:
    "Six reusable interaction patterns and one autonomy rule that let Balto’s AI assistant operate any product page like a person.",
};

// Explainer video and poster live in /public/videos.
const VIDEO_SRC = "/videos/kodi-explainer.mp4";
const VIDEO_POSTER = "/videos/kodi-explainer-poster.jpg";

export default function KodiCaseStudyPage() {
  return <KodiCaseStudy videoSrc={VIDEO_SRC} videoPoster={VIDEO_POSTER} />;
}

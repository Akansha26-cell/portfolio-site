import type { Metadata } from "next";

import { TigerCaseStudy } from "./tiger-case-study";

export const metadata: Metadata = {
  title: "Tiger — Case Study",
  description:
    "From natural language prompt to live Netlify Deploy Preview via a custom MCP server.",
};

// Explainer video and poster live in /public/videos.
const VIDEO_SRC = "/videos/tiger-explainer.mp4";
const VIDEO_POSTER = "/videos/tiger-explainer-poster.jpg";

export default function TigerCaseStudyPage() {
  return <TigerCaseStudy videoSrc={VIDEO_SRC} videoPoster={VIDEO_POSTER} />;
}

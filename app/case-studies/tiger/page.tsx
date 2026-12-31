import type { Metadata } from "next";

import { TigerCaseStudy } from "./tiger-case-study";

export const metadata: Metadata = {
  title: "Tiger MCP: from a sentence to a clickable product screen",
  description:
    "Tiger MCP is Balto’s AI prototyping tool. It turns a written idea into a clickable screen inside a copy of our real product, in minutes.",
};

// Explainer video and poster live in /public/videos.
const VIDEO_SRC = "/videos/tiger-explainer.mp4";
const VIDEO_POSTER = "/videos/tiger-explainer-poster.jpg";

export default function TigerCaseStudyPage() {
  return <TigerCaseStudy videoSrc={VIDEO_SRC} videoPoster={VIDEO_POSTER} />;
}

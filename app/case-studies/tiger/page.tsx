import type { Metadata } from "next";

import { TigerCaseStudy } from "./tiger-case-study";

export const metadata: Metadata = {
  title: "Tiger — Case Study",
  description:
    "From natural language prompt to live Netlify Deploy Preview via a custom MCP server.",
};

// Put your explainer video in /public (e.g. /public/videos/tiger-explainer.mp4)
// and set the path here, e.g. "/videos/tiger-explainer.mp4".
const VIDEO_SRC: string | undefined = undefined;

export default function TigerCaseStudyPage() {
  return <TigerCaseStudy videoSrc={VIDEO_SRC} />;
}

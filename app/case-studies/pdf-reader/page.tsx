import type { Metadata } from "next";

import { PdfReaderCaseStudy } from "./pdf-reader-case-study";

export const metadata: Metadata = {
  title: "PDF Reader Auto Scroll: reading without hands",
  description:
    "How I redesigned a PDF reader around one moment: wanting to keep reading when your hands are busy.",
};

export default function PdfReaderCaseStudyPage() {
  return <PdfReaderCaseStudy />;
}

import type { Metadata } from "next";
import InfoPage from "@/components/InfoPage";
import { getInfoPageContent } from "@/lib/infoPages";
import { infoPageMetadata } from "@/lib/seo";

const content = getInfoPageContent("terms", "en");

export const metadata: Metadata = infoPageMetadata("terms", "en");

export default function EnglishTermsPage() {
  return (
    <InfoPage
      locale="en"
      eyebrow={content.eyebrow}
      title={content.title}
      intro={content.intro}
      sections={content.sections}
    />
  );
}

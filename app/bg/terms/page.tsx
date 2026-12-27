import type { Metadata } from "next";
import InfoPage from "@/components/InfoPage";
import { getInfoPageContent } from "@/lib/infoPages";
import { infoPageMetadata } from "@/lib/seo";

const content = getInfoPageContent("terms", "bg");

export const metadata: Metadata = infoPageMetadata("terms", "bg");

export default function BulgarianTermsPage() {
  return (
    <InfoPage
      locale="bg"
      eyebrow={content.eyebrow}
      title={content.title}
      intro={content.intro}
      sections={content.sections}
    />
  );
}

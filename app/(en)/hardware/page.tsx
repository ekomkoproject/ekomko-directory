import type { Metadata } from "next";
import HardwarePage from "@/components/HardwarePage";
import { hardwareMetadata } from "@/lib/seo";

export const metadata: Metadata = hardwareMetadata("en");

export default function EnglishHardwarePage() {
  return <HardwarePage locale="en" />;
}

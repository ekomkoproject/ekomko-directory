import type { Metadata } from "next";
import HardwarePage from "@/components/HardwarePage";
import { hardwareMetadata } from "@/lib/seo";

export const metadata: Metadata = hardwareMetadata("bg");

export default function BulgarianHardwarePage() {
  return <HardwarePage locale="bg" />;
}

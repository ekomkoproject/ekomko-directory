import type { Metadata } from "next";
import TravelPage from "@/components/TravelPage";
import { travelMetadata } from "@/lib/seo";

export const metadata: Metadata = travelMetadata("en");

export default function EnglishTravelPage() {
  return <TravelPage locale="en" />;
}

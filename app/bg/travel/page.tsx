import type { Metadata } from "next";
import TravelPage from "@/components/TravelPage";
import { travelMetadata } from "@/lib/seo";

export const metadata: Metadata = travelMetadata("bg");

export default function BulgarianTravelPage() {
  return <TravelPage locale="bg" />;
}

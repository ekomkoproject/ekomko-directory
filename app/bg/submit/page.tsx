import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import SubmitForm from "@/components/SubmitForm";
import { submitMetadata } from "@/lib/seo";
import { getCategories } from "@/lib/tools";

export const metadata: Metadata = submitMetadata("bg");

export default function BulgarianSubmitPage() {
  return (
    <>
      <Header locale="bg" />
      <main>
        <SubmitForm locale="bg" categories={getCategories()} />
      </main>
      <Footer locale="bg" />
    </>
  );
}

import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import SubmitForm from "@/components/SubmitForm";
import { submitMetadata } from "@/lib/seo";
import { getCategories } from "@/lib/tools";

export const metadata: Metadata = submitMetadata("en");

export default function EnglishSubmitPage() {
  return (
    <>
      <Header locale="en" />
      <main>
        <SubmitForm locale="en" categories={getCategories()} />
      </main>
      <Footer locale="en" />
    </>
  );
}

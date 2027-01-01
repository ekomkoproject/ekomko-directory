import type { Metadata } from "next";
import BlogIndex from "@/components/blog/BlogIndex";
import { blogIndexMetadata } from "@/lib/blog-seo";

export const metadata: Metadata = blogIndexMetadata("en");

export default function EnglishBlogPage() {
  return <BlogIndex locale="en" />;
}

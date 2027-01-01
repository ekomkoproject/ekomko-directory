import type { Metadata } from "next";
import BlogIndex from "@/components/blog/BlogIndex";
import { blogIndexMetadata } from "@/lib/blog-seo";

export const metadata: Metadata = blogIndexMetadata("bg");

export default function BulgarianBlogPage() {
  return <BlogIndex locale="bg" />;
}

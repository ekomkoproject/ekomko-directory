import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogPost from "@/components/blog/BlogPost";
import { getBlogPost, getBlogPosts } from "@/lib/blog";
import { blogPostMetadata } from "@/lib/blog-seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getBlogPosts("bg").map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return blogPostMetadata("bg", slug);
}

export default async function BulgarianBlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost("bg", slug);
  if (!post) notFound();
  return <BlogPost post={post} locale="bg" />;
}

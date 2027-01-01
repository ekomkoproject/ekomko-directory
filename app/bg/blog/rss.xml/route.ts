import { buildBlogRss } from "@/lib/blog-seo";

export const dynamic = "force-static";

export function GET() {
  return new Response(buildBlogRss("bg"), {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}

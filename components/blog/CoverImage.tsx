import type { BlogPostMeta } from "@/lib/blog";

/** Article cover: WebP when available, with a JPG fallback. */
export default function CoverImage({ post, priority = false }: { post: BlogPostMeta; priority?: boolean }) {
  if (!post.coverImage) return null;
  const img = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={post.coverImageFallback ?? post.coverImage}
      alt={post.coverImageAlt ?? post.title}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={
        priority
          ? "h-auto w-full rounded-2xl border border-line"
          : "aspect-[16/9] w-full object-cover"
      }
    />
  );
  return (
    <picture className={priority ? "mt-8 block max-w-4xl" : "block"}>
      {post.coverImageWebp && <source srcSet={post.coverImageWebp} type="image/webp" />}
      {img}
    </picture>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ToolDetail from "@/components/ToolDetail";
import { toolMetadata } from "@/lib/seo";
import { getBgShopUrl, getToolBySlug, getTools } from "@/lib/tools";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getTools().map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) return { title: "Инструментът не е намерен | Ekomko" };
  return toolMetadata("bg", slug);
}

export default async function BulgarianToolPage({ params }: Props) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) notFound();
  return <ToolDetail tool={tool} locale="bg" bgShopUrl={getBgShopUrl(slug)} />;
}

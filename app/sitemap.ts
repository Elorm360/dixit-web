import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { collectionCategories, collectionGroups } from "@/data/collections";
import { getJournalPosts } from "@/lib/content";
import { getAllPieces } from "@/lib/pieces";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL || siteConfig.url;
  const posts = await getJournalPosts();
  const paths = [
    "",
    "/explore",
    "/bespoke",
    "/measurements",
    "/our-story",
    "/contact",
    "/consultation",
    "/privacy",
    ...(posts.length ? ["/journal"] : []),
    ...[...new Set([...collectionGroups.map((g) => g.slug), ...collectionCategories.map((c) => c.slug)])].map((s) => `/explore/${s}`),
    ...(await getAllPieces()).map((p) => `/explore/${p.collection}/${p.slug}`),
    ...posts.map((p) => `/journal/${p.slug}`),
  ];
  return paths.map((p) => ({ url: `${base}${p}` }));
}

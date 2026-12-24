import type { MetadataRoute } from "next";
import { getBlogIndexData } from "@/lib/content";

const BASE_URL = "https://sauravkhare.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { posts } = await getBlogIndexData();

  const postEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: post.updatedAt ? new Date(post.updatedAt) : undefined,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [
    {
      url: BASE_URL,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/blog`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/resume`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    ...postEntries,
  ];
}

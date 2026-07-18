import type { MetadataRoute } from "next";
import { getAllPracticeAreas, getAllBlogPosts } from "@/lib/mdx";
import { attorneys } from "@/lib/data/attorneys";
import { SITE_URL } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/practice-areas",
    "/attorneys",
    "/case-results",
    "/blog",
    "/contact",
  ].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));

  const practiceAreaRoutes: MetadataRoute.Sitemap = getAllPracticeAreas().map(
    (area) => ({
      url: `${SITE_URL}/practice-areas/${area.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    })
  );

  const attorneyRoutes: MetadataRoute.Sitemap = attorneys.map((attorney) => ({
    url: `${SITE_URL}/attorneys/${attorney.slug}`,
    lastModified: new Date(),
    changeFrequency: "yearly",
    priority: 0.5,
  }));

  const blogRoutes: MetadataRoute.Sitemap = getAllBlogPosts().map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: post.publishedAt ? new Date(post.publishedAt) : new Date(),
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...practiceAreaRoutes, ...attorneyRoutes, ...blogRoutes];
}

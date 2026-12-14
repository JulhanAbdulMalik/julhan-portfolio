import { MetadataRoute } from "next";
import { blogPosts } from "@/data/blogData";
import { nicheServicesData } from "@/data/nicheServicesData";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://julhan.my.id";

  // Static core routes
  const staticRoutes = [
    "",
    "/services",
    "/artikel",
    "/privacy",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: (route === "" ? "daily" : "weekly") as "daily" | "weekly",
    priority: route === "" ? 1.0 : 0.8,
  }));

  // Dedicated niche service SEO landing pages
  const nicheServiceRoutes = nicheServicesData.map((niche) => ({
    url: `${baseUrl}/services/${niche.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  // Dynamic article routes
  const blogRoutes = blogPosts.map((post) => ({
    url: `${baseUrl}/artikel/${post.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...nicheServiceRoutes, ...blogRoutes];
}


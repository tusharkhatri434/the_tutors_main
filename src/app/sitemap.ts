import { MetadataRoute } from "next";
import { blogService } from "@/lib/blogService";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const blogs = await blogService.getAllBlogs();
  
  const staticPaths = [
    "",
    "/about",
    "/courses",
    "/contact",
    "/blog"
  ];
  
  const staticSitemap = staticPaths.map((p) => ({
    url: `https://theoriginaltutors.com${p}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: p === "" ? 1.0 : 0.8,
  }));
  
  const blogSitemap = blogs.map((post) => ({
    url: `https://theoriginaltutors.com/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));
  
  return [...staticSitemap, ...blogSitemap];
}

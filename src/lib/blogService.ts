import blogsData from "@/data/blogs.json";

export interface BlogPost {
  id: any;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  category: string;
  readTime: string;
  imageKey: string;
}

const getApiUrl = () => {
  const url = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api";
  return url.endsWith("/") ? url.slice(0, -1) : url;
};

/**
 * Helper to replace all HTML &nbsp; and Unicode non-breaking spaces with standard breaking spaces.
 */
const cleanSpaces = (text: string): string => {
  if (!text) return "";
  return text.replace(/&nbsp;/g, " ").replace(/\u00A0/g, " ");
};

/**
 * Maps the raw MongoDB object model returned from tutors-backend to our layout BlogPost structure.
 */
function mapApiBlogToBlogPost(apiBlog: any): BlogPost {
  const cleanedContent = cleanSpaces(apiBlog.content || "");
  const wordCount = cleanedContent.trim().split(/\s+/).length;
  const computedReadTime = `${Math.max(1, Math.ceil(wordCount / 200))} min read`;

  return {
    id: apiBlog._id || apiBlog.id || Math.random().toString(),
    slug: apiBlog.slug,
    title: cleanSpaces(apiBlog.title || ""),
    excerpt: cleanSpaces(apiBlog.excerpt || ""),
    content: cleanedContent,
    date: apiBlog.publishedAt || apiBlog.createdAt || apiBlog.updatedAt || new Date().toISOString(),
    category: cleanSpaces(apiBlog.category || "Updates").trim().toUpperCase(),
    readTime: apiBlog.readTime || computedReadTime,
    // If the backend returns an absolute image URL or local upload path, we use it directly.
    // Standard static image key maps to local pre-rendered image asset fallback list.
    imageKey: apiBlog.thumbnail || apiBlog.imageKey || "default-blog",
  };
}

/**
 * Service layer abstraction for blog operations.
 * Fetches data from tutors-backend API, falling back to local JSON dynamically on network fail or offlines.
 */
export const blogService = {
  /**
   * Fetches all blog posts from standard backend routes.
   */
  async getAllBlogs(): Promise<BlogPost[]> {
    try {
      const res = await fetch(`${getApiUrl()}/blogs`, {
        next: { revalidate: 60 } // Cache-friendly SSG optimization
      });
      if (!res.ok) {
        throw new Error(`Failed to fetch blogs from API. Status: ${res.status}`);
      }
      const data = await res.json();
      
      // Determine if data is raw array or wrapped in pagination payload { blogs, page, total }
      const rawBlogs = Array.isArray(data) ? data : (data.blogs || []);
      return rawBlogs.map(mapApiBlogToBlogPost);
    } catch (error) {
      console.warn("blogService.getAllBlogs: Fetch failed. Returning static fallback mock blogs. Error:", error);
      return blogsData as BlogPost[];
    }
  },

  /**
   * Fetches a single blog post by its SEO slug.
   */
  async getBlogBySlug(slug: string): Promise<BlogPost | null> {
    try {
      const res = await fetch(`${getApiUrl()}/blogs/slug/${slug}`, {
        next: { revalidate: 60 }
      });
      
      if (!res.ok) {
        throw new Error(`Failed to fetch blog by slug ${slug}. Status: ${res.status}`);
      }
      
      const data = await res.json();
      if (!data) return null;
      return mapApiBlogToBlogPost(data);
    } catch (error) {
      console.warn(`blogService.getBlogBySlug: Fetch failed for slug "${slug}". Searching in static fallback backup.`, error);
      const post = (blogsData as BlogPost[]).find((b) => b.slug === slug);
      return post || null;
    }
  },

  /**
   * Fetches all unique categories from blog posts.
   */
  async getCategories(): Promise<string[]> {
    const posts = await this.getAllBlogs();
    const categories = new Set<string>(posts.map((p) => p.category));
    return ["All", ...Array.from(categories)];
  },
};

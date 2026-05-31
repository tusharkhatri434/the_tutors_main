import blogsData from "@/data/blogs.json";

export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  category: string;
  readTime: string;
  imageKey: string;
}

/**
 * Service layer abstraction for blog operations.
 * Swapping from JSON file to REST API in the future only requires modifying this service file.
 */
export const blogService = {
  /**
   * Fetches all blog posts.
   */
  async getAllBlogs(): Promise<BlogPost[]> {
    // In future, swap with:
    // const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/blogs`);
    // return res.json();
    return Promise.resolve(blogsData as BlogPost[]);
  },

  /**
   * Fetches a single blog post by its SEO slug.
   */
  async getBlogBySlug(slug: string): Promise<BlogPost | null> {
    // In future, swap with:
    // const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/blogs/${slug}`);
    // return res.ok ? res.json() : null;
    const post = (blogsData as BlogPost[]).find((b) => b.slug === slug);
    return Promise.resolve(post || null);
  },

  /**
   * Fetches all unique categories from blog posts.
   */
  async getCategories(): Promise<string[]> {
    const posts = await this.getAllBlogs();
    const categories = new Set<string>(posts.map((p) => p.category));
    return Promise.resolve(["All", ...Array.from(categories)]);
  },
};

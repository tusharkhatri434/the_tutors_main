import type { Metadata } from "next";
import { blogService } from "@/lib/blogService";
import BlogListingClient from "./BlogListingClient";

export const metadata: Metadata = {
  title: "Daily Updates & Defence Exam Tips | The Original TUTORS Blog",
  description: "NDA, CDS & AFCAT exam updates, prep strategies, current affairs and motivation for defence aspirants from The Original TUTORS, Meerut.",
  alternates: {
    canonical: "/blog",
  },
};

export default async function BlogPage() {
  const blogs = await blogService.getAllBlogs();
  return <BlogListingClient blogs={blogs} />;
}

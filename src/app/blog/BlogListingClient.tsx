"use client";

import { useState } from "react";
import Link from "next/link";
import { Calendar, ArrowRight, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import useScrollAnimation from "@/hooks/useScrollAnimation";
import heroBanner from "@/assets/blog-hero.jpg";
import type { BlogPost } from "@/lib/blogService";
import { blogImagesMap } from "@/lib/blogImages";
import { getImageSrc } from "@/lib/utils";

// Categories are now computed dynamically from the blogs list (up to a maximum of 7 categories total).

interface BlogListingClientProps {
  blogs: BlogPost[];
}

export default function BlogListingClient({ blogs }: BlogListingClientProps) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  useScrollAnimation([selectedCategory, searchQuery]);

  // Dynamically extract categories from the blogs list, capitalize, and take up to 6 unique categories (max 7 including "All")
  const dynamicCategories = Array.from(
    new Set(
      blogs
        .map((post) => (post.category || "").trim().toUpperCase())
        .filter(Boolean)
    )
  ).slice(0, 6);
  const categoriesList = ["All", ...dynamicCategories];

  const filteredPosts = blogs.filter((post) => {
    const matchesCategory =
      selectedCategory.toLowerCase() === "all" ||
      (post.category || "").trim().toLowerCase() === selectedCategory.toLowerCase();
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <>
      {/* Hero */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={getImageSrc(heroBanner)}
            alt="Defence academy daily updates"
            className="w-full h-full object-cover"
            width={1920}
            height={1080}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/95 via-secondary/85 to-secondary/60" />
        </div>
        <div className="container mx-auto container-padding relative z-10">
          <div className="max-w-3xl">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
              Daily Updates
            </h1>
            <div className="w-20 h-1 bg-brand-yellow mb-6" />
            <p className="text-xl text-primary-foreground/80 leading-relaxed font-sans">
              Stay informed. Stay ahead. Defence exam tips & notifications.
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary via-brand-yellow to-brand-orange" />
      </section>

      {/* Blog Content */}
      <section className="section-padding">
        <div className="container mx-auto container-padding">
          <div className="flex flex-col md:flex-row gap-4 mb-10 justify-between items-start md:items-center">
            <div className="flex flex-wrap gap-2">
              {categoriesList.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 font-sans ${
                    selectedCategory === category
                      ? "bg-primary text-primary-foreground shadow-lg"
                      : "bg-muted text-muted-foreground hover:bg-accent"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
            <div className="relative w-full md:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post, idx) => (
              <article
                key={post.id}
                className="group relative bg-background rounded-xl overflow-hidden border border-border/70 shadow-sm hover:shadow-xl hover:border-primary/50 hover:-translate-y-1 transition-all duration-500 animate-on-scroll"
                style={{ transitionDelay: `${(idx % 3) * 0.07}s` }}
              >
                {/* Left accent bar */}
                <div className="absolute top-0 bottom-0 left-0 w-1 z-10 bg-gradient-to-b from-primary to-military-green-dark opacity-60 group-hover:opacity-100 transition-opacity" />

                <div className="relative h-44 overflow-hidden">
                  <img
                    src={getImageSrc(blogImagesMap[post.imageKey]) || post.imageKey}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    width={640}
                    height={360}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary/70 via-secondary/10 to-transparent" />
                  <span className="absolute top-3 left-3 px-3 py-1 bg-primary text-primary-foreground text-xs font-bold rounded-full font-sans shadow-md">
                    {post.category}
                  </span>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-3 mb-2 text-xs text-muted-foreground font-sans">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {formatDate(post.date)}
                    </span>
                    <span className="w-1 h-1 rounded-full bg-muted-foreground/40" />
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="font-display text-base md:text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-3 font-sans">
                    {post.excerpt}
                  </p>
                  <Button
                    asChild
                    variant="ghost"
                    size="sm"
                    className="group/btn font-sans text-primary hover:text-primary hover:bg-primary/10 p-0 h-auto py-1 px-2"
                  >
                    <Link href={`/blog/${post.slug}`}>
                      Read More
                      <ArrowRight className="ml-1 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </div>
              </article>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="text-center py-16">
              <p className="text-muted-foreground font-sans">No articles found matching your criteria.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-secondary">
        <div className="container mx-auto container-padding text-center animate-on-scroll">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-secondary-foreground mb-4">
            Never Miss an Update
          </h2>
          <p className="text-secondary-foreground/70 mb-8 max-w-2xl mx-auto font-sans">
            Stay connected with the latest defence exam notifications and preparation tips.
          </p>
          <Button
            asChild
            size="lg"
            className="btn-shine btn-glow bg-brand-yellow hover:bg-brand-yellow-light text-secondary font-bold"
          >
            <Link href="/contact">
              Subscribe to Updates
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}

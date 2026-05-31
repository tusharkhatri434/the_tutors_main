import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Calendar, ArrowLeft, Clock } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { blogService } from "@/lib/blogService";
import { blogImagesMap } from "@/lib/blogImages";
import { getImageSrc } from "@/lib/utils";

interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

/**
 * Pre-generate all static paths for blogs at build time for optimal static hosting performance.
 */
export async function generateStaticParams() {
  const blogs = await blogService.getAllBlogs();
  return blogs.map((post) => ({
    slug: post.slug,
  }));
}

/**
 * Generate dynamic SEO metadata matching this specific blog post details.
 */
export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const post = await blogService.getBlogBySlug(params.slug);
  if (!post) return {};

  const fullTitle = `${post.title} | The Original TUTORS`;
  return {
    title: fullTitle,
    description: post.excerpt,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      type: "article",
      title: fullTitle,
      description: post.excerpt,
      url: `https://theoriginaltutors.com/blog/${post.slug}`,
      publishedTime: post.date,
      authors: ["The Original TUTORS"],
      images: [
        {
          url: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/2cddcf61-690a-4bbe-9ada-8bb383ab517f/id-preview-860b226a--509521eb-cc9e-45c4-a271-828a030763f3.lovable.app-1775393652501.png",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: post.excerpt,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const post = await blogService.getBlogBySlug(params.slug);

  if (!post) {
    notFound();
  }

  const allBlogs = await blogService.getAllBlogs();
  let similarBlogs = allBlogs.filter((b) => b.category === post.category && b.slug !== post.slug);
  if (similarBlogs.length === 0) {
    similarBlogs = allBlogs.filter((b) => b.slug !== post.slug);
  }
  similarBlogs = similarBlogs.slice(0, 3);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const imageAsset = blogImagesMap[post.imageKey];

  return (
    <article className="min-h-screen bg-background">
      {/* Blog Hero */}
      <section className="relative py-20 md:py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={imageAsset?.src || post.imageKey}
            alt={post.title}
            className="w-full h-full object-cover scale-[1.05] blur-[2px] opacity-40"
            width={1920}
            height={1080}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-secondary/85 via-secondary/70 to-secondary/95" />
        </div>
        <div className="container mx-auto container-padding relative z-10">
          <div className="max-w-4xl">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground transition-colors mb-6 text-sm font-sans"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Daily Updates
            </Link>
            <div className="flex flex-wrap items-center gap-3 text-xs text-brand-yellow font-sans mb-4 uppercase tracking-wider font-semibold">
              <span>{post.category}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-brand-yellow/50" />
              <span className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {formatDate(post.date)}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-brand-yellow/50" />
              <span className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {post.readTime}
              </span>
            </div>
            <h1 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground leading-tight mb-4">
              {post.title}
            </h1>
            <div className="w-24 h-1 bg-brand-yellow" />
          </div>
        </div>
      </section>

      {/* Main content body */}
      <section className="section-padding py-12 md:py-16 bg-background">
        <div className="container mx-auto container-padding">
          <div className="grid lg:grid-cols-12 gap-10 md:gap-12 max-w-6xl mx-auto">
            {/* Left Column (Article Body) */}
            <div className="lg:col-span-8">
              {/* Featured Image - Medium style */}
              <div className="mb-8 overflow-hidden rounded-2xl border border-border/50 shadow-sm aspect-video max-h-[420px] bg-secondary/10">
                <img
                  src={imageAsset?.src || post.imageKey}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.01]"
                  loading="eager"
                />
              </div>

              {/* Blog body HTML rendering with standard premium typography */}
              <div
                className="prose max-w-none prose-stone dark:prose-invert font-sans text-foreground/90 leading-relaxed space-y-6 break-words
                  prose-headings:font-display prose-headings:text-foreground prose-headings:font-bold prose-headings:uppercase prose-headings:tracking-wide prose-headings:mt-8 prose-headings:mb-4
                  prose-h3:text-xl prose-h3:text-primary
                  prose-p:text-base prose-p:md:text-lg prose-p:my-5 prose-p:text-foreground/90 prose-p:leading-relaxed
                  prose-ul:list-disc prose-ul:pl-6 prose-ul:my-5 prose-ul:space-y-3 prose-ul:text-base prose-ul:md:text-lg
                  prose-ol:list-decimal prose-ol:pl-6 prose-ol:my-5 prose-ol:space-y-3 prose-ol:text-base prose-ol:md:text-lg
                  prose-blockquote:border-l-4 prose-blockquote:border-brand-yellow prose-blockquote:pl-6 prose-blockquote:italic prose-blockquote:bg-accent/30 prose-blockquote:py-3 prose-blockquote:rounded-r-lg prose-blockquote:my-8 prose-blockquote:text-lg prose-blockquote:text-foreground/80
                "
                dangerouslySetInnerHTML={{ __html: post.content }}
              />
              
              <div className="border-t border-border/80 mt-12 pt-8 flex items-center justify-between">
                <Link 
                  href="/blog" 
                  className={buttonVariants({ variant: "outline", className: "border-border text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 font-sans" })}
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  All Updates
                </Link>
                
                <span className="text-xs text-muted-foreground font-sans">
                  The Original TUTORS — Meerut
                </span>
              </div>
            </div>

            {/* Right Column / Mobile Bottom (Related Blogs) */}
            <div className="lg:col-span-4 lg:border-l lg:border-border/60 lg:pl-8 space-y-6 mt-12 lg:mt-0">
              <div className="sticky top-24 space-y-6">
                <h3 className="font-display text-lg font-bold text-foreground border-b border-border pb-3 uppercase tracking-wide">
                  Related Updates
                </h3>
                {similarBlogs.length > 0 ? (
                  <div className="space-y-4">
                    {similarBlogs.map((simBlog) => {
                      const simImage = blogImagesMap[simBlog.imageKey];
                      return (
                        <Link
                          key={simBlog.id}
                          href={`/blog/${simBlog.slug}`}
                          className="group flex gap-4 items-center p-3 rounded-xl border border-border/40 hover:border-primary/50 hover:bg-accent/10 transition-all duration-300"
                        >
                          <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0 border border-border/50 bg-secondary/10">
                            <img
                              src={getImageSrc(simImage) || simBlog.imageKey}
                              alt={simBlog.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          </div>
                          <div className="space-y-1 overflow-hidden">
                            <span className="text-[10px] text-brand-yellow font-sans font-semibold uppercase tracking-wider">
                              {simBlog.category}
                            </span>
                            <h4 className="font-display text-xs md:text-sm font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                              {simBlog.title}
                            </h4>
                            <span className="text-[10px] text-muted-foreground font-sans block">
                              {new Date(simBlog.date).toLocaleDateString("en-IN", {
                                day: "numeric",
                                month: "short",
                              })}
                            </span>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground font-sans">No related articles found.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}

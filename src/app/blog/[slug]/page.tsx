import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Calendar, ArrowLeft, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { blogService } from "@/lib/blogService";
import { blogImagesMap } from "@/lib/blogImages";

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
            className="w-full h-full object-cover"
            width={1920}
            height={1080}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/95 via-secondary/85 to-secondary/60" />
        </div>
        <div className="container mx-auto container-padding relative z-10">
          <div className="max-w-4xl">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-primary-foreground/70 hover:text-primary-foreground transition-colors mb-6 text-sm font-sans"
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
      <section className="section-padding py-16">
        <div className="container mx-auto container-padding">
          <div className="grid lg:grid-cols-12 gap-12">
            {/* Rich text post */}
            <div className="lg:col-span-8 bg-background border border-border/60 rounded-2xl p-6 md:p-10 shadow-sm relative">
              <div className="absolute top-0 bottom-0 left-0 w-1 bg-gradient-to-b from-primary to-military-green-dark opacity-40" />
              
              {/* Blog body HTML rendering with standard premium typography */}
              <div
                className="prose max-w-none prose-stone dark:prose-invert font-sans text-muted-foreground leading-relaxed space-y-6
                  prose-headings:font-display prose-headings:text-foreground prose-headings:font-bold prose-headings:uppercase prose-headings:tracking-wide
                  prose-h3:text-lg prose-h3:mt-8 prose-h3:mb-2 prose-h3:text-primary
                  prose-p:text-sm prose-p:md:text-base prose-p:my-4
                  prose-ul:list-disc prose-ul:pl-6 prose-ul:my-4 prose-ul:space-y-2
                  prose-ol:list-decimal prose-ol:pl-6 prose-ol:my-4 prose-ol:space-y-2
                  prose-blockquote:border-l-4 prose-blockquote:border-brand-yellow prose-blockquote:pl-4 prose-blockquote:italic prose-blockquote:bg-accent/40 prose-blockquote:py-2 prose-blockquote:rounded-r-lg prose-blockquote:my-6
                "
                dangerouslySetInnerHTML={{ __html: post.content }}
              />
              
              <div className="border-t border-border/80 mt-12 pt-8 flex items-center justify-between">
                <Button
                  asChild
                  variant="outline"
                  className="border-border text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300"
                >
                  <Link href="/blog" className="flex items-center gap-2 font-sans">
                    <ArrowLeft className="h-4 w-4" />
                    All Updates
                  </Link>
                </Button>
                
                <span className="text-xs text-muted-foreground font-sans">
                  The Original TUTORS — Meerut
                </span>
              </div>
            </div>

            {/* Sidebar widgets */}
            <div className="lg:col-span-4 space-y-6">
              {/* Specialized Counselling Desk */}
              <div className="bg-secondary rounded-2xl p-6 text-secondary-foreground border border-primary-foreground/10 shadow-md relative overflow-hidden">
                <div className="absolute top-0 bottom-0 left-0 w-1 bg-gradient-to-b from-primary to-military-green-light opacity-80" />
                <h3 className="font-display text-lg font-bold mb-3 text-primary-foreground">
                  Free SSB & Written Exam Counselling
                </h3>
                <p className="text-secondary-foreground/70 text-sm mb-6 font-sans leading-relaxed">
                  Have questions about age eligibility, physical standards, or selection rounds? Talk directly to our expert faculty.
                </p>
                <div className="space-y-3">
                  <Button
                    asChild
                    className="w-full btn-shine bg-brand-yellow hover:bg-brand-yellow-light text-secondary font-bold"
                  >
                    <Link href="/contact">
                      Book Counselling Call
                    </Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="w-full border-secondary-foreground/20 text-secondary-foreground hover:bg-secondary-foreground/10"
                  >
                    <a href="tel:+919837099547">
                      Call Counselor Now
                    </a>
                  </Button>
                </div>
              </div>

              {/* Brand highlights */}
              <div className="bg-background rounded-2xl p-6 border border-border/80 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 bottom-0 left-0 w-1 bg-gradient-to-b from-primary to-military-green-dark opacity-40" />
                <h3 className="font-display text-base font-bold mb-4 text-foreground">
                  Meerut's Top Academy
                </h3>
                <ul className="space-y-3 text-xs text-muted-foreground font-sans">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span>500+ officer selections in NDA, CDS, AFCAT</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span>25+ years training excellence</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span>Specialized SSB and GTO prep</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span>Comfortable premium hostels available</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}

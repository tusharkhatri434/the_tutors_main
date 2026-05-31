import { useState } from "react";
import { Link } from "react-router-dom";
import { Calendar, Tag, ArrowRight, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/SEO";
import useScrollAnimation from "@/hooks/useScrollAnimation";
import heroBanner from "@/assets/blog-hero.jpg";
import blogStudy from "@/assets/blog-study.jpg";
import blogParade from "@/assets/blog-parade.jpg";
import blogAspirant from "@/assets/blog-aspirant.jpg";
import classroomCoaching from "@/assets/classroom-coaching.jpg";
import trainingProcess from "@/assets/training-process.jpg";
import aboutDiscipline from "@/assets/about-discipline.jpg";

const categories = ["All", "NDA", "CDS", "AFCAT", "Motivation", "Updates"];

const blogPosts = [
  { id: 1, title: "NDA 2024 Exam Pattern Changes: What You Need to Know", excerpt: "The UPSC has announced important changes to the NDA examination pattern. Here's a comprehensive breakdown of what aspirants should prepare for.", date: "2024-01-15", category: "NDA", readTime: "5 min read", image: blogStudy },
  { id: 2, title: "Top 10 Current Affairs Topics for CDS 2024", excerpt: "Stay ahead in your CDS preparation with these crucial current affairs topics that are likely to appear in the upcoming examination.", date: "2024-01-12", category: "CDS", readTime: "7 min read", image: blogParade },
  { id: 3, title: "AFCAT Preparation Strategy: A Complete Guide", excerpt: "Master the Air Force Common Admission Test with our proven preparation strategy covering all sections and time management techniques.", date: "2024-01-10", category: "AFCAT", readTime: "8 min read", image: classroomCoaching },
  { id: 4, title: "The Power of Discipline: Lessons from Military Training", excerpt: "Discover how incorporating military-style discipline in your daily routine can transform your exam preparation and overall life.", date: "2024-01-08", category: "Motivation", readTime: "4 min read", image: aboutDiscipline },
  { id: 5, title: "New Age Limit for NDA Entry: Official Update", excerpt: "Important notification regarding the updated age limits for NDA entry. Check your eligibility with the latest criteria.", date: "2024-01-05", category: "Updates", readTime: "3 min read", image: blogAspirant },
  { id: 6, title: "Physical Fitness Standards for Defence Aspirants", excerpt: "A detailed guide on the physical fitness requirements across different defence examinations and how to prepare for them.", date: "2024-01-03", category: "NDA", readTime: "6 min read", image: trainingProcess },
];

const Blog = () => {
  useScrollAnimation();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  return (
    <Layout>
      <SEO
        title="Daily Updates & Defence Exam Tips | The Original TUTORS Blog"
        description="NDA, CDS & AFCAT exam updates, prep strategies, current affairs and motivation for defence aspirants from The Original TUTORS, Meerut."
        canonical="/blog"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Blog",
          name: "The Original TUTORS — Daily Updates",
          url: "/blog",
        }}
      />
      {/* Hero */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBanner} alt="Defence academy daily updates" className="w-full h-full object-cover" width={1920} height={1080} />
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
              {categories.map((category) => (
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
              <Input type="text" placeholder="Search articles..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="pl-10" />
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
                    src={post.image}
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
                  <Button variant="ghost" size="sm" className="group/btn font-sans text-primary hover:text-primary hover:bg-primary/10 p-0 h-auto py-1 px-2">
                    Read More
                    <ArrowRight className="ml-1 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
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
          <Button asChild size="lg" className="btn-shine btn-glow bg-brand-yellow hover:bg-brand-yellow-light text-secondary font-bold">
            <Link to="/contact">
              Subscribe to Updates
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default Blog;

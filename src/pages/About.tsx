import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle, Users, Target, BookOpen, Lightbulb, Heart, Globe, Eye, Brain, Swords, Shield, ClipboardList, Dumbbell } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/SEO";
import PremiumCard from "@/components/PremiumCard";
import useScrollAnimation from "@/hooks/useScrollAnimation";
import classroomCoaching from "@/assets/classroom-coaching.jpg";
import aboutHero from "@/assets/about-hero.jpg";
import aboutDiscipline from "@/assets/discipline-real.jpg";
import resultsOfficer from "@/assets/results-officer.jpg";
import camoBg from "@/assets/camo-bg.jpg";
import camoBg2 from "@/assets/camo-bg-2.jpg";

const philosophy = [
  { icon: Lightbulb, text: "Intellectual clarity & analytical thinking" },
  { icon: Target, text: "Mental discipline & focus" },
  { icon: Heart, text: "Ethical values & integrity" },
  { icon: Globe, text: "Social awareness & responsibility" },
  { icon: Users, text: "Personal responsibility & leadership" },
];

const methodologyCards = [
  { icon: Brain, title: "Concept Clarity", desc: "Deep understanding of fundamentals through practical examples and visual explanations" },
  { icon: Dumbbell, title: "Physical + Written Training", desc: "Holistic preparation covering both academic and physical fitness requirements" },
  { icon: Shield, title: "SSB Preparation", desc: "Mock interviews, psychology tests, GTO tasks & personality development sessions" },
  { icon: ClipboardList, title: "Daily Discipline Routine", desc: "Structured daily schedule with current affairs, practice tests & group discussions" },
  { icon: BookOpen, title: "Current Affairs Analysis", desc: "Daily newspaper reading sessions and editorial analysis for exam readiness" },
  { icon: Swords, title: "Mock Tests & Strategy", desc: "Regular timed assessments with detailed analysis and exam-day strategies" },
];

const differentiators = [
  "We focus on transformation, not just education",
  "Discipline is a daily habit, not a rule",
  "Every student gets individual attention",
  "Results-driven approach with proven track record",
];

const About = () => {
  useScrollAnimation();

  return (
    <Layout>
      <SEO
        title="About The Original TUTORS | Defence Coaching Meerut"
        description="Meet The Original TUTORS — Meerut's disciplined defence training ground shaping aspirants into officers through concept clarity, SSB prep & mentorship."
        canonical="/about"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: "About The Original TUTORS",
          url: "/about",
        }}
      />
      {/* Hero */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <img src={aboutHero} alt="Decorated Indian defence officer wearing service medals" className="w-full h-full object-cover" width={1920} height={1080} />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/95 via-secondary/85 to-secondary/60" />
        </div>
        <div className="container mx-auto container-padding relative z-10">
          <div className="max-w-3xl">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
              About The Original TUTORS
            </h1>
            <div className="w-20 h-1 bg-brand-yellow mb-6" />
            <p className="text-xl text-primary-foreground/80 leading-relaxed font-sans">
              Not just a coaching institute — a disciplined training ground where aspirants 
              are shaped into future officers of India.
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary via-brand-yellow to-brand-orange" />
      </section>

      {/* Intro + Philosophy */}
      <section className="section-padding">
        <div className="container mx-auto container-padding">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-on-scroll">
              <h2 className="font-display text-3xl font-bold text-foreground mb-6">
                A Premier Coaching Institute
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6 font-sans">
                The Original TUTORS is a premier coaching cum guidance institute dedicated to 
                preparing aspirants for officer-level entry schemes in the Indian Armed Forces 
                and other respected government services.
              </p>
              <blockquote className="border-l-4 border-brand-yellow pl-6 py-3 italic text-lg text-foreground bg-accent/50 rounded-r-lg mb-6 font-sans">
                "Education must develop the mind, character, and social responsibility of an individual."
              </blockquote>
              <p className="text-muted-foreground leading-relaxed font-sans">
                This approach helps students not only crack competitive exams but also understand 
                their role as future leaders of the nation.
              </p>
            </div>

            <div className="bg-secondary rounded-2xl p-8 text-secondary-foreground card-3d animate-on-scroll">
              <h3 className="font-display text-2xl font-bold mb-6 text-brand-yellow">Our Philosophy</h3>
              <ul className="space-y-4">
                {philosophy.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <li key={index} className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-brand-yellow/15">
                        <Icon className="h-5 w-5 text-brand-yellow" />
                      </div>
                      <span className="font-medium font-sans">{item.text}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="relative section-padding overflow-hidden">
        <div className="absolute inset-0">
          <img src={camoBg2} alt="Military camouflage pattern background" className="w-full h-full object-cover" loading="lazy" width={1920} height={1080} />
          <div className="absolute inset-0 bg-primary/90" />
        </div>
        <div className="container mx-auto container-padding relative z-10">
          <div className="grid md:grid-cols-2 gap-6">
            <PremiumCard
              variant="dark"
              icon={Target}
              title="Our Mission"
              description="To build disciplined, confident and capable individuals ready to serve the nation through comprehensive academic coaching, personality development, and mentorship."
            />
            <PremiumCard
              variant="dark"
              icon={Eye}
              title="Our Vision"
              description="To become India's most trusted defence coaching institute — known for producing not just exam toppers, but future leaders with character and integrity."
              index={1}
            />
          </div>
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="section-padding bg-muted">
        <div className="container mx-auto container-padding">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative rounded-2xl overflow-hidden card-3d animate-on-scroll group self-center aspect-[3/4] max-h-[640px] mx-auto w-full max-w-lg">
              <img src={aboutDiscipline} alt="Defence aspirants performing morning physical training drills under instructor supervision at The Original TUTORS Meerut" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" width={1280} height={960} />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/50 to-transparent" />
            </div>
            <div className="animate-on-scroll">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
                What Makes Us Different
              </h2>
              <div className="w-20 h-1 bg-brand-orange mb-6" />
              <div className="space-y-4">
                {differentiators.map((item, index) => (
                  <div key={index} className="flex items-center gap-4 p-4 bg-background rounded-xl border border-border card-hover">
                    <CheckCircle className="h-5 w-5 flex-shrink-0 text-brand-yellow" />
                    <span className="font-semibold text-foreground font-sans">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Teaching Methodology — Redesigned */}
      <section className="section-padding">
        <div className="container mx-auto container-padding">
          <div className="text-center max-w-3xl mx-auto mb-12 animate-on-scroll">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Teaching Methodology
            </h2>
            <div className="section-divider mb-6" />
            <p className="text-muted-foreground font-sans">
              We go beyond traditional teaching by integrating modern, effective learning techniques.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {methodologyCards.map((item, index) => (
              <PremiumCard
                key={index}
                icon={item.icon}
                title={item.title}
                description={item.desc}
                index={index}
                styleVariant="elevated"
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative section-padding overflow-hidden">
        <div className="absolute inset-0">
          <img src={camoBg} alt="Military camouflage pattern background" className="w-full h-full object-cover" loading="lazy" width={1920} height={1080} />
          <div className="absolute inset-0 bg-secondary/90" />
        </div>
        <div className="container mx-auto container-padding text-center relative z-10 animate-on-scroll">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-secondary-foreground mb-4">
            Join The Original TUTORS Family
          </h2>
          <p className="text-secondary-foreground/80 mb-8 max-w-2xl mx-auto font-sans">
            Begin your journey towards a career in the Indian Armed Forces with our expert guidance.
          </p>
          <Button asChild size="lg" className="btn-shine btn-glow bg-brand-yellow hover:bg-brand-yellow-light text-secondary font-bold">
            <Link to="/contact">
              Get Started Today
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default About;

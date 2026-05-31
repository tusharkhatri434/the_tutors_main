import { useEffect, useRef, useCallback } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle, Target, Users, Award, BookOpen, GraduationCap, Shield, Plane, Star, Phone, MessageCircle, ChevronRight, ChevronLeft, Zap, BarChart3, Brain, Swords, Heart, ShieldCheck, Quote, Laptop, Clock, UserCheck, Video, Headphones, CalendarCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/SEO";
import PremiumCard from "@/components/PremiumCard";
import useScrollAnimation from "@/hooks/useScrollAnimation";
import heroBanner from "@/assets/home-hero.jpg";
import trustCelebration from "@/assets/results-bg.jpg";
import classroomCoaching from "@/assets/why-choose-us.jpg";
import trainingProcess from "@/assets/training-process.jpg";
import resultsOfficer from "@/assets/results-officer.jpg";
import parentTrust from "@/assets/parent-trust-real.jpg";
import ctaTraining from "@/assets/cta-training.jpg";
import camoBg from "@/assets/camo-bg.jpg";
import courseNda from "@/assets/course-nda.png";
import courseCds from "@/assets/course-cds.png";
import courseAfcat from "@/assets/course-afcat.png";
import courseSainik from "@/assets/course-sainik.png";
import courseCapf from "@/assets/course-capf.jpg";
import courseCuet from "@/assets/course-cuet.png";

const trustPoints = [
  { icon: Award, value: "500+", label: "Selections Across Defence Services" },
  { icon: BookOpen, value: "25+", label: "Years of Teaching Excellence" },
  { icon: Target, value: "98%", label: "Success Rate in Written Exams" },
  { icon: Users, value: "Daily", label: "Discipline + Mentorship System" },
];

const whyChooseUs = [
  { icon: Target, title: "Result-Oriented Training", desc: "Not just teaching — focused on cracking exams with proven strategies" },
  { icon: Brain, title: "Concept + Strategy Based Learning", desc: "Deep understanding meets smart exam tactics for maximum marks" },
  { icon: Users, title: "One-to-One Mentorship", desc: "Personal counselling, progress tracking & individual attention" },
  { icon: BookOpen, title: "Daily Newspaper Analysis", desc: "Current affairs & editorial discussions for exam-ready knowledge" },
  { icon: Swords, title: "Physical + Mental Discipline", desc: "Building officer-like qualities and military mindset from day one" },
  { icon: Shield, title: "SSB Interview Preparation", desc: "Personality development, mock interviews & confidence building" },
];

const trainingSteps = [
  { step: "01", title: "Foundation Building", desc: "Concept clarity & fundamentals strengthening" },
  { step: "02", title: "Daily Practice & Test Series", desc: "Regular assessments with timed mock tests" },
  { step: "03", title: "Performance Tracking", desc: "Individual analysis & weak area identification" },
  { step: "04", title: "Final Strategy & Mock Drills", desc: "Exam simulation & last-mile preparation" },
];

const courses = [
  { icon: Shield, name: "NDA", image: courseNda, hook: "Your gateway to Indian Armed Forces as an officer", highlights: ["Written + SSB Prep", "Maths & GAT", "Mock Tests"] },
  { icon: Target, name: "CDS", image: courseCds, hook: "Graduate-level entry to Army, Navy & Air Force", highlights: ["OTA/IMA/INA/AFA", "GK & English", "Strategy Based"] },
  { icon: Plane, name: "AFCAT", image: courseAfcat, hook: "Fly high with Indian Air Force officer training", highlights: ["Aptitude & Reasoning", "EKT Prep", "Mock Series"] },
  
  { icon: GraduationCap, name: "CUET", image: courseCuet, hook: "Secure admission in India's top central universities", highlights: ["Domain Subjects", "General Test", "Language"] },
  { icon: Star, name: "Sainik / RMS / RIMC", image: courseSainik, hook: "Build young aspirants into future defence leaders", highlights: ["Foundation Prep", "Personality Dev", "Interview"] },
];

const testimonials = [
  { name: "Arjun Sharma", role: "NDA Selected, 2023", text: "The Original TUTORS transformed my preparation completely. The discipline and personal mentorship helped me crack NDA in my first attempt." },
  { name: "Priya Verma", role: "CDS Selected, 2023", text: "Best coaching institute in Meerut for defence preparation. The faculty's approach to teaching is unique and result-oriented." },
  { name: "Rahul Singh", role: "AFCAT Selected, 2024", text: "The structured training system and daily practice routine at The Original TUTORS gave me the edge I needed to succeed." },
];

const Index = () => {
  useScrollAnimation();
  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollCarousel = useCallback((direction: "left" | "right") => {
    if (!carouselRef.current) return;
    const scrollAmount = 340;
    carouselRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  }, []);

  // Auto-scroll carousel
  useEffect(() => {
    const interval = setInterval(() => {
      if (!carouselRef.current) return;
      const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
      if (scrollLeft + clientWidth >= scrollWidth - 10) {
        carouselRef.current.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        carouselRef.current.scrollBy({ left: 340, behavior: "smooth" });
      }
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <Layout>
      <SEO
        title="NDA, CDS & AFCAT Coaching in Meerut | The Original TUTORS"
        description="Meerut's #1 defence coaching institute. Crack NDA, CDS, AFCAT & SSB with structured training, personal mentorship and a 98% success rate — 500+ selections."
        canonical="/"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "EducationalOrganization",
          name: "The Original TUTORS",
          description: "Premier defence coaching institute in Meerut for NDA, CDS, AFCAT, SSB, Sainik School, RMS and RIMC preparation.",
          address: {
            "@type": "PostalAddress",
            streetAddress: "BACCHA Park, Shiv Chowk, Krishna Complex, First Floor",
            addressLocality: "Meerut",
            addressRegion: "Uttar Pradesh",
            addressCountry: "IN",
          },
          telephone: "+919837099547",
          email: "theoriginaltutors@gmail.com",
          areaServed: "Meerut",
        }}
      />
      {/* ===== HERO SECTION ===== */}
      <section className="relative min-h-[80vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBanner} alt="Indian defence cadets marching at sunrise - NDA coaching in Meerut" className="w-full h-full object-cover" width={1920} height={1080} />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/95 via-secondary/80 to-secondary/40" />
        </div>

        <div className="container mx-auto container-padding relative z-10 py-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 glass-dark rounded-full text-sm font-medium mb-6 fade-in-up urgency-blink">
              <Zap className="h-4 w-4 text-primary-foreground" />
              <span className="text-primary-foreground font-semibold">Batch Starting Soon — Limited Seats</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground leading-[1.1] mb-6 fade-in-up stagger-1">
              Meerut's #1{" "}
              <span className="text-military-green-light">Defence Coaching</span>{" "}
              Institute
            </h1>

            <p className="text-lg md:text-xl text-primary-foreground/80 leading-relaxed mb-8 max-w-2xl fade-in-up stagger-2 font-sans">
              Crack NDA, CDS, AFCAT & SSB with structured training, personal mentorship & a{" "}
              <strong className="text-primary-foreground">98% success rate</strong>. 
              500+ selections and counting.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 fade-in-up stagger-3">
              <Button asChild size="lg" className="btn-shine text-base bg-primary hover:bg-military-green-light text-primary-foreground font-bold px-8 h-14 text-lg">
                <Link to="/contact">
                  Book Free Demo
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" className="text-base font-bold h-14 text-lg hover:scale-105 transition-transform" style={{ background: '#25D366', color: 'white' }}>
                <a href="https://wa.me/919837099547" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  WhatsApp
                </a>
              </Button>
              <Button asChild size="lg" className="text-base font-bold h-14 text-lg bg-secondary hover:bg-secondary/80 text-secondary-foreground border border-secondary-foreground/20 hover:scale-105 transition-transform">
                <a href="tel:+919837099547">
                  <Phone className="mr-2 h-5 w-5" />
                  Call Now
                </a>
              </Button>
            </div>

            <div className="flex flex-wrap gap-6 mt-10 fade-in-up stagger-4">
              {[
                { val: "500+", label: "Selections" },
                { val: "25+", label: "Years" },
                { val: "98%", label: "Success Rate" },
              ].map((item, i) => (
                <div key={i} className="text-center">
                  <div className="font-display text-2xl font-bold text-primary-foreground">{item.val}</div>
                  <div className="text-xs text-primary-foreground/60 font-sans">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r from-military-green-dark via-primary to-military-green-light" />
      </section>

      {/* ===== RESULTS / ACHIEVEMENTS ===== */}
      <section className="relative section-padding overflow-hidden">
        <div className="absolute inset-0">
          <img src={trustCelebration} alt="NDA, CDS and AFCAT selected students of The Original TUTORS Meerut celebrating defence selection results" className="w-full h-full object-cover" loading="lazy" width={1920} height={1080} />
          <div className="absolute inset-0 bg-gradient-to-b from-secondary/85 via-secondary/75 to-secondary/90" />
        </div>
        <div className="container mx-auto container-padding relative z-10">
          <div className="text-center mb-12 animate-on-scroll">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Our Results Speak Louder Than Words
            </h2>
             <div className="section-divider mb-6" />
            <p className="text-primary-foreground/70 font-sans max-w-2xl mx-auto">
              Trusted by 500+ successful defence aspirants across Meerut and beyond
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {trustPoints.map((point, index) => (
              <PremiumCard
                key={index}
                icon={point.icon}
                value={point.value}
                title={point.label}
                index={index}
                variant="dark"
              />
            ))}
          </div>
        </div>
      </section>

      {/* ===== COURSES CAROUSEL ===== */}
      <section className="section-padding bg-muted">
        <div className="container mx-auto container-padding">
          <div className="text-center max-w-3xl mx-auto mb-12 animate-on-scroll">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Courses Designed for Your Success
            </h2>
             <div className="section-divider mb-6" />
            <p className="text-muted-foreground font-sans">
              Comprehensive preparation for India's most prestigious defence examinations
            </p>
          </div>

          <div className="relative animate-on-scroll">
            {/* Navigation buttons */}
            <button
              onClick={() => scrollCarousel("left")}
              className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-secondary text-secondary-foreground shadow-elevated flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors hidden md:flex"
              aria-label="Previous courses"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={() => scrollCarousel("right")}
              className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-secondary text-secondary-foreground shadow-elevated flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors hidden md:flex"
              aria-label="Next courses"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <div
              ref={carouselRef}
              className="flex gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {courses.map((course, index) => {
                const Icon = course.icon;
                return (
                  <div key={index} className="group w-[350px] min-w-[350px] snap-start bg-background border-2 border-border rounded-xl overflow-hidden card-hover hover:border-primary transition-all duration-300 flex-shrink-0">
                    <div className="relative w-[350px] h-[400px] overflow-hidden">
                      <img
                        src={course.image}
                        alt={`${course.name} coaching at The Original TUTORS Meerut`}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        loading="lazy"
                        width={350}
                        height={400}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 to-transparent" />
                      <div className="absolute bottom-3 left-4 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-primary/90 flex items-center justify-center">
                          <Icon className="h-5 w-5 text-primary-foreground" />
                        </div>
                        <h3 className="font-display text-xl font-bold text-primary-foreground">{course.name}</h3>
                      </div>
                    </div>
                    <div className="p-5">
                      <p className="text-sm text-muted-foreground mb-4 font-sans line-clamp-2">{course.hook}</p>
                      <ul className="space-y-2 mb-5">
                        {course.highlights.map((h, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-sm text-foreground/80">
                            <CheckCircle className="h-4 w-4 flex-shrink-0 text-primary" />
                            <span className="font-sans">{h}</span>
                          </li>
                        ))}
                      </ul>
                      <Button asChild variant="outline" size="sm" className="w-full border-border text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300">
                        <Link to="/courses">View Details <ArrowRight className="ml-2 h-4 w-4" /></Link>
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="text-center mt-10 animate-on-scroll">
             <Button asChild size="lg" className="btn-shine bg-primary hover:bg-military-green-light text-primary-foreground font-bold">
              <Link to="/courses">
                Explore All Courses
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ===== WHY CHOOSE US ===== */}
      <section className="section-padding">
        <div className="container mx-auto container-padding">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-on-scroll">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
                Why Serious Aspirants Choose{" "}
               <span className="text-gradient-green">The Original TUTORS</span>
              </h2>
              <div className="w-20 h-1 bg-primary mb-8" />
              <div className="grid sm:grid-cols-2 gap-4">
                {whyChooseUs.map((item, index) => (
                  <PremiumCard
                    key={index}
                    icon={item.icon}
                    title={item.title}
                    description={item.desc}
                    index={index}
                    className="p-5"
                  />
                ))}
              </div>
            </div>
            <div className="relative rounded-2xl overflow-hidden card-3d animate-on-scroll aspect-[7/10] max-w-[700px] w-full mx-auto h-full">
              <img src={classroomCoaching} alt="NDA defence coaching classroom session at The Original TUTORS Meerut with focused cadets and instructor" className="w-full h-full object-cover" loading="lazy" width={700} height={1000} />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/60 to-transparent" />
              <div className="absolute bottom-6 left-6 glass-dark rounded-xl p-4 float-badge">
                <div className="font-display text-2xl font-bold text-primary-foreground">25+</div>
                <div className="text-xs text-primary-foreground/70 font-sans">Years of Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== TRAINING PROCESS ===== */}
      <section className="relative section-padding overflow-hidden bg-primary">
        <div className="container mx-auto container-padding relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16 animate-on-scroll">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Our Proven 4-Step Training System
            </h2>
            <div className="w-20 h-1 mx-auto mb-6 bg-primary-foreground/30" />
            <p className="text-primary-foreground/70 font-sans">
              A structured approach designed to maximize your chances of selection
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {trainingSteps.map((step, index) => (
              <div key={index} className="relative">
                <PremiumCard
                  badge={step.step}
                  title={step.title}
                  description={step.desc}
                  index={index}
                  variant="dark"
                />
                {index < trainingSteps.length - 1 && (
                  <ChevronRight className="hidden lg:block absolute -right-4 top-1/2 -translate-y-1/2 h-6 w-6 text-primary-foreground/50 z-10" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ONLINE PERSONALISED BATCHES ===== */}
      <section className="section-padding bg-muted">
        <div className="container mx-auto container-padding">
          <div className="text-center max-w-3xl mx-auto mb-12 animate-on-scroll">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/15 text-primary text-sm font-bold mb-4">
              <Laptop className="h-4 w-4" />
              Now Available Online
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Online Personalised &{" "}
              <span className="text-gradient-green">Customized Batches</span>
            </h2>
            <div className="section-divider mb-6" />
            <p className="text-muted-foreground font-sans">
              Can't visit our centre? Get the same premium coaching experience from anywhere in India with our tailored online programs.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: UserCheck, title: "1-on-1 Mentorship", desc: "Dedicated personal mentor assigned to track your progress, clear doubts & keep you motivated throughout." },
              { icon: Video, title: "Live Interactive Classes", desc: "Real-time classes with live doubt solving — not just recorded videos. Ask questions, get instant answers." },
              { icon: Target, title: "Customized Study Plan", desc: "Syllabus coverage tailored to your strengths and weaknesses with a personalized roadmap for your target exam." },
              { icon: BarChart3, title: "Weekly Performance Reports", desc: "Detailed analytics on your test scores, improvement areas and progress tracking shared every week." },
            ].map((feature, index) => (
              <PremiumCard
                key={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.desc}
                index={index}
              />
            ))}
          </div>

          <div className="text-center mt-10 animate-on-scroll">
            <Button asChild size="lg" className="btn-shine bg-primary hover:bg-military-green-light text-primary-foreground font-bold">
              <a href="https://wa.me/919837099547?text=Hi%2C%20I%27m%20interested%20in%20online%20batches" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 h-5 w-5" />
                Enquire About Online Batches
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="section-padding bg-muted">
        <div className="container mx-auto container-padding">
          <div className="text-center max-w-3xl mx-auto mb-16 animate-on-scroll">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              What Our Students Say
            </h2>
            <div className="section-divider mb-6" />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, index) => (
               <div key={index} className="bg-background rounded-2xl p-8 border-2 border-border card-hover hover:border-primary transition-all duration-300 animate-on-scroll relative" style={{ transitionDelay: `${index * 0.1}s` }}>
                 <Quote className="h-8 w-8 text-primary/30 mb-4" />
                <p className="text-muted-foreground font-sans leading-relaxed mb-6">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                    <span className="text-primary-foreground font-bold text-sm">{t.name[0]}</span>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground text-sm font-sans">{t.name}</div>
                    <div className="text-xs text-primary font-sans">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== RESULTS SUCCESS ===== */}
      <section className="relative section-padding overflow-hidden">
        <div className="absolute inset-0">
          <img src={resultsOfficer} alt="Indian Army officer proudly serving the nation" className="w-full h-full object-cover" loading="lazy" width={1920} height={1080} />
          <div className="absolute inset-0 bg-primary/90" />
        </div>
        <div className="container mx-auto container-padding relative z-10">
          <div className="max-w-4xl mx-auto text-center animate-on-scroll">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Our Students Are Proudly Serving the Nation
            </h2>
            <div className="w-20 h-1 mx-auto mb-8 bg-primary-foreground/30" />
            <p className="text-lg text-primary-foreground/80 leading-relaxed mb-10 font-sans">
              Every selection at The Original TUTORS is a step towards nation-building. 
              Our alumni serve in the Indian Army, Navy, Air Force & Government Services.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { value: "500+", label: "Total Selections" },
                { value: "25+", label: "Years Experience" },
                { value: "9+", label: "Courses Offered" },
                { value: "98%", label: "Written Exam Pass" },
              ].map((stat, index) => (
                <div key={index} className="text-center glass-dark rounded-2xl p-6">
                  <div className="font-display text-4xl md:text-5xl font-bold mb-2 text-primary-foreground stat-3d">
                    {stat.value}
                  </div>
                  <p className="text-primary-foreground/70 text-sm font-sans">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== PARENT TRUST SECTION ===== */}
      <section className="section-padding">
        <div className="container mx-auto container-padding">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative rounded-2xl overflow-hidden card-3d order-2 lg:order-1 animate-on-scroll aspect-[3/4]">
              <img src={parentTrust} alt="Parents counselling with defence coaching mentor and student at The Original TUTORS Meerut" className="w-full h-full object-cover" loading="lazy" width={1280} height={960} />
            </div>
            <div className="order-1 lg:order-2 animate-on-scroll">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
                Why Parents Trust Us
              </h2>
              <div className="w-20 h-1 bg-primary mb-8" />
              <p className="text-muted-foreground mb-8 font-sans leading-relaxed">
                We understand that parents entrust us with their child's future. That's why we maintain 
                the highest standards of safety, discipline, and communication.
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { icon: ShieldCheck, title: "Safe & Disciplined Environment", desc: "A monitored, structured campus where every student feels secure and focused." },
                  { icon: BarChart3, title: "Regular Performance Updates", desc: "Transparent reports and parent communication to keep you in the loop." },
                  { icon: Heart, title: "Character + Career Growth", desc: "We shape values, integrity and confidence — not just exam scores." },
                  { icon: Users, title: "Personal Attention to Every Student", desc: "Small batches and 1-on-1 mentorship for individual care." },
                ].map((item, index) => (
                  <PremiumCard
                    key={index}
                    icon={item.icon}
                    title={item.title}
                    description={item.desc}
                    index={index}
                    className="p-5"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FINAL CTA ===== */}
      <section className="relative section-padding overflow-hidden">
        <div className="absolute inset-0">
          <img src={camoBg} alt="Military camouflage pattern background" className="w-full h-full object-cover" loading="lazy" width={1920} height={1080} />
          <div className="absolute inset-0 bg-secondary/90" />
        </div>
        <div className="container mx-auto container-padding text-center relative z-10 animate-on-scroll">
           <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/20 text-primary-foreground text-sm font-bold mb-6 urgency-blink">
             <Zap className="h-4 w-4" />
             Limited Seats Available
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-4">
            Your Defence Career Starts Here
          </h2>
          <p className="text-primary-foreground/80 mb-10 max-w-2xl mx-auto font-sans text-lg">
            Don't wait. Take the first step towards your dream of serving the nation. 
            Next batch starting soon.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="btn-shine bg-primary hover:bg-military-green-light text-primary-foreground font-bold text-lg h-14 px-8">
              <Link to="/contact">
                Book Free Demo
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="lg" className="text-lg font-bold h-14 px-8 hover:scale-105 transition-transform" style={{ background: '#25D366', color: 'white' }}>
              <a href="https://wa.me/919837099547" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 h-5 w-5" />
                WhatsApp Now
              </a>
            </Button>
             <Button asChild size="lg" className="text-lg font-bold h-14 px-8 bg-secondary border border-secondary-foreground/20 text-secondary-foreground hover:bg-secondary/80 hover:scale-105 transition-transform">
               <a href="tel:+919837099547">
                 <Phone className="mr-2 h-5 w-5" />
                 Call Now
               </a>
             </Button>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r from-military-green-dark via-primary to-military-green-light" />
      </section>
    </Layout>
  );
};

export default Index;

import { Link } from "react-router-dom";
import { useState } from "react";
import { ArrowRight, Shield, Plane, Target, BookOpen, GraduationCap, Star, Award, Clock, CalendarDays, CheckCircle, MessageCircle, Scale, Home, Utensils, BookOpenCheck, Dumbbell, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/SEO";
import PremiumCard from "@/components/PremiumCard";
import useScrollAnimation from "@/hooks/useScrollAnimation";
import SyllabusModal from "@/components/courses/SyllabusModal";
import EligibilityCalculator from "@/components/courses/EligibilityCalculator";
import { syllabusData } from "@/data/syllabus";
import courseNda from "@/assets/course-nda.png";
import courseCds from "@/assets/course-cds.png";
import courseAfcat from "@/assets/course-afcat.png";
import courseAirforceXy from "@/assets/course-airforce-xy.png";
import courseCuet from "@/assets/course-cuet.png";
import courseSainik from "@/assets/course-sainik.png";
import courseRms from "@/assets/course-rms.png";
import courseRimc from "@/assets/course-rimc.png";
import courseClat from "@/assets/course-clat.png";
import heroBanner from "@/assets/hero-banner.jpg";
import camoBg from "@/assets/camo-bg.jpg";

const ndaSyllabus = [
  {
    title: "Paper I: Mathematics",
    items: ["Algebra", "Matrices & Determinants", "Trigonometry", "Analytical Geometry", "Differential Calculus", "Integral Calculus & Differential Equations", "Vector Algebra", "Statistics & Probability"],
  },
  {
    title: "Paper II: General Ability Test",
    items: [
      "English",
      { subtitle: "General Knowledge", items: ["Physics", "Chemistry", "General Science", "History & Freedom Movement", "Geography", "Current Affairs"] },
    ],
  },
  {
    title: "SSB Interview Process",
    items: ["Stage I: OIR + PPDT", "Stage II: Interview, GTO Tasks, Psychology Tests, Conference"],
  },
];

const cdsSyllabus = [
  { title: "CDS Syllabus", items: ["English", "General Knowledge", "Elementary Mathematics"] },
];

const afcatSyllabus = [
  { title: "AFCAT Syllabus", items: ["General Awareness", "Verbal Ability", "Numerical Ability", "Reasoning & Military Aptitude"] },
];

const airforceXYSyllabus = [
  { title: "Group X (Technical)", items: ["Physics", "Mathematics", "English"] },
  { title: "Group Y (Non-Technical)", items: ["English", "Reasoning & General Awareness"] },
  { title: "Phase 2", items: ["Adaptability Test (I & II)", "Physical Fitness Test"] },
];

const clatSyllabus = [
  { title: "CLAT Syllabus", items: ["English Language", "Current Affairs & GK", "Legal Reasoning", "Logical Reasoning", "Quantitative Techniques"] },
];

const cuetSyllabus = [
  { title: "Section IA: Languages", items: ["English", "Hindi", "Other Languages"] },
  { title: "Section IB: Domain Subjects", items: ["Mathematics", "Physics", "Chemistry", "Economics", "History", "Political Science", "Other Subjects"] },
  { title: "Section III: General Test", items: ["General Knowledge", "Current Affairs", "Quantitative Reasoning", "Logical & Analytical Reasoning"] },
];

const sainikSyllabus = [
  { title: "Class 6 Entry", items: ["Mathematics", "Intelligence Test", "Language Test (English & Hindi)", "General Knowledge"] },
  { title: "Class 9 Entry", items: ["Mathematics", "Science", "English", "Social Science", "Intelligence Test"] },
];

const rmsSyllabus = [
  { title: "Class 6 Entry", items: ["Mathematics", "General Knowledge", "Language (English & Hindi)", "Intelligence"] },
  { title: "Class 9 Entry", items: ["Mathematics", "Science", "Social Studies", "English", "Intelligence & Reasoning"] },
];

const rimcSyllabus = [
  { title: "Written Exam", items: ["English", "Mathematics", "General Knowledge", "Intelligence / Reasoning"] },
  { title: "Interview & Personality", items: ["Viva Voce", "Personality Assessment", "Leadership Potential"] },
];

interface CourseData {
  icon: any;
  name: string;
  fullName: string;
  image: string;
  description: string;
  eligibility: string;
  age: string;
  duration: string;
  highlights: string[];
  subjects: string[];
  syllabus: any[];
  eligibilityCheck: { minAge: number; maxAge: number };
}

const courses: CourseData[] = [
  {
    icon: Shield, name: "NDA", fullName: "National Defence Academy", image: courseNda,
    description: "Comprehensive preparation for India's most prestigious defence entry — NDA written exam and SSB interview.",
    eligibility: "Class 12 (10+2) passed or appearing", age: "16.5 – 19.5 years", duration: "6 Months / 1 Year",
    highlights: ["Mathematics & GAT", "SSB Interview Guidance", "Mock Tests & Analysis", "Physical Fitness Tips"],
    subjects: ["Maths", "English", "GK", "Science", "Current Affairs"],
    syllabus: ndaSyllabus,
    eligibilityCheck: { minAge: 16.5, maxAge: 19.5 },
  },
  {
    icon: Target, name: "CDS", fullName: "Combined Defence Services", image: courseCds,
    description: "Focused coaching for OTA, IMA, INA & AFA aspirants with exam-specific strategies.",
    eligibility: "Graduation (any stream)", age: "19 – 25 years", duration: "6 Months / 1 Year",
    highlights: ["OTA / IMA / INA / AFA Tracks", "GK & Current Affairs", "English Proficiency", "Previous Year Analysis"],
    subjects: ["English", "GK", "Elementary Maths"],
    syllabus: cdsSyllabus,
    eligibilityCheck: { minAge: 19, maxAge: 25 },
  },
  {
    icon: Plane, name: "AFCAT", fullName: "Air Force Common Admission Test", image: courseAfcat,
    description: "Complete preparation for AFCAT with emphasis on aptitude, reasoning, and general awareness.",
    eligibility: "Graduation (60% in relevant stream)", age: "20 – 24 years", duration: "4–6 Months",
    highlights: ["Verbal & Numerical Ability", "Reasoning & Military Aptitude", "General Awareness", "EKT Preparation"],
    subjects: ["Reasoning", "English", "GK", "Maths"],
    syllabus: afcatSyllabus,
    eligibilityCheck: { minAge: 20, maxAge: 24 },
  },
  {
    icon: Plane, name: "Airforce X & Y", fullName: "Technical & Non-Technical Group", image: courseAirforceXy,
    description: "Structured preparation for Indian Air Force Group X & Y entries.",
    eligibility: "Class 12 (PCM for X / Any stream for Y)", age: "17 – 21 years", duration: "4–6 Months",
    highlights: ["Technical Subjects (Group X)", "Non-Technical Prep (Group Y)", "RAGA & Phase-2", "Physical Standards"],
    subjects: ["Physics", "Maths", "English", "Reasoning"],
    syllabus: airforceXYSyllabus,
    eligibilityCheck: { minAge: 17, maxAge: 21 },
  },
  {
    icon: Scale, name: "CLAT", fullName: "Common Law Admission Test", image: courseClat,
    description: "Law entrance preparation for top NLUs across India with comprehensive coverage.",
    eligibility: "Class 12 passed or appearing", age: "No upper age limit (UG)", duration: "3–6 Months",
    highlights: ["Legal Reasoning", "Logical Reasoning", "English Proficiency", "Current Affairs Focus"],
    subjects: ["English", "GK", "Legal Reasoning", "Logic", "Quants"],
    syllabus: clatSyllabus,
    eligibilityCheck: { minAge: 0, maxAge: 100 },
  },
  {
    icon: GraduationCap, name: "CUET", fullName: "Common University Entrance Test", image: courseCuet,
    description: "Academic coaching for university entrance examinations for top central universities.",
    eligibility: "Class 12 passed or appearing", age: "No age bar", duration: "3–6 Months",
    highlights: ["Domain-Specific Subjects", "General Test Section", "Language Proficiency", "Mock Tests"],
    subjects: ["Domain Subjects", "English", "GK", "Reasoning"],
    syllabus: cuetSyllabus,
    eligibilityCheck: { minAge: 0, maxAge: 100 },
  },
  {
    icon: Star, name: "Sainik School", fullName: "Sainik School Entrance", image: courseSainik,
    description: "Early-stage defence preparation with personality development for young aspirants.",
    eligibility: "Class 5 / Class 8 passed", age: "10–12 / 13–15 years", duration: "6 Months / 1 Year",
    highlights: ["Maths & Science Foundation", "English & GK", "Personality Development", "Interview Preparation"],
    subjects: ["Maths", "Science", "English", "GK", "Intelligence"],
    syllabus: sainikSyllabus,
    eligibilityCheck: { minAge: 10, maxAge: 15 },
  },
  {
    icon: Award, name: "RMS", fullName: "Rashtriya Military School", image: courseRms,
    description: "Focused preparation for RMS entrance with comprehensive academic coverage.",
    eligibility: "Class 5 / Class 8 passed", age: "10–12 / 13–15 years", duration: "6 Months / 1 Year",
    highlights: ["Entrance Exam Prep", "Interview & Personality", "Physical Fitness Guidance", "Academic Foundation"],
    subjects: ["Maths", "English", "Science", "GK"],
    syllabus: rmsSyllabus,
    eligibilityCheck: { minAge: 10, maxAge: 15 },
  },
  {
    icon: Award, name: "RIMC", fullName: "Rashtriya Indian Military College", image: courseRimc,
    description: "Elite preparation for RIMC entrance — India's most prestigious military school.",
    eligibility: "Class 7 passed", age: "11.5 – 13 years", duration: "6 Months / 1 Year",
    highlights: ["Written Test (English, Maths, GK)", "Personality & Viva", "Medical Standards", "Leadership Assessment"],
    subjects: ["Maths", "English", "GK", "Intelligence"],
    syllabus: rimcSyllabus,
    eligibilityCheck: { minAge: 11.5, maxAge: 13 },
  },
];

const Courses = () => {
  useScrollAnimation();
  const [openSyllabus, setOpenSyllabus] = useState<string | null>(null);

  return (
    <Layout>
      <SEO
        title="Defence Courses — NDA, CDS, AFCAT, CUET, Sainik | Meerut"
        description="Explore NDA, CDS, AFCAT, Airforce X & Y, CLAT, CUET, Sainik School, RMS and RIMC coaching at The Original TUTORS, Meerut. Syllabus, eligibility & batch details."
        canonical="/courses"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Defence and Competitive Exam Courses",
          itemListElement: courses.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: `${c.name} — ${c.fullName}`,
          })),
        }}
      />
      {/* Hero */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <img src={camoBg} alt="Military camouflage pattern - defence courses Meerut" className="w-full h-full object-cover" width={1920} height={1080} />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/95 via-secondary/80 to-secondary/50" />
        </div>
        <div className="container mx-auto container-padding relative z-10">
          <div className="max-w-3xl">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
              Our Courses
            </h1>
            <div className="w-20 h-1 bg-brand-yellow mb-6" />
            <p className="text-xl text-primary-foreground/80 leading-relaxed font-sans">
              Defence & Competitive Exam Coaching — Built for Results
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary via-brand-yellow to-brand-orange" />
      </section>

      {/* Courses Grid */}
      <section className="section-padding">
        <div className="container mx-auto container-padding">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course, index) => {
              const Icon = course.icon;
              return (
                <div key={index} className="group bg-background border-2 border-border rounded-xl overflow-hidden card-hover hover:border-brand-yellow transition-all duration-300 animate-on-scroll" style={{ transitionDelay: `${(index % 3) * 0.1}s` }}>
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <img src={course.image} alt={`${course.fullName} coaching at The Original TUTORS`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-secondary/20 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                      <div>
                        <h3 className="font-display text-2xl font-bold text-primary-foreground">{course.name}</h3>
                        <p className="text-sm text-primary-foreground/70 font-sans">{course.fullName}</p>
                      </div>
                      <div className="w-12 h-12 rounded-xl bg-brand-yellow/90 flex items-center justify-center shadow-lg backdrop-blur-sm">
                        <Icon className="h-6 w-6 text-secondary" />
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4 font-sans">{course.description}</p>

                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground font-sans">
                        <CalendarDays className="h-3.5 w-3.5 flex-shrink-0 text-brand-orange" />
                        <span>{course.age}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground font-sans">
                        <Clock className="h-3.5 w-3.5 flex-shrink-0 text-brand-orange" />
                        <span>{course.duration}</span>
                      </div>
                    </div>

                    <div className="bg-accent/50 rounded-lg p-3 mb-4">
                      <p className="text-xs font-semibold text-accent-foreground mb-1 font-display">Eligibility</p>
                      <p className="text-xs text-muted-foreground font-sans">{course.eligibility}</p>
                    </div>


                    <EligibilityCalculator minAge={course.eligibilityCheck.minAge} maxAge={course.eligibilityCheck.maxAge} />

                    <button
                      onClick={() => setOpenSyllabus(course.name)}
                      className="mt-3 w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-[10px] text-sm font-semibold text-white shadow-md hover:shadow-lg hover:scale-[1.02] transition-all duration-300"
                      style={{ backgroundColor: "#b91c1c" }}
                      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#7f1d1d")}
                      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#b91c1c")}
                    >
                      <BookOpen className="h-4 w-4" />
                      View Syllabus
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {courses.map((course) =>
          syllabusData[course.name] ? (
            <SyllabusModal
              key={course.name}
              open={openSyllabus === course.name}
              onOpenChange={(v) => setOpenSyllabus(v ? course.name : null)}
              courseName={course.name}
              syllabus={syllabusData[course.name]}
            />
          ) : null
        )}
      </section>

      {/* Hostel Facilities */}
      <section className="section-padding bg-accent/30">
        <div className="container mx-auto container-padding">
          <div className="text-center mb-12 animate-on-scroll">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Hostel Facilities Available
            </h2>
            <div className="w-20 h-1 bg-brand-yellow mx-auto mb-4" />
            <p className="text-muted-foreground max-w-2xl mx-auto font-sans">
              Comfortable and secure residential facilities for outstation students with everything needed to focus on preparation.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Home, title: "Furnished Rooms", desc: "Well-furnished rooms with beds, study tables, and proper ventilation for a comfortable stay." },
              { icon: Utensils, title: "Nutritious Meals", desc: "Hygienic and balanced vegetarian & non-vegetarian meals served three times a day." },
              { icon: BookOpen, title: "Mentorship & Guidance", desc: "Dedicated mentors provide personalized guidance, regular observation, and progress tracking for every student." },
              { icon: BookOpenCheck, title: "Dedicated Study Hall", desc: "Quiet, well-lit study rooms available round the clock for focused preparation." },
              { icon: Dumbbell, title: "Physical Training Area", desc: "Outdoor fitness area and guided PT sessions to keep students exam-ready." },
              { icon: ShieldCheck, title: "24/7 Security & Warden", desc: "Round-the-clock security with a resident warden ensuring a safe environment." },
            ].map((facility, idx) => (
              <PremiumCard
                key={idx}
                icon={facility.icon}
                title={facility.title}
                description={facility.desc}
                index={idx}
                styleVariant="elevated"
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative section-padding overflow-hidden">
        <div className="absolute inset-0">
          <img src={camoBg} alt="Military camouflage pattern background" className="w-full h-full object-cover" loading="lazy" />
          <div className="absolute inset-0 bg-secondary/90" />
        </div>
        <div className="container mx-auto container-padding text-center relative z-10 animate-on-scroll">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-secondary-foreground mb-4">
            Not Sure Which Course is Right for You?
          </h2>
          <p className="text-secondary-foreground/80 mb-8 max-w-2xl mx-auto font-sans">
            Talk to our experienced counselors who will guide you based on your eligibility and career aspirations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="btn-shine btn-glow bg-brand-yellow hover:bg-brand-yellow-light text-secondary font-bold">
              <Link to="/contact">
                Book Free Counselling
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="lg" className="font-bold hover:scale-105 transition-transform" style={{ background: '#25D366', color: 'white' }}>
              <a href="https://wa.me/919837099547" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 h-5 w-5" />
                WhatsApp Us
              </a>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Courses;

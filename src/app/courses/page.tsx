import type { Metadata } from "next";
import CoursesClient from "./CoursesClient";

export const metadata: Metadata = {
  title: "Defence Courses — NDA, CDS, AFCAT, CUET, Sainik | Meerut",
  description: "Explore NDA, CDS, AFCAT, Airforce X & Y, CLAT, CUET, Sainik School, RMS and RIMC coaching at The Original TUTORS, Meerut. Syllabus, eligibility & batch details.",
  alternates: {
    canonical: "/courses",
  },
};

export default function CoursesPage() {
  return <CoursesClient />;
}

import type { Metadata } from "next";
import HomeClient from "./HomeClient";

export const metadata: Metadata = {
  title: "NDA, CDS & AFCAT Coaching in Meerut | The Original TUTORS",
  description: "Meerut's #1 defence coaching institute. Crack NDA, CDS, AFCAT & SSB with structured training, personal mentorship and a 98% success rate — 500+ selections.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return <HomeClient />;
}

import type { Metadata } from "next";
import AboutClient from "./AboutClient";

export const metadata: Metadata = {
  title: "About The Original TUTORS | Defence Coaching Meerut",
  description: "Meet The Original TUTORS — Meerut's disciplined defence training ground shaping aspirants into officers through concept clarity, SSB prep & mentorship.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return <AboutClient />;
}

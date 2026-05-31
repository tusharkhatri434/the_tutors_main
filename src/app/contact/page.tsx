import type { Metadata } from "next";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "Contact The Original TUTORS | NDA & Defence Coaching, Meerut",
  description: "Book a free counselling session at The Original TUTORS, Meerut. Call +91 98370 99547, WhatsApp us, or visit BACCHA Park, Shiv Chowk — Mon–Sat, 8 AM to 7 PM.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return <ContactClient />;
}

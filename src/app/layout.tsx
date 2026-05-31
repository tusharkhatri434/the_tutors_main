import type { Metadata } from "next";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import PageTransition from "@/components/layout/PageTransition";
import "@/index.css";

export const metadata: Metadata = {
  title: "The Original TUTORS — NDA, CDS & AFCAT Coaching Meerut",
  description: "Meerut's disciplined defence coaching for NDA, CDS, AFCAT & CAPF. 500+ selections and a 98% success rate at The Original TUTORS.",
  keywords: "NDA coaching in Meerut, CDS coaching in Meerut, defence coaching institute in Meerut, AFCAT coaching India, Sainik School coaching, RIMC preparation, best defence coaching Meerut",
  authors: [{ name: "The Original TUTORS" }],
  metadataBase: new URL("https://theoriginaltutors.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: "The Original TUTORS",
    title: "The Original TUTORS — NDA, CDS & AFCAT Coaching Meerut",
    description: "Meerut's disciplined defence coaching for NDA, CDS, AFCAT & CAPF. 500+ selections and a 98% success rate at The Original TUTORS.",
    images: [
      {
        url: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/2cddcf61-690a-4bbe-9ada-8bb383ab517f/id-preview-860b226a--509521eb-cc9e-45c4-a271-828a030763f3.lovable.app-1775393652501.png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Original TUTORS — NDA, CDS & AFCAT Coaching Meerut",
    description: "Meerut's disciplined defence coaching for NDA, CDS, AFCAT & CAPF. 500+ selections and a 98% success rate at The Original TUTORS.",
    images: ["https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/2cddcf61-690a-4bbe-9ada-8bb383ab517f/id-preview-860b226a--509521eb-cc9e-45c4-a271-828a030763f3.lovable.app-1775393652501.png"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  "name": "The Original TUTORS",
  "description": "Premier defence coaching institute in Meerut offering NDA, CDS, AFCAT, CAPF, Sainik School, RMS, RIMC preparation.",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "BACCHA Park, Shiv Chowk, Krishna Complex, First Floor",
    "addressLocality": "Meerut",
    "addressRegion": "Uttar Pradesh",
    "addressCountry": "IN"
  },
  "telephone": "+919837099547",
  "email": "theoriginaltutors@gmail.com",
  "url": "https://theoriginaltutors.com",
  "openingHours": "Mo-Sa 08:00-19:00"
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased font-sans bg-background text-foreground">
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-1">
              <PageTransition>{children}</PageTransition>
            </main>
            <Footer />
          </div>
          <FloatingButtons />
        </TooltipProvider>
      </body>
    </html>
  );
}

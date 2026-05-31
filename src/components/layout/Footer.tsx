import Link from "next/link";
import { MapPin, Mail, Phone, Clock, Facebook, Instagram, Youtube, ChevronRight, ArrowRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";
import { getImageSrc } from "@/lib/utils";

const quickLinks = [
  { name: "About Us", path: "/about" },
  { name: "Our Courses", path: "/courses" },
  { name: "Daily Updates", path: "/blog" },
  { name: "Contact Us", path: "/contact" },
];

const courses = [
  { name: "NDA Coaching", path: "/courses" },
  { name: "CDS Preparation", path: "/courses" },
  { name: "AFCAT Training", path: "/courses" },
  { name: "SSB Interview", path: "/courses" },
];

const Footer = () => {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      {/* Pre-footer CTA */}
      <div className="bg-primary">
        <div className="container mx-auto container-padding py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-2xl md:text-3xl font-bold text-primary-foreground">
                Ready to Start Your Defence Journey?
              </h3>
              <p className="text-primary-foreground/70 mt-2 font-sans">Join 500+ successful aspirants. Limited seats available.</p>
            </div>
            <div className="flex gap-3">
              <Button asChild size="lg" className="btn-shine bg-primary hover:bg-military-green-light text-primary-foreground font-bold">
                <Link href="/contact">
                  Book Free Demo
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" className="font-bold" style={{ background: '#25D366', color: 'white' }}>
                <a href="https://wa.me/919837099547" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="h-1 military-stripe" />
      <div className="container mx-auto container-padding py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <img src={getImageSrc(logo)} alt="The Original TUTORS" className="h-16 w-auto brightness-110" />
            </Link>
            <p className="text-secondary-foreground/70 text-sm leading-relaxed mb-6 font-sans">
              India's most disciplined defence coaching institute. Shaping future officers 
              with structured training, personal mentorship, and proven results.
            </p>
            <div className="flex gap-3">
              {[Facebook, Instagram, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full bg-secondary-foreground/10 flex items-center justify-center hover:bg-primary transition-colors"
                  aria-label={["Facebook", "Instagram", "YouTube"][i]}
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-6 text-primary-foreground">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link href={link.path} className="flex items-center gap-2 text-secondary-foreground/70 hover:text-secondary-foreground transition-colors text-sm font-sans">
                     <ChevronRight className="h-4 w-4 text-military-green-light" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-6 text-primary-foreground">Our Courses</h4>
            <ul className="space-y-3">
              {courses.map((course) => (
                <li key={course.name}>
                  <Link href={course.path} className="flex items-center gap-2 text-secondary-foreground/70 hover:text-secondary-foreground transition-colors text-sm font-sans">
                    <ChevronRight className="h-4 w-4 text-military-green-light" />
                    {course.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-6 text-primary-foreground">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-secondary-foreground/70 text-sm font-sans">
                <MapPin className="h-5 w-5 flex-shrink-0 mt-0.5 text-military-green-light" />
                <span>BACCHA Park, Shiv Chowk, Krishna Complex, First Floor, Meerut</span>
              </li>
              <li>
                <a href="mailto:theoriginaltutors@gmail.com" className="flex items-center gap-3 text-secondary-foreground/70 hover:text-secondary-foreground transition-colors text-sm font-sans">
                  <Mail className="h-5 w-5 flex-shrink-0 text-military-green-light" />
                  theoriginaltutors@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:+919837099547" className="flex items-center gap-3 text-secondary-foreground/70 hover:text-secondary-foreground transition-colors text-sm font-sans">
                  <Phone className="h-5 w-5 flex-shrink-0 text-military-green-light" />
                  +91 9837099547
                </a>
              </li>
              <li className="flex items-center gap-3 text-secondary-foreground/70 text-sm font-sans">
                <Clock className="h-5 w-5 flex-shrink-0 text-military-green-light" />
                Mon – Sat | 8:00 AM – 7:00 PM
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-secondary-foreground/10">
        <div className="container mx-auto container-padding py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-secondary-foreground/60 font-sans">
            <p>© {new Date().getFullYear()} The Original TUTORS. All rights reserved.</p>
            <p>Best NDA Coaching in Meerut | CDS Coaching | Defence Coaching Institute</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

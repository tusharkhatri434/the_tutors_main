"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, MessageCircle } from "lucide-react";
import logo from "@/assets/logo.png";
import { getImageSrc } from "@/lib/utils";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Our Courses", path: "/courses" },
  { name: "Daily Updates", path: "/blog" },
  { name: "Contact Us", path: "/contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 w-full transition-all duration-300 ${
      scrolled 
        ? "bg-secondary/95 backdrop-blur-md shadow-lg border-b border-secondary-foreground/5" 
        : "bg-secondary border-b border-secondary-foreground/10"
    }`}>
      <nav className="container mx-auto container-padding">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <img src={getImageSrc(logo)} alt="The Original TUTORS" className="h-12 w-auto" />
            <div className="hidden sm:block">
              <span className="font-display text-sm font-bold text-secondary-foreground leading-tight block tracking-wider">
                THE ORIGINAL
              </span>
               <span className="font-display text-lg font-bold leading-tight block tracking-widest text-primary-foreground">
                 TUTORS
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                className={`nav-link-underline font-medium text-sm tracking-wide transition-colors font-sans ${
                   isActive(link.path)
                     ? "text-military-green-light"
                    : "text-secondary-foreground/70 hover:text-secondary-foreground"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Action Icons */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="https://wa.me/919837099547"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full flex items-center justify-center hover:scale-110 transition-transform"
              style={{ background: '#25D366', color: 'white' }}
              aria-label="WhatsApp"
            >
              <MessageCircle className="h-4 w-4" />
            </a>
            <a
              href="tel:+919837099547"
               className="w-9 h-9 rounded-full flex items-center justify-center hover:scale-110 transition-transform bg-secondary-foreground/20"
               aria-label="Call Us"
             >
              <Phone className="h-4 w-4 text-white" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href="https://wa.me/919837099547"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{ background: '#25D366', color: 'white' }}
              aria-label="WhatsApp"
            >
              <MessageCircle className="h-3.5 w-3.5" />
            </a>
            <a
              href="tel:+919837099547"
              className="w-8 h-8 rounded-full flex items-center justify-center bg-secondary-foreground/20"
              aria-label="Call Us"
            >
              <Phone className="h-3.5 w-3.5 text-white" />
            </a>
            <button
              className="p-2 text-secondary-foreground"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden py-4 border-t border-secondary-foreground/10 animate-fade-in">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  href={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`py-2 font-medium text-base transition-colors font-sans ${
                   isActive(link.path)
                     ? "text-military-green-light"
                      : "text-secondary-foreground/70 hover:text-secondary-foreground"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;

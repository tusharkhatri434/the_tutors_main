import { useState } from "react";
import { MapPin, Mail, Phone, Clock, Send, MessageCircle, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/SEO";
import useScrollAnimation from "@/hooks/useScrollAnimation";
import heroBanner from "@/assets/contact-hero.jpg";

const examOptions = ["NDA", "CDS", "AFCAT", "Airforce X & Y", "CAPF", "CUET", "Sainik School", "RMS", "RIMC", "SSB Interview", "Other"];

const Contact = () => {
  useScrollAnimation();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({ name: "", phone: "", email: "", exam: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleExamChange = (value: string) => {
    setFormData((prev) => ({ ...prev, exam: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    toast({ title: "Request Submitted!", description: "Our counselors will contact you within 24 hours." });
    setFormData({ name: "", phone: "", email: "", exam: "", message: "" });
    setIsSubmitting(false);
  };

  return (
    <Layout>
      <SEO
        title="Contact The Original TUTORS | NDA & Defence Coaching, Meerut"
        description="Book a free counselling session at The Original TUTORS, Meerut. Call +91 98370 99547, WhatsApp us, or visit BACCHA Park, Shiv Chowk — Mon–Sat, 8 AM to 7 PM."
        canonical="/contact"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Contact The Original TUTORS",
          url: "/contact",
        }}
      />
      {/* Hero */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBanner} alt="Contact The Original TUTORS defence coaching Meerut" className="w-full h-full object-cover" width={1920} height={1080} />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/95 via-secondary/85 to-secondary/60" />
        </div>
        <div className="container mx-auto container-padding relative z-10">
          <div className="max-w-3xl">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
              Contact Us
            </h1>
            <div className="w-20 h-1 bg-brand-yellow mb-6" />
            <p className="text-xl text-primary-foreground/80 leading-relaxed font-sans">
              Get in touch — we're here to guide you at every step.
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary via-brand-yellow to-brand-orange" />
      </section>

      {/* Contact Content */}
      <section className="section-padding">
        <div className="container mx-auto container-padding">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="animate-on-scroll">
              <h2 className="font-display text-2xl font-bold text-foreground mb-8">
                Reach Out to Us
              </h2>

              <div className="space-y-3">
                {[
                  { icon: MapPin, title: "Address", content: "BACCHA Park, Shiv Chowk, Krishna Complex, First Floor, Meerut", isLink: false },
                  { icon: Mail, title: "Email", content: "theoriginaltutors@gmail.com", href: "mailto:theoriginaltutors@gmail.com", isLink: true },
                  { icon: Phone, title: "Phone", content: "+91 9837099547 / +91 9837099485", href: "tel:+919837099547", isLink: true },
                  { icon: Clock, title: "Working Hours", content: "Monday – Saturday | 8:00 AM – 7:00 PM", isLink: false },
                ].map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={index}
                      className="group relative flex items-start gap-3 p-4 rounded-xl bg-background border border-border/70 shadow-sm hover:shadow-md hover:border-primary/50 hover:-translate-y-0.5 transition-all duration-300 overflow-hidden"
                    >
                      <div className="absolute top-0 bottom-0 left-0 w-1 bg-gradient-to-b from-primary to-military-green-dark opacity-60 group-hover:opacity-100 transition-opacity" />
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-military-green-dark flex items-center justify-center flex-shrink-0 shadow-md group-hover:scale-110 transition-transform">
                        <Icon className="h-5 w-5 text-primary-foreground" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-foreground mb-0.5 font-display text-sm">{item.title}</h3>
                        {item.isLink ? (
                          <a href={item.href} className="text-muted-foreground hover:text-primary transition-colors text-sm font-sans break-words">{item.content}</a>
                        ) : (
                          <p className="text-muted-foreground text-sm font-sans">{item.content}</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* WhatsApp CTA */}
              <div className="mt-6 p-5 rounded-xl bg-secondary text-secondary-foreground border border-primary-foreground/10 shadow-md relative overflow-hidden">
                <div className="absolute top-0 bottom-0 left-0 w-1 bg-gradient-to-b from-primary to-military-green-light opacity-80" />
                <h3 className="font-display text-base font-bold mb-2 text-primary-foreground">Quick Connect via WhatsApp</h3>
                <p className="text-secondary-foreground/70 text-sm mb-3 font-sans">
                  Get instant responses to your queries. Our team is available on WhatsApp.
                </p>
                <Button asChild size="sm" className="font-bold" style={{ background: '#25D366', color: 'white' }}>
                  <a href="https://wa.me/919837099547" target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="mr-2 h-4 w-4" />
                    Chat on WhatsApp
                  </a>
                </Button>
              </div>

              {/* Map placeholder */}
              <div className="mt-6 rounded-xl overflow-hidden border border-border/70 shadow-sm">
                <div className="aspect-[16/9] bg-muted flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="h-10 w-10 text-primary mx-auto mb-2" />
                    <p className="text-muted-foreground text-sm font-sans">Meerut, Uttar Pradesh</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="relative bg-background rounded-xl p-6 md:p-7 border border-border/70 shadow-md animate-on-scroll overflow-hidden">
              <div className="absolute top-0 bottom-0 left-0 w-1 bg-gradient-to-b from-primary to-military-green-dark opacity-70" />
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold mb-3 urgency-blink">
                <Zap className="h-3 w-3" />
                Limited Seats — Book Your Free Demo
              </div>
              <h2 className="font-display text-xl md:text-2xl font-bold text-foreground mb-1.5">Request Free Counselling</h2>
              <p className="text-muted-foreground mb-6 font-sans text-sm">Fill out the form below and our counselors will reach out within 24 hours.</p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="font-sans">Full Name *</Label>
                    <Input id="name" name="name" value={formData.name} onChange={handleChange} placeholder="Enter your name" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="font-sans">Phone Number *</Label>
                    <Input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleChange} placeholder="Enter your phone" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="font-sans">Email Address *</Label>
                  <Input id="email" name="email" type="email" value={formData.email} onChange={handleChange} placeholder="Enter your email" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="exam" className="font-sans">Exam Interested In *</Label>
                  <Select value={formData.exam} onValueChange={handleExamChange} required>
                    <SelectTrigger><SelectValue placeholder="Select an exam" /></SelectTrigger>
                    <SelectContent>
                      {examOptions.map((exam) => (<SelectItem key={exam} value={exam}>{exam}</SelectItem>))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message" className="font-sans">Your Message</Label>
                  <Textarea id="message" name="message" value={formData.message} onChange={handleChange} placeholder="Tell us about your preparation goals..." rows={4} />
                </div>
                <Button type="submit" size="lg" className="w-full btn-shine btn-glow bg-brand-yellow hover:bg-brand-yellow-light text-secondary font-bold text-lg h-14" disabled={isSubmitting}>
                  {isSubmitting ? (<><span className="animate-spin mr-2">⏳</span>Submitting...</>) : (<>Book Free Demo<Send className="ml-2 h-5 w-5" /></>)}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;

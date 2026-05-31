"use client";

import { BookOpen, MessageCircle } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import type { CourseSyllabus } from "@/data/syllabus";

interface SyllabusModalProps {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  courseName: string;
  syllabus: CourseSyllabus;
  whatsappUrl?: string;
}

const SyllabusModal = ({ open, onOpenChange, courseName, syllabus, whatsappUrl = "https://wa.me/919837099547" }: SyllabusModalProps) => {
  const enquiryUrl = `${whatsappUrl}?text=${encodeURIComponent(`Hi, I'd like to enquire about the ${courseName} course.`)}`;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100vw-2rem)] sm:w-full max-w-3xl p-0 gap-0 rounded-2xl border-border shadow-2xl overflow-hidden">
        <DialogHeader className="px-6 sm:px-8 pt-6 pb-4 border-b border-border bg-background">
          <DialogTitle className="font-display text-2xl sm:text-3xl font-bold text-foreground flex items-center gap-3">
            <span className="inline-flex items-center justify-center h-10 w-10 rounded-xl bg-primary/10 text-primary">
              <BookOpen className="h-5 w-5" />
            </span>
            {courseName} Syllabus
          </DialogTitle>
          {syllabus.overview && (
            <p className="text-sm text-muted-foreground font-sans mt-2 leading-relaxed">{syllabus.overview}</p>
          )}
        </DialogHeader>

        <ScrollArea className="max-h-[60vh] sm:max-h-[65vh]">
          <div className="px-6 sm:px-8 py-6 space-y-6">
            {syllabus.scheme && syllabus.scheme.length > 0 && (
              <div className="bg-accent/40 rounded-xl p-4 border border-border">
                <p className="font-display text-sm font-bold text-foreground mb-3 uppercase tracking-wide">Examination Scheme</p>
                <div className="grid sm:grid-cols-2 gap-2">
                  {syllabus.scheme.map((s, i) => (
                    <div key={i} className="flex items-start justify-between gap-3 text-sm">
                      <span className="text-muted-foreground font-sans">{s.label}</span>
                      <span className="font-semibold text-foreground font-sans text-right">{s.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {syllabus.sections.map((section, i) => (
              <div key={i} className="space-y-3">
                <h3 className="font-display text-lg font-bold text-primary border-l-4 border-primary pl-3">
                  {section.heading}
                </h3>
                {section.intro && (
                  <p className="text-sm text-muted-foreground font-sans">{section.intro}</p>
                )}
                {section.items && (
                  <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-1.5 pl-1">
                    {section.items.map((it, j) => (
                      <li key={j} className="text-sm text-foreground font-sans flex items-start gap-2">
                        <span className="text-primary mt-1.5 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                        {it}
                      </li>
                    ))}
                  </ul>
                )}
                {section.subsections && (
                  <div className="space-y-4">
                    {section.subsections.map((sub, j) => (
                      <div key={j}>
                        <p className="font-display text-sm font-semibold text-foreground mb-2">{sub.subtitle}</p>
                        <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-1.5 pl-1">
                          {sub.items.map((it, k) => (
                            <li key={k} className="text-sm text-muted-foreground font-sans flex items-start gap-2">
                              <span className="text-primary/60 mt-1.5 h-1.5 w-1.5 rounded-full bg-primary/60 flex-shrink-0" />
                              {it}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </ScrollArea>

        <div className="px-6 sm:px-8 py-4 border-t border-border bg-muted/30 flex flex-col sm:flex-row gap-3 sm:justify-end">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            className="font-semibold"
          >
            Close
          </Button>
          <Button
            asChild
            className="font-semibold text-white shadow-md hover:scale-[1.02] transition-transform"
            style={{ backgroundColor: "#25D366" }}
          >
            <a href={enquiryUrl} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="mr-2 h-4 w-4" />
              Enquire Now
            </a>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SyllabusModal;

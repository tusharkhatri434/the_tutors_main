"use client";

import { useState } from "react";
import { ChevronDown, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";

interface SyllabusSection {
  title: string;
  items: (string | { subtitle: string; items: string[] })[];
}

interface SyllabusDropdownProps {
  sections: SyllabusSection[];
}

const SyllabusDropdown = ({ sections }: SyllabusDropdownProps) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="mt-3">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold bg-primary text-primary-foreground hover:bg-background hover:text-foreground border border-primary hover:border-foreground transition-all duration-300"
      >
        <span className="flex items-center gap-1.5">
          <BookOpen className="h-3.5 w-3.5" />
          View Syllabus
        </span>
        <ChevronDown className={cn("h-3.5 w-3.5 transition-transform duration-300", open && "rotate-180")} />
      </button>

      <div
        className={cn(
          "grid transition-all duration-300 ease-in-out",
          open ? "grid-rows-[1fr] opacity-100 mt-3" : "grid-rows-[0fr] opacity-0"
        )}
      >
        <div className="overflow-hidden">
          <div className="bg-muted/50 rounded-lg p-3 space-y-3 border border-border">
            <p className="text-xs font-display font-bold text-foreground">Syllabus Overview</p>
            {sections.map((section, i) => (
              <div key={i}>
                <p className="text-[11px] font-semibold text-primary mb-1 font-display">{section.title}</p>
                <ul className="space-y-0.5">
                  {section.items.map((item, j) => {
                    if (typeof item === "string") {
                      return (
                        <li key={j} className="text-[11px] text-muted-foreground pl-2 flex items-start gap-1.5 font-sans">
                          <span className="text-primary/60 mt-0.5">•</span>
                          {item}
                        </li>
                      );
                    }
                    return (
                      <li key={j} className="pl-2">
                        <p className="text-[11px] font-medium text-foreground/80 font-sans">{item.subtitle}</p>
                        <ul className="pl-3 space-y-0.5 mt-0.5">
                          {item.items.map((sub, k) => (
                            <li key={k} className="text-[10px] text-muted-foreground flex items-start gap-1 font-sans">
                              <span className="text-primary/40 mt-0.5">–</span>
                              {sub}
                            </li>
                          ))}
                        </ul>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SyllabusDropdown;

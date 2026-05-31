"use client";

import { useState } from "react";
import { ChevronDown, CheckCircle, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface EligibilityCalculatorProps {
  minAge: number;
  maxAge: number;
}

const EligibilityCalculator = ({ minAge, maxAge }: EligibilityCalculatorProps) => {
  const [open, setOpen] = useState(false);
  const [dob, setDob] = useState("");
  const [result, setResult] = useState<null | { eligible: boolean; age: string }>(null);

  const calculateAge = (dobStr: string) => {
    const birth = new Date(dobStr);
    if (isNaN(birth.getTime())) return;
    const now = new Date();
    const exactAge = (now.getTime() - birth.getTime()) / (365.25 * 24 * 60 * 60 * 1000);
    const eligible = exactAge >= minAge && exactAge <= maxAge;
    setResult({ eligible, age: exactAge.toFixed(1) });
  };

  return (
    <div className="mt-2">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold bg-primary text-primary-foreground hover:bg-background hover:text-foreground border border-primary hover:border-foreground transition-all duration-300"
      >
        <span className="flex items-center gap-1.5">
          <CheckCircle className="h-3.5 w-3.5" />
          Check Eligibility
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
          <div className="bg-muted/50 rounded-lg p-3 border border-border space-y-2">
            <p className="text-[11px] font-display font-bold text-foreground">
              Age Range: {minAge} – {maxAge} years
            </p>
            <div>
              <label className="text-[11px] text-muted-foreground font-sans block mb-1">Enter your Date of Birth</label>
              <input
                type="date"
                value={dob}
                onChange={(e) => {
                  setDob(e.target.value);
                  if (e.target.value) calculateAge(e.target.value);
                  else setResult(null);
                }}
                className="w-full text-xs px-2.5 py-1.5 rounded-md border border-input bg-background text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
              />
            </div>
            {result && (
              <div className={cn(
                "flex items-center gap-2 p-2 rounded-md text-xs font-semibold font-sans",
                result.eligible
                  ? "bg-primary/10 text-primary border border-primary/30"
                  : "bg-destructive/10 text-destructive border border-destructive/30"
              )}>
                {result.eligible ? (
                  <CheckCircle className="h-4 w-4" />
                ) : (
                  <XCircle className="h-4 w-4" />
                )}
                <span>
                  Your age: {result.age} yrs — {result.eligible ? "You are eligible! ✓" : "You are not eligible"}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EligibilityCalculator;

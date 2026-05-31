import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface PremiumCardProps {
  icon?: LucideIcon;
  badge?: string;
  title: string;
  description?: string;
  value?: string;
  index?: number;
  variant?: "light" | "dark";
  styleVariant?: "accent" | "elevated";
  className?: string;
  iconClassName?: string;
  children?: React.ReactNode;
}

/**
 * Unified premium card.
 * - styleVariant "accent" (default): left vertical accent bar, content left-aligned.
 * - styleVariant "elevated": top gradient bar, centered icon halo, centered text.
 */
const PremiumCard = ({
  icon: Icon,
  badge,
  title,
  description,
  value,
  index = 0,
  variant = "light",
  styleVariant = "accent",
  className,
  iconClassName,
  children,
}: PremiumCardProps) => {
  const isDark = variant === "dark";
  const isElevated = styleVariant === "elevated";

  return (
    <div
      className={cn(
        "group relative rounded-2xl overflow-hidden animate-on-scroll",
        "transition-all duration-500 ease-out",
        "hover:-translate-y-1.5 hover:shadow-2xl",
        isElevated ? "p-7 md:p-8 text-center" : "p-5 md:p-6",
        isDark
          ? "bg-secondary/50 backdrop-blur-md border border-primary-foreground/10 hover:border-primary-foreground/30"
          : "bg-background border border-border/70 shadow-sm hover:border-primary/50",
        className,
      )}
      style={{ transitionDelay: `${(index % 4) * 0.07}s` }}
    >
      {/* Accent decoration */}
      {isElevated ? (
        <>
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-military-green-light to-primary opacity-80 group-hover:opacity-100 transition-opacity" />
          <div className="absolute -bottom-16 -right-16 w-40 h-40 rounded-full bg-primary/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        </>
      ) : (
        <>
          <div className="absolute top-0 bottom-0 left-0 w-1 bg-gradient-to-b from-primary to-military-green-dark opacity-60 group-hover:opacity-100 transition-opacity" />
          <div className="absolute -top-10 -right-10 w-28 h-28 rounded-full bg-primary/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </>
      )}

      <div className="relative z-10">
        {badge && (
          <div
            className={cn(
              "inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-military-green-dark text-primary-foreground font-display text-lg font-bold mb-4 shadow-md group-hover:scale-110 transition-transform duration-300",
              isElevated && "mx-auto",
            )}
          >
            {badge}
          </div>
        )}

        {Icon && !badge && (
          <div
            className={cn(
              "inline-flex items-center justify-center mb-4 shadow-md group-hover:scale-110 transition-transform duration-300",
              isElevated
                ? "w-16 h-16 rounded-full bg-gradient-to-br from-primary/15 to-military-green-dark/15 ring-1 ring-primary/30 mx-auto"
                : "w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-military-green-dark",
              iconClassName,
            )}
          >
            <Icon
              className={cn(
                isElevated ? "h-7 w-7 text-primary" : "h-6 w-6 text-primary-foreground",
              )}
            />
          </div>
        )}

        {value && (
          <div
            className={cn(
              "font-display text-3xl md:text-4xl font-bold mb-1.5 stat-3d",
              isDark ? "text-primary-foreground" : "text-foreground",
            )}
          >
            {value}
          </div>
        )}

        <h3
          className={cn(
            "font-display font-bold mb-2 leading-snug",
            isElevated ? "text-lg md:text-xl" : "text-base md:text-lg",
            isDark ? "text-primary-foreground" : "text-foreground",
          )}
        >
          {title}
        </h3>

        {isElevated && (
          <div className="mx-auto mb-3 h-px w-10 bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
        )}

        {description && (
          <p
            className={cn(
              "text-sm font-sans leading-relaxed",
              isDark ? "text-primary-foreground/70" : "text-muted-foreground",
            )}
          >
            {description}
          </p>
        )}

        {children}
      </div>
    </div>
  );
};

export default PremiumCard;

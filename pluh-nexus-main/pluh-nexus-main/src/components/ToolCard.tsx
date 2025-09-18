import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Badge } from "./Badge";
import { LinkItem } from "./LinkItem";
import { cn } from "@/lib/utils";

interface Link {
  href: string;
  label: string;
  featured?: boolean;
}

interface ToolCardProps {
  title: string;
  badgeText: string;
  badgeVariant: "bypass" | "safety" | "free" | "anime" | "cracks" | "scripts";
  links: Link[];
  delay?: number;
}

export function ToolCard({ title, badgeText, badgeVariant, links, delay = 0 }: ToolCardProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div 
      className={cn(
        "glass-card rounded-2xl overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-glow group",
        "opacity-0 animate-[fadeIn_0.6s_ease-out_forwards]"
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Shimmer effect on card */}
      <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/5 to-transparent" />
      
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-6 text-left hover:bg-white/[0.03] transition-colors duration-200 flex items-center justify-between"
      >
        <div>
          <Badge variant={badgeVariant} className="mb-3">
            {badgeText}
          </Badge>
          <h3 className="text-xl font-semibold group-hover:gradient-text transition-all duration-300">
            {title}
          </h3>
        </div>
        <ChevronDown 
          className={cn(
            "w-5 h-5 text-muted-foreground transition-all duration-300 group-hover:text-primary",
            isOpen && "rotate-180"
          )}
        />
      </button>

      <div 
        className={cn(
          "overflow-hidden transition-all duration-400",
          isOpen ? "max-h-96" : "max-h-0"
        )}
      >
        <div className="px-6 pb-6 space-y-2">
          {links.map((link, index) => (
            <LinkItem key={index} href={link.href} featured={link.featured}>
              {link.label}
            </LinkItem>
          ))}
        </div>
      </div>
    </div>
  );
}
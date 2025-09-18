import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant: "bypass" | "safety" | "free" | "anime" | "cracks" | "scripts";
  className?: string;
}

const badgeVariants = {
  bypass: "bg-badge-bypass/15 text-badge-bypass border-badge-bypass/20",
  safety: "bg-badge-safety/15 text-badge-safety border-badge-safety/20",
  free: "bg-badge-free/15 text-badge-free border-badge-free/20",
  anime: "bg-badge-anime/15 text-badge-anime border-badge-anime/20",
  cracks: "bg-badge-cracks/15 text-badge-cracks border-badge-cracks/20",
  scripts: "bg-badge-scripts/15 text-badge-scripts border-badge-scripts/20",
};

export function Badge({ children, variant, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-block text-xs font-medium px-3 py-1.5 rounded-full backdrop-blur-sm border",
        badgeVariants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
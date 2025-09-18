import { ExternalLink } from "lucide-react";

interface LinkItemProps {
  href: string;
  children: React.ReactNode;
  featured?: boolean;
}

export function LinkItem({ href, children, featured = false }: LinkItemProps) {
  return (
    <div className="group relative overflow-hidden rounded-lg bg-white/[0.02] border border-white/5 p-3 transition-all duration-300 hover:bg-primary/10 hover:border-primary/30 hover:translate-x-2">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 text-foreground group-hover:text-primary transition-colors"
      >
        <span className="flex-1">{children}</span>
        {featured && (
          <span className="text-yellow-400 animate-glow">⭐</span>
        )}
        <ExternalLink className="w-4 h-4 opacity-60 group-hover:opacity-100 transition-opacity" />
      </a>
      
      {/* Shimmer effect on hover */}
      <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/5 to-transparent" />
    </div>
  );
}
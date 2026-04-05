import React from 'react';
import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-border/50 py-[var(--vr-2)]">
      <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="text-sm text-muted-foreground font-body font-light">
          &copy; {new Date().getFullYear()} Gen Bosrydhek
        </p>
        <p className="text-xs text-muted-foreground/40 font-mono flex items-center gap-1.5">
          Built with vibes from Cornwall
          <Heart className="w-3 h-3 text-primary/40" />
        </p>
      </div>
    </footer>
  );
};

export default Footer;

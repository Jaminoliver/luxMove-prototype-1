import { ShieldCheck } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-border/40">
      <div className="container flex flex-col items-center justify-between gap-4 py-10 md:h-24 md:flex-row md:py-0">
        <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
          <ShieldCheck className="h-6 w-6 text-primary" />
          <p className="text-center text-sm leading-loose md:text-left">
            © {new Date().getFullYear()} LuxRide. All rights reserved.
          </p>
        </div>
        <div className="flex items-center space-x-6 text-sm font-medium">
          <Link href="#" className="transition-colors hover:text-foreground/80 text-foreground/60">Privacy Policy</Link>
          <Link href="#" className="transition-colors hover:text-foreground/80 text-foreground/60">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}

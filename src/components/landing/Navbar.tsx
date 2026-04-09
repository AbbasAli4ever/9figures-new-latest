"use client";

import { Button } from "@/components/ui/button";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-[rgba(16,20,26,0.60)] backdrop-blur-[12px]">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-8">
          <span className="text-xl font-bold text-foreground">Pipeline</span>
        </div>
        <div className="hidden md:flex items-center gap-6">
          <a
            href="#"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Services
          </a>
          <a
            href="#"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            How It Works
          </a>
          <a
            href="#"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Pricing
          </a>
          <a
            href="#"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            About
          </a>
        </div>
        <div>
          {" "}
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-6 text-sm font-semibold">
            Get Started
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

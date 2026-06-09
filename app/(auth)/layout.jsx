"use client";

import AnimatedBackground from '@/components/layout/animated-background';

export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 py-12 relative overflow-hidden">
      <AnimatedBackground />
      <div className="absolute top-8 left-8 hidden md:block">
        <a href="/" className="flex items-center gap-2 text-foreground/80 hover:text-foreground transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-left w-4 h-4"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>
          <span className="text-sm font-medium">Back to Home</span>
        </a>
      </div>
      <div className="w-full max-w-md z-10 relative">
        {children}
      </div>
    </div>
  );
}

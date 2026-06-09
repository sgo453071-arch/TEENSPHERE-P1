"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { Menu, X, User, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { data: session, status } = useSession();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Problems", href: "/problems" },
    { name: "Resources", href: "/resources" },
    { name: "About", href: "/about" },
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] px-4 py-4 md:py-5",
        isScrolled 
          ? "bg-white/70 backdrop-blur-xl border-b border-black/[0.04] shadow-soft py-3 md:py-3" 
          : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group active-press">
          <div className="w-8 h-8 rounded-lg bg-foreground flex items-center justify-center text-background font-bold tracking-tighter shadow-sm transition-transform group-hover:scale-105">
            T
          </div>
          <span className="font-bold text-xl tracking-tight text-foreground">TeenSphere</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-1 bg-black/[0.03] p-1 rounded-full border border-black/[0.02]">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className={cn(
                      "text-sm font-medium transition-all duration-300 px-4 py-1.5 rounded-full block",
                      isActive 
                        ? "bg-white text-foreground shadow-sm border border-black/[0.04]" 
                        : "text-muted-foreground hover:text-foreground hover:bg-black/[0.02]"
                    )}
                  >
                    {link.name}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-4">
            {status === "loading" ? (
              <div className="w-24 h-10 bg-slate-100 rounded-full animate-pulse"></div>
            ) : session ? (
              <div className="flex items-center gap-4">
                <Link href="/dashboard" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                  Dashboard
                </Link>
                <div className="relative group">
                  <button className="flex items-center gap-2 active-press outline-none ring-offset-2 ring-primary focus-visible:ring-2 rounded-full">
                    {session.user?.image ? (
                      <img src={session.user.image} alt="Avatar" className="w-9 h-9 rounded-full border border-black/5 shadow-sm" />
                    ) : (
                      <div className="w-9 h-9 rounded-full bg-slate-100 border border-black/5 flex items-center justify-center text-foreground font-bold text-sm shadow-sm">
                        {session.user?.name?.charAt(0) || "U"}
                      </div>
                    )}
                  </button>
                  <div className="absolute right-0 mt-2 w-56 card-pristine opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform origin-top-right translate-y-2 group-hover:translate-y-0">
                    <div className="p-2 flex flex-col gap-1">
                      <div className="px-3 py-2 border-b border-black/5 mb-1">
                        <p className="text-sm font-medium text-foreground truncate">{session.user?.name}</p>
                        <p className="text-xs text-muted-foreground truncate">{session.user?.email}</p>
                      </div>
                      <Link href="/dashboard/profile" className="flex items-center gap-2 px-3 py-2 text-sm rounded-lg hover:bg-slate-50 transition-colors">
                        <User className="w-4 h-4 text-muted-foreground" /> Profile
                      </Link>
                      <button onClick={() => signOut()} className="flex items-center gap-2 px-3 py-2 text-sm rounded-lg hover:bg-red-50 text-destructive transition-colors text-left w-full">
                        <LogOut className="w-4 h-4" /> Log out
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link href="/login" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors px-2">
                  Log in
                </Link>
                <Link href="/signup" className="btn-primary">
                  Sign up
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden p-2 -mr-2 rounded-full hover:bg-slate-100 transition-colors text-foreground active-press"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-slate-100 shadow-hero p-4 animate-slide-down origin-top">
          <ul className="flex flex-col gap-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className={cn(
                      "block px-4 py-3 rounded-xl text-base font-medium transition-colors",
                      isActive ? "bg-slate-50 text-foreground" : "text-muted-foreground"
                    )}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                </li>
              );
            })}
          </ul>
          
          <div className="mt-6 pt-6 border-t border-slate-100 flex flex-col gap-3">
            {session ? (
              <>
                <Link
                  href="/dashboard"
                  className="btn-primary w-full text-center"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Go to Dashboard
                </Link>
                <button
                  onClick={() => {
                    signOut();
                    setMobileMenuOpen(false);
                  }}
                  className="btn-secondary w-full text-center"
                >
                  Log out
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="btn-secondary w-full text-center"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Log in
                </Link>
                <Link
                  href="/signup"
                  className="btn-primary w-full text-center"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Sign up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}

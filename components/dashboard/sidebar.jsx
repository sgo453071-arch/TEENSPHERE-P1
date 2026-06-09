"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { 
  LayoutDashboard, MessageCircle, SmilePlus, 
  Users, BookOpen, Settings, User, Shield, LogOut,
  Globe, ChevronLeft, Menu
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/stores/app-store";

export default function Sidebar() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const { sidebarOpen, toggleSidebar } = useAppStore();

  const navLinks = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "AI Chat", href: "/dashboard/chat", icon: MessageCircle },
    { name: "Mood Tracker", href: "/dashboard/mood-tracker", icon: SmilePlus },
    { name: "Community", href: "/dashboard/community", icon: Users },
  ];

  const secondaryLinks = [
    { name: "Resources", href: "/resources", icon: BookOpen, external: true },
    { name: "Profile", href: "/dashboard/profile", icon: User },
    { name: "Settings", href: "/dashboard/settings", icon: Settings },
  ];

  return (
    <aside
      className={cn(
        "fixed top-0 left-0 z-40 h-screen transition-all duration-300 flex flex-col glass-strong border-r border-white/10 hidden md:flex",
        sidebarOpen ? "w-64" : "w-20"
      )}
    >
      {/* Sidebar Header */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-white/10">
        <Link 
          href="/" 
          className={cn("flex items-center gap-2 overflow-hidden whitespace-nowrap transition-all", !sidebarOpen && "w-0 opacity-0")}
        >
          <div className="bg-gradient-primary p-1.5 rounded-lg text-white">
            <Globe className="w-5 h-5" />
          </div>
          <span className="font-bold text-lg tracking-tight">TeenSphere</span>
        </Link>
        <button 
          onClick={toggleSidebar}
          className="p-1.5 rounded-md hover:bg-white/10 transition-colors ml-auto text-muted-foreground hover:text-foreground"
        >
          {sidebarOpen ? <ChevronLeft className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto py-4 px-3 flex flex-col gap-1 custom-scrollbar">
        {navLinks.map((link) => {
          const isActive = pathname === link.href || pathname.startsWith(link.href + "/");
          return (
            <Link
              key={link.name}
              href={link.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group relative",
                isActive 
                  ? "bg-primary text-white shadow-lg shadow-primary/20" 
                  : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
              )}
              title={!sidebarOpen ? link.name : undefined}
            >
              <link.icon className={cn("w-5 h-5 shrink-0", isActive ? "text-white" : "group-hover:text-primary transition-colors")} />
              <span className={cn("font-medium whitespace-nowrap transition-all", !sidebarOpen && "hidden")}>
                {link.name}
              </span>
              {isActive && !sidebarOpen && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-white rounded-r-full"></div>
              )}
            </Link>
          );
        })}

        <div className="mt-6 mb-2 px-4 uppercase text-xs font-semibold tracking-wider text-muted-foreground/50">
          {sidebarOpen ? "Settings & More" : "•••"}
        </div>

        {secondaryLinks.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.name}
              href={link.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group",
                isActive 
                  ? "bg-white/10 text-foreground border border-white/5" 
                  : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
              )}
              title={!sidebarOpen ? link.name : undefined}
            >
              <link.icon className="w-5 h-5 shrink-0 group-hover:text-foreground transition-colors" />
              <span className={cn("font-medium whitespace-nowrap transition-all", !sidebarOpen && "hidden")}>
                {link.name}
              </span>
            </Link>
          );
        })}

        {session?.user?.role === "admin" && (
          <Link
            href="/admin"
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group mt-2 text-warning hover:bg-warning/10",
              pathname.startsWith("/admin") && "bg-warning/20 border border-warning/30"
            )}
            title={!sidebarOpen ? "Admin Panel" : undefined}
          >
            <Shield className="w-5 h-5 shrink-0" />
            <span className={cn("font-medium whitespace-nowrap transition-all", !sidebarOpen && "hidden")}>
              Admin Panel
            </span>
          </Link>
        )}
      </div>

      {/* User Profile Footer */}
      <div className="p-4 border-t border-white/10">
        <div className={cn("flex items-center gap-3", !sidebarOpen && "justify-center")}>
          {session?.user?.image ? (
             <img src={session.user.image} alt="User" className="w-10 h-10 rounded-full border-2 border-white/10" />
          ) : (
            <div className="w-10 h-10 rounded-full bg-gradient-warm flex items-center justify-center text-white font-bold shrink-0">
              {session?.user?.name?.charAt(0) || "U"}
            </div>
          )}
          
          <div className={cn("flex-1 overflow-hidden transition-all", !sidebarOpen && "hidden")}>
            <div className="font-semibold text-sm truncate">{session?.user?.name || "User"}</div>
            <div className="text-xs text-muted-foreground truncate">{session?.user?.email}</div>
          </div>
          
          <button 
            onClick={() => signOut({ callbackUrl: "/login" })}
            className={cn("p-2 rounded-lg text-muted-foreground hover:bg-destructive/20 hover:text-destructive transition-colors", !sidebarOpen && "hidden")}
            title="Log out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}

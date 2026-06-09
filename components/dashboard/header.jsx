"use client";

import { usePathname } from "next/navigation";
import { Bell, Search } from "lucide-react";
import { useAppStore } from "@/stores/app-store";

export default function Header() {
  const pathname = usePathname();
  const { unreadCount } = useAppStore();

  const getPageTitle = () => {
    if (pathname === "/dashboard") return "Overview";
    if (pathname.includes("/chat")) return "AI Chat Helper";
    if (pathname.includes("/mood-tracker")) return "Mood Tracker";
    if (pathname.includes("/community")) return "Community Feed";
    if (pathname.includes("/profile")) return "Your Profile";
    if (pathname.includes("/settings")) return "Settings";
    if (pathname.includes("/admin")) return "Admin Panel";
    return "Dashboard";
  };

  return (
    <header className="h-16 flex items-center justify-between px-4 md:px-8 border-b border-white/5 glass-light sticky top-0 z-30">
      <div className="flex flex-col">
        <h1 className="text-xl font-bold">{getPageTitle()}</h1>
        <div className="text-xs text-muted-foreground hidden md:block">
          Welcome to your safe space
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative hidden md:block">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-muted-foreground">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            placeholder="Search..."
            className="input-glass pl-9 py-1.5 h-9 w-64 rounded-full text-sm"
          />
        </div>

        <button className="relative p-2 rounded-full hover:bg-white/10 transition-colors">
          <Bell className="w-5 h-5 text-muted-foreground" />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full"></span>
          )}
        </button>
      </div>
    </header>
  );
}

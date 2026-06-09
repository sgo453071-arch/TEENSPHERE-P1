"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, MessageCircle, SmilePlus, Users, User } from "lucide-react";
import { cn } from "@/lib/utils";

export default function MobileNav() {
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", href: "/dashboard", icon: LayoutDashboard },
    { name: "Chat", href: "/dashboard/chat", icon: MessageCircle },
    { name: "Mood", href: "/dashboard/mood-tracker", icon: SmilePlus },
    { name: "Feed", href: "/dashboard/community", icon: Users },
    { name: "Profile", href: "/dashboard/profile", icon: User },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 glass-strong border-t border-white/10 pb-safe">
      <div className="flex justify-around items-center h-16">
        {navLinks.map((link) => {
          const isActive = pathname === link.href || (link.href !== "/dashboard" && pathname.startsWith(link.href));
          
          return (
            <Link
              key={link.name}
              href={link.href}
              className={cn(
                "flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors relative",
                isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {isActive && (
                <div className="absolute top-0 w-8 h-1 bg-primary rounded-b-full"></div>
              )}
              <link.icon className={cn("w-6 h-6", isActive && "animate-bounce-gentle")} />
              <span className="text-[10px] font-medium">{link.name}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import { motion } from "framer-motion";
import { Users, AlertTriangle, ShieldCheck, Database, Search, Trash2, Ban } from "lucide-react";
import AnimatedBackground from "@/components/layout/animated-background";

export default function AdminPage() {
  const { data: session, status } = useSession();
  const [activeTab, setActiveTab] = useState("users");

  // Protect route client-side (middleware handles server-side)
  if (status === "loading") {
    return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full"></div></div>;
  }

  if (status === "unauthenticated" || session?.user?.role !== "admin") {
    redirect("/dashboard");
  }

  // Mock Data
  const mockUsers = [
    { id: "1", name: "Alex J.", email: "alex@example.com", role: "user", status: "active", joined: "2026-05-10" },
    { id: "2", name: "Sarah M.", email: "sarah@example.com", role: "user", status: "active", joined: "2026-05-12" },
    { id: "3", name: "Spam Bot", email: "spam@bot.com", role: "user", status: "banned", joined: "2026-06-01" },
  ];

  const mockReports = [
    { id: "101", target: "Post by Spam Bot", reason: "Inappropriate Content", date: "2026-06-05", status: "pending" },
    { id: "102", target: "Comment by User 404", reason: "Bullying/Harassment", date: "2026-06-06", status: "resolved" },
  ];

  return (
    <div className="min-h-screen bg-background relative p-4 md:p-8 pt-20">
      <AnimatedBackground />
      
      <div className="max-w-6xl mx-auto relative z-10 space-y-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-3">
              <ShieldCheck className="w-8 h-8 text-warning" />
              Admin Dashboard
            </h1>
            <p className="text-muted-foreground mt-1">Manage users, moderate content, and view system health.</p>
          </div>
          <div className="flex items-center gap-2 text-sm font-medium bg-warning/10 text-warning px-4 py-2 rounded-full border border-warning/20">
            System Status: Healthy
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
             { label: "Total Users", val: "1,245", icon: Users, col: "text-blue-400", bg: "bg-blue-400/10" },
             { label: "Active Today", val: "342", icon: Sparkles, col: "text-green-400", bg: "bg-green-400/10" },
             { label: "Pending Reports", val: "12", icon: AlertTriangle, col: "text-red-400", bg: "bg-red-400/10" },
             { label: "Database Load", val: "24%", icon: Database, col: "text-purple-400", bg: "bg-purple-400/10" },
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="card-glass p-5 flex items-center justify-between"
            >
              <div>
                <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                <p className="text-2xl font-bold">{stat.val}</p>
              </div>
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.bg} ${stat.col}`}>
                <stat.icon className="w-6 h-6" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Main Content Area */}
        <div className="card-glass overflow-hidden flex flex-col md:flex-row min-h-[500px]">
          
          {/* Sidebar Tabs */}
          <div className="w-full md:w-64 bg-white/5 border-r border-white/5 p-4 flex flex-col gap-2">
            {[
              { id: "users", label: "User Management", icon: Users },
              { id: "reports", label: "Reports & Moderation", icon: AlertTriangle },
              { id: "content", label: "Seed Content", icon: Database },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors text-left ${activeTab === tab.id ? 'bg-primary text-white' : 'text-muted-foreground hover:bg-white/10 hover:text-foreground'}`}
              >
                <tab.icon className="w-5 h-5" />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="flex-1 p-6">
            
            {activeTab === "users" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold">User Management</h2>
                  <div className="relative">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <input type="text" placeholder="Search email or name..." className="input-glass pl-9 py-1.5 text-sm w-64" />
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="text-xs text-muted-foreground uppercase bg-white/5 border-b border-white/10">
                      <tr>
                        <th className="px-4 py-3">User</th>
                        <th className="px-4 py-3">Role</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-4 py-3">Joined</th>
                        <th className="px-4 py-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mockUsers.map(u => (
                        <tr key={u.id} className="border-b border-white/5 hover:bg-white/5">
                          <td className="px-4 py-3">
                            <div className="font-medium text-foreground">{u.name}</div>
                            <div className="text-xs text-muted-foreground">{u.email}</div>
                          </td>
                          <td className="px-4 py-3">
                            <span className="px-2 py-1 rounded bg-white/10 text-xs">{u.role}</span>
                          </td>
                          <td className="px-4 py-3">
                            <span className={`px-2 py-1 rounded text-xs ${u.status === 'active' ? 'bg-success/20 text-success' : 'bg-destructive/20 text-destructive'}`}>
                              {u.status}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-muted-foreground">{u.joined}</td>
                          <td className="px-4 py-3 text-right">
                            <button className="p-1.5 text-muted-foreground hover:text-warning transition-colors" title="Ban User">
                              <Ban className="w-4 h-4" />
                            </button>
                            <button className="p-1.5 text-muted-foreground hover:text-destructive transition-colors" title="Delete User">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {activeTab === "reports" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                <h2 className="text-xl font-bold mb-6">Moderation Queue</h2>
                <div className="space-y-3">
                  {mockReports.map(r => (
                    <div key={r.id} className="p-4 rounded-xl bg-white/5 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold text-foreground text-sm">{r.reason}</span>
                          <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold ${r.status === 'pending' ? 'bg-warning/20 text-warning' : 'bg-success/20 text-success'}`}>
                            {r.status}
                          </span>
                        </div>
                        <div className="text-xs text-muted-foreground mb-1">Target: {r.target}</div>
                        <div className="text-xs text-muted-foreground/50">Reported on {r.date}</div>
                      </div>
                      <div className="flex gap-2">
                        {r.status === 'pending' && (
                          <button className="px-3 py-1.5 bg-primary/20 text-primary hover:bg-primary/30 rounded-md text-xs font-medium transition-colors">
                            Review
                          </button>
                        )}
                        <button className="px-3 py-1.5 bg-white/10 text-foreground hover:bg-white/20 rounded-md text-xs font-medium transition-colors">
                          Dismiss
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

          </div>
        </div>

      </div>
    </div>
  );
}

// Sparkles icon for stats row
function Sparkles(props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>
  );
}

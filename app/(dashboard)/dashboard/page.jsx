"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { motion } from "framer-motion";
import { 
  MessageCircle, SmilePlus, BookOpen, Users, 
  Flame, Heart, TrendingUp, Calendar as CalendarIcon,
  ChevronRight
} from "lucide-react";
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, AreaChart, Area 
} from "recharts";
import { cn } from "@/lib/utils";

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export default function DashboardHome() {
  const { data: session } = useSession();
  const [moodData, setMoodData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // In a real app, we'd fetch actual data.
    // For now, we'll simulate a fetch with mock data.
    const fetchDashboardData = async () => {
      try {
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 800));
        
        // Mock mood chart data
        const mockChartData = [
          { name: 'Mon', score: 3 },
          { name: 'Tue', score: 4 },
          { name: 'Wed', score: 2 },
          { name: 'Thu', score: 3 },
          { name: 'Fri', score: 5 },
          { name: 'Sat', score: 4 },
          { name: 'Sun', score: 4 },
        ];

        setMoodData({
          streak: 5,
          wellnessScore: 78,
          chartData: mockChartData,
          recentChats: [
            { id: 1, title: "Anxiety about upcoming math test", time: "2 hours ago" },
            { id: 2, title: "Trouble sleeping lately", time: "Yesterday" },
            { id: 3, title: "Argument with Sarah", time: "3 days ago" },
          ],
          communityStats: { posts: 12, likes: 45 }
        });
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (isLoading) {
    return (
      <div className="flex-1 flex flex-col gap-6">
        <div className="w-64 h-10 skeleton mb-4"></div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="h-40 skeleton"></div>
          <div className="h-40 skeleton"></div>
          <div className="h-40 skeleton"></div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          <div className="h-80 skeleton"></div>
          <div className="h-80 skeleton"></div>
        </div>
      </div>
    );
  }

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  };

  return (
    <motion.div 
      initial="hidden" 
      animate="visible" 
      variants={staggerContainer}
      className="flex-1 flex flex-col gap-6 max-w-7xl mx-auto"
    >
      <motion.div variants={fadeUp} className="mb-2">
        <h2 className="text-3xl font-bold">
          {getGreeting()}, <span className="gradient-text">{session?.user?.name?.split(' ')[0] || 'Friend'}</span>!
        </h2>
        <p className="text-muted-foreground mt-1">Here's a snapshot of your wellness journey today.</p>
      </motion.div>

      {/* Top Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Mood Streak */}
        <motion.div variants={fadeUp} className="card-glass p-5 relative overflow-hidden group">
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-orange-500/10 rounded-full blur-xl group-hover:bg-orange-500/20 transition-all"></div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-orange-500/20 flex items-center justify-center text-orange-500">
              <Flame className="w-5 h-5" />
            </div>
            <h3 className="font-semibold">Mood Streak</h3>
          </div>
          <div className="flex items-end gap-2">
            <span className="text-4xl font-bold">{moodData?.streak || 0}</span>
            <span className="text-muted-foreground mb-1">days</span>
          </div>
          <Link href="/dashboard/mood-tracker" className="text-sm text-primary mt-4 flex items-center hover:underline">
            Log today's mood <ChevronRight className="w-4 h-4" />
          </Link>
        </motion.div>

        {/* Wellness Score */}
        <motion.div variants={fadeUp} className="card-glass p-5 relative overflow-hidden group">
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-green-500/10 rounded-full blur-xl group-hover:bg-green-500/20 transition-all"></div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center text-green-500">
              <Heart className="w-5 h-5" />
            </div>
            <h3 className="font-semibold">Wellness Score</h3>
          </div>
          <div className="flex items-end gap-2">
            <span className="text-4xl font-bold text-green-400">{moodData?.wellnessScore || 0}</span>
            <span className="text-muted-foreground mb-1">/100</span>
          </div>
          <div className="w-full bg-white/5 rounded-full h-1.5 mt-4 overflow-hidden">
            <div className="bg-gradient-to-r from-green-500 to-emerald-400 h-full rounded-full" style={{ width: `${moodData?.wellnessScore || 0}%` }}></div>
          </div>
        </motion.div>

        {/* Community Activity */}
        <motion.div variants={fadeUp} className="card-glass p-5 relative overflow-hidden group sm:col-span-2 lg:col-span-2">
           <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-all"></div>
           <div className="flex items-center justify-between mb-2">
             <div className="flex items-center gap-3">
               <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary">
                 <Users className="w-5 h-5" />
               </div>
               <h3 className="font-semibold">Community</h3>
             </div>
             <Link href="/dashboard/community" className="text-sm text-primary hover:underline">View Feed</Link>
           </div>
           
           <div className="grid grid-cols-2 gap-4 mt-4">
              <div className="bg-white/5 rounded-xl p-3 border border-white/5">
                <div className="text-muted-foreground text-xs mb-1">Your Posts</div>
                <div className="text-2xl font-semibold">{moodData?.communityStats?.posts || 0}</div>
              </div>
              <div className="bg-white/5 rounded-xl p-3 border border-white/5">
                <div className="text-muted-foreground text-xs mb-1">Likes Received</div>
                <div className="text-2xl font-semibold flex items-center gap-1">
                  {moodData?.communityStats?.likes || 0} <Heart className="w-3 h-3 text-pink-500 fill-pink-500" />
                </div>
              </div>
           </div>
        </motion.div>
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Col: Chart & Quick Actions (takes 2/3 space on large screens) */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          
          {/* Mood Chart */}
          <motion.div variants={fadeUp} className="card-glass p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-bold flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-accent" /> Weekly Mood Trend
                </h3>
                <p className="text-sm text-muted-foreground">Your emotional landscape over the last 7 days</p>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-accent"></span> Score</span>
              </div>
            </div>
            
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={moodData?.chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#22D3EE" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#22D3EE" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis dataKey="name" stroke="rgba(255,255,255,0.3)" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="rgba(255,255,255,0.3)" fontSize={12} tickLine={false} axisLine={false} domain={[0, 5]} ticks={[1, 2, 3, 4, 5]} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'rgba(30, 41, 59, 0.9)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
                    itemStyle={{ color: '#F8FAFC' }}
                  />
                  <Area type="monotone" dataKey="score" stroke="#22D3EE" strokeWidth={3} fillOpacity={1} fill="url(#colorScore)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Quick Actions Grid */}
          <motion.div variants={fadeUp}>
            <h3 className="text-lg font-bold mb-4 px-1">Quick Actions</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { icon: MessageCircle, label: "New Chat", href: "/dashboard/chat", color: "bg-primary/20 text-primary hover:bg-primary hover:text-white" },
                { icon: SmilePlus, label: "Log Mood", href: "/dashboard/mood-tracker", color: "bg-accent/20 text-accent hover:bg-accent hover:text-black" },
                { icon: Users, label: "Write Post", href: "/dashboard/community", color: "bg-pink-500/20 text-pink-400 hover:bg-pink-500 hover:text-white" },
                { icon: BookOpen, label: "Read Guide", href: "/resources", color: "bg-green-500/20 text-green-400 hover:bg-green-500 hover:text-white" },
              ].map((action, i) => (
                <Link key={i} href={action.href} className="card-glass p-4 flex flex-col items-center justify-center gap-3 hover-lift text-center group">
                  <div className={cn("w-12 h-12 rounded-full flex items-center justify-center transition-colors duration-300", action.color)}>
                    <action.icon className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-medium">{action.label}</span>
                </Link>
              ))}
            </div>
          </motion.div>

        </div>

        {/* Right Col: Recent Activity */}
        <div className="flex flex-col gap-6">
          <motion.div variants={fadeUp} className="card-glass p-6 flex-1 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <MessageCircle className="w-5 h-5 text-primary" /> Recent Chats
              </h3>
              <Link href="/dashboard/chat" className="text-xs text-primary hover:underline">See all</Link>
            </div>

            <div className="flex flex-col gap-4 flex-1">
              {moodData?.recentChats && moodData.recentChats.length > 0 ? (
                moodData.recentChats.map((chat) => (
                  <Link 
                    key={chat.id} 
                    href={`/dashboard/chat/${chat.id}`}
                    className="p-3 rounded-xl bg-white/5 border border-white/5 hover:border-primary/30 hover:bg-white/10 transition-colors group"
                  >
                    <div className="font-medium text-sm text-foreground line-clamp-1 mb-1 group-hover:text-primary transition-colors">
                      "{chat.title}"
                    </div>
                    <div className="text-xs text-muted-foreground">{chat.time}</div>
                  </Link>
                ))
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-4 border border-dashed border-white/10 rounded-xl">
                  <MessageCircle className="w-8 h-8 text-muted-foreground/50 mb-2" />
                  <p className="text-sm text-muted-foreground">No recent conversations.</p>
                  <Link href="/dashboard/chat" className="text-xs text-primary mt-2">Start a chat</Link>
                </div>
              )}
            </div>

            {/* Tip of the day */}
            <div className="mt-6 p-4 rounded-xl bg-gradient-to-br from-secondary/20 to-primary/10 border border-primary/20 relative overflow-hidden">
              <div className="absolute right-0 top-0 w-16 h-16 bg-primary/20 blur-xl"></div>
              <h4 className="text-sm font-bold text-primary mb-1">Tip of the Day 💡</h4>
              <p className="text-xs text-foreground/80 leading-relaxed">
                Taking 3 slow, deep breaths when you feel overwhelmed can actually lower your heart rate and signal your brain to calm down.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

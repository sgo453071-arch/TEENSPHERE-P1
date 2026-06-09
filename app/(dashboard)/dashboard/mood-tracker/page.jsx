"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { SmilePlus, Save, Calendar, TrendingUp, Flame, CalendarDays } from "lucide-react";
import { toast } from "sonner";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { cn } from "@/lib/utils";

const moods = [
  { id: "happy", label: "Happy", emoji: "😀", color: "bg-green-500", textCol: "text-green-500", val: 5 },
  { id: "good", label: "Good", emoji: "😊", color: "bg-emerald-400", textCol: "text-emerald-400", val: 4 },
  { id: "okay", label: "Okay", emoji: "😐", color: "bg-yellow-400", textCol: "text-yellow-400", val: 3 },
  { id: "sad", label: "Sad", emoji: "😔", color: "bg-orange-400", textCol: "text-orange-400", val: 2 },
  { id: "very-sad", label: "Struggling", emoji: "😢", color: "bg-red-500", textCol: "text-red-500", val: 1 },
];

export default function MoodTrackerPage() {
  const [selectedMood, setSelectedMood] = useState(null);
  const [note, setNote] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [stats, setStats] = useState({ streak: 0, entries: 0 });
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    // Mock fetching data on load
    const fetchMoodData = async () => {
      await new Promise(r => setTimeout(r, 600));
      setStats({ streak: 5, entries: 14 });
      setChartData([
        { date: 'Mon', score: 3 },
        { date: 'Tue', score: 4 },
        { date: 'Wed', score: 2 },
        { date: 'Thu', score: 3 },
        { date: 'Fri', score: 5 },
        { date: 'Sat', score: 4 },
        { date: 'Sun', score: 4 },
      ]);
    };
    fetchMoodData();
  }, []);

  const handleSubmit = async () => {
    if (!selectedMood) {
      toast.error("Please select a mood first");
      return;
    }

    setIsSubmitting(true);
    try {
      // API Call mock
      await new Promise(r => setTimeout(r, 1000));
      toast.success("Mood logged successfully!");
      setStats(prev => ({ ...prev, streak: prev.streak + 1, entries: prev.entries + 1 }));
      setNote("");
      setSelectedMood(null);
    } catch (error) {
      toast.error("Failed to log mood");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      
      {/* Top Section: Logging & Streak */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Logger Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="lg:col-span-2 card-glass p-6 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-bl-full blur-2xl"></div>
          
          <h2 className="text-xl font-bold mb-1 flex items-center gap-2">
            <SmilePlus className="w-5 h-5 text-accent" /> How are you feeling today?
          </h2>
          <p className="text-sm text-muted-foreground mb-6">Take a moment to check in with yourself.</p>

          <div className="flex flex-wrap justify-center gap-4 md:gap-6 mb-8 relative z-10">
            {moods.map((mood) => {
              const isSelected = selectedMood === mood.id;
              return (
                <motion.button
                  key={mood.id}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedMood(mood.id)}
                  className={cn(
                    "flex flex-col items-center gap-2 p-3 rounded-2xl transition-all duration-300",
                    isSelected 
                      ? "bg-white/10 ring-2 ring-primary shadow-lg shadow-primary/20" 
                      : "hover:bg-white/5 opacity-70 hover:opacity-100"
                  )}
                >
                  <span className="text-4xl md:text-5xl filter drop-shadow-md">{mood.emoji}</span>
                  <span className={cn("text-xs font-semibold", isSelected ? mood.textCol : "text-muted-foreground")}>
                    {mood.label}
                  </span>
                </motion.button>
              );
            })}
          </div>

          <div className="space-y-3 relative z-10">
            <label className="text-sm font-medium">Add a note (optional)</label>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Why are you feeling this way? What happened today?"
              className="input-glass w-full min-h-[100px] resize-none"
            />
          </div>

          <button
            onClick={handleSubmit}
            disabled={!selectedMood || isSubmitting}
            className="btn-primary w-full py-3 mt-4 flex justify-center items-center gap-2"
          >
            {isSubmitting ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : (
              <><Save className="w-4 h-4" /> Save Entry</>
            )}
          </button>
        </motion.div>

        {/* Stats Col */}
        <div className="space-y-6">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="card-glass p-6 text-center group overflow-hidden relative"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-orange-500/20 to-pink-500/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="w-16 h-16 rounded-full bg-orange-500/20 flex items-center justify-center mx-auto mb-4 text-orange-500 group-hover:scale-110 transition-transform">
              <Flame className="w-8 h-8" />
            </div>
            <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-1">Current Streak</h3>
            <div className="text-4xl font-extrabold gradient-text mb-2">{stats.streak} Days</div>
            <p className="text-xs text-muted-foreground">Keep it up! Consistency is key.</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="card-glass p-6 flex items-center justify-between"
          >
            <div>
              <h3 className="text-sm font-medium text-muted-foreground mb-1">Total Entries</h3>
              <div className="text-2xl font-bold">{stats.entries}</div>
            </div>
            <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center text-primary">
              <CalendarDays className="w-6 h-6" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Section: Charts */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="card-glass p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-bold flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" /> Mood Trends
            </h3>
            <p className="text-sm text-muted-foreground">Your emotional landscape over the last 7 days</p>
          </div>
        </div>
        
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorMood" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="date" stroke="rgba(255,255,255,0.3)" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis 
                stroke="rgba(255,255,255,0.3)" 
                fontSize={12} 
                tickLine={false} 
                axisLine={false} 
                domain={[0, 5]} 
                ticks={[1, 2, 3, 4, 5]}
                tickFormatter={(val) => {
                  const map = { 1: "Struggling", 2: "Sad", 3: "Okay", 4: "Good", 5: "Happy" };
                  return map[val] || "";
                }}
              />
              <Tooltip 
                contentStyle={{ backgroundColor: 'rgba(30, 41, 59, 0.9)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
                itemStyle={{ color: '#F8FAFC' }}
                formatter={(value) => {
                  const mood = moods.find(m => m.val === value);
                  return [mood ? `${mood.emoji} ${mood.label}` : value, "Mood"];
                }}
              />
              <Area 
                type="monotone" 
                dataKey="score" 
                stroke="#8B5CF6" 
                strokeWidth={3} 
                fillOpacity={1} 
                fill="url(#colorMood)" 
                activeDot={{ r: 6, fill: "#8B5CF6", stroke: "#fff", strokeWidth: 2 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

    </div>
  );
}

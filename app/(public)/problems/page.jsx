"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Brain, HeartCrack, Users, BookOpen, Search, ArrowRight, ShieldAlert, Sparkles, Gamepad2, Smartphone, TrendingDown, Target } from "lucide-react";
import { problemsData } from "@/lib/seed-data";
import { cn } from "@/lib/utils";

const iconMap = {
  Brain: Brain,
  TrendingDown: TrendingDown,
  Target: Target,
  Users: Users,
  HeartCrack: HeartCrack,
  BookOpen: BookOpen,
  ShieldAlert: ShieldAlert,
  Gamepad2: Gamepad2,
  Smartphone: Smartphone,
  Sparkles: Sparkles,
};

export default function ProblemsPage() {
  return (
    <div className="w-full min-h-screen py-12 px-4 relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Problem <span className="gradient-text">Explorer</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Whatever you're going through, you're not alone. Select a topic below to learn more about what it is and how to handle it.
          </motion.p>
        </div>

        {/* Search & Filter (Visual only for now) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="max-w-2xl mx-auto mb-12 relative"
        >
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-muted-foreground">
            <Search className="w-5 h-5" />
          </div>
          <input
            type="text"
            placeholder="Search for a feeling or problem..."
            className="input-glass pl-12 py-3 w-full rounded-2xl text-base shadow-xl shadow-black/5"
          />
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
         {problemsData.map((problem, i) => {
            const Icon = iconMap[problem.icon] || Sparkles;
            return (
              <motion.div
                key={problem.slug}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 * (i % 6) }}
              >
                <Link 
                  href={`/problemsData/${problem.slug}`}
                  className="card-glass p-6 block h-full hover-lift group border-t border-white/10"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center shrink-0 border border-white/5 group-hover:bg-primary/20 group-hover:text-primary transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="inline-block px-2 py-0.5 rounded-md bg-white/5 text-[10px] uppercase tracking-wider font-semibold text-muted-foreground mb-2">
                        {problem.category}
                      </div>
                      <h2 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{problem.title}</h2>
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                        {problem.shortDescription}
                      </p>
                      <div className="flex items-center gap-1 text-sm font-medium text-primary">
                        Learn More <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

      </div>
    </div>
  );
}

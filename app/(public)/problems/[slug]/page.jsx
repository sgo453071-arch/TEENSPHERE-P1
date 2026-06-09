import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, ChevronDown } from "lucide-react";
import { problems } from "@/lib/seed-data";
import { cn } from "@/lib/utils";
import AnimatedBackground from "@/components/layout/animated-background";

// We'll use a static array of icons for simplicity since we can't easily dynamically import Lucide icons in a Server Component without mapping
import { Brain, TrendingDown, Target, Users, HeartCrack, BookOpen, ShieldAlert, Gamepad2, Smartphone, Sparkles } from "lucide-react";

const iconMap = {
  Brain, TrendingDown, Target, Users, HeartCrack, BookOpen, ShieldAlert, Gamepad2, Smartphone, Sparkles
};

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const problem = problems.find(p => p.slug === slug);
  if (!problem) return { title: "Not Found" };
  return { title: `${problem.title} | TeenSphere` };
}

export default async function ProblemDetailPage({ params }) {
  const { slug } = await params;
  const problem = problems.find(p => p.slug === slug);

  if (!problem) {
    notFound();
  }

  const Icon = iconMap[problem.icon] || Sparkles;

  return (
    <div className="w-full min-h-screen py-12 px-4 relative">
      <AnimatedBackground />
      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Back Link */}
        <Link href="/problems" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors mb-8 bg-white/5 px-4 py-2 rounded-full border border-white/10 backdrop-blur-md">
          <ArrowLeft className="w-4 h-4" /> Back to Problem Explorer
        </Link>

        {/* Hero Section */}
        <div className="card-glass p-8 md:p-12 mb-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-bl-full blur-3xl pointer-events-none"></div>
          
          <div className="inline-flex px-3 py-1 rounded-md bg-primary/20 text-primary text-xs uppercase tracking-wider font-bold mb-6">
            {problem.category}
          </div>
          
          <div className="flex flex-col md:flex-row gap-6 items-start">
            <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 shadow-xl shadow-black/20">
              <Icon className="w-8 h-8 text-foreground" />
            </div>
            <div>
              <h1 className="text-3xl md:text-5xl font-bold mb-4">{problem.title}</h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl">
                {problem.shortDescription}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Main Content (Left Col) */}
          <div className="md:col-span-2 space-y-8">
            
            {/* Overview */}
            <div className="prose prose-invert max-w-none">
              <h2 className="text-2xl font-bold mb-4">What is {problem.title.toLowerCase()}?</h2>
              {problem.overview.split('\n\n').map((paragraph, i) => (
                <p key={i} className="text-muted-foreground leading-relaxed mb-4">{paragraph}</p>
              ))}
            </div>

            {/* Common Signs */}
            <div className="card-glass p-6 md:p-8 bg-background/40">
              <h2 className="text-2xl font-bold mb-6">Common Signs</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {problem.commonSigns.map((sign, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <span className="text-sm text-foreground/90">{sign}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Tips */}
            <div>
              <h2 className="text-2xl font-bold mb-6">How to Handle It</h2>
              <div className="space-y-4">
                {problem.quickTips.map((tip, i) => (
                  <div key={i} className="card-glass p-5 border-l-4 border-l-primary hover-glow">
                    <h3 className="font-bold text-lg mb-2">{tip.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{tip.content}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Sidebar (Right Col) */}
          <div className="space-y-6">
            
            {/* Daily Habits */}
            <div className="card-glass p-6 sticky top-24">
              <h3 className="text-lg font-bold mb-4 border-b border-white/10 pb-2">Daily Habits</h3>
              <ul className="space-y-4">
                {problem.dailyHabits.map((habit, i) => (
                  <li key={i} className="flex gap-3 text-sm">
                    <div className="w-6 h-6 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0 text-xs font-bold text-muted-foreground">
                      {i + 1}
                    </div>
                    <span className="text-muted-foreground mt-0.5">{habit}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-6 border-t border-white/10">
                <h4 className="font-bold text-sm mb-3">Need to talk?</h4>
                <p className="text-xs text-muted-foreground mb-4">
                  Our AI Chat Helper is available 24/7 to listen without judgment.
                </p>
                <Link href="/login" className="btn-primary w-full text-center text-sm py-2">
                  Chat Now
                </Link>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

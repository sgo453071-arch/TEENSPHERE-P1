"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { resourcesData } from "@/lib/seed-data";
import { 
  MessageCircle, SmilePlus, Users, Sparkles, BookOpen, 
  ShieldCheck, ArrowRight, Activity, BrainCircuit, HeartHandshake, CheckCircle2 
} from "lucide-react";
import { cn } from "@/lib/utils";

// Custom easing for world-class feel
const easing = [0.16, 1, 0.3, 1];

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    }
  }
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: easing } }
};

const scaleUp = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: easing } }
};

export default function LandingPage() {
  return (
    <div className="flex flex-col items-center w-full overflow-hidden">
      
      {/* Hero Section */}
      <section className="w-full min-h-[95vh] flex flex-col items-center justify-center px-4 relative pt-24 pb-12">
        <motion.div 
          initial="hidden" 
          animate="visible" 
          variants={staggerContainer}
          className="text-center max-w-5xl mx-auto z-10 flex flex-col items-center"
        >
          <motion.div variants={fadeUp} className="mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 shadow-soft text-sm font-medium text-foreground">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
              The safe space for your mind
            </div>
          </motion.div>
          
          <motion.h1 variants={fadeUp} className="text-6xl md:text-8xl font-bold tracking-tight mb-8 text-balance leading-[1.1]">
            Navigate your teens with <br className="hidden md:block" />
            <span className="gradient-text-blue">confidence.</span>
          </motion.h1>
          
          <motion.p variants={fadeUp} className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl text-pretty leading-relaxed">
            TeenSphere is a beautifully designed, private space helping you understand your emotions, build better habits, and handle whatever life throws at you.
          </motion.p>
          
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            <Link href="/signup" className="btn-gradient w-full sm:w-auto text-lg px-8 py-4 flex items-center justify-center gap-2 group">
              Start your journey <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="/problems" className="btn-secondary w-full sm:w-auto text-lg px-8 py-4">
              Explore resources
            </Link>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-16 flex items-center gap-4 text-sm font-medium text-muted-foreground">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className={`w-8 h-8 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center overflow-hidden z-[${5-i}]`}>
                  <img src={`https://api.dicebear.com/7.x/notionists/svg?seed=${i}&backgroundColor=e2e8f0`} alt="Avatar" />
                </div>
              ))}
            </div>
            <p>Join 10,000+ teens feeling better today.</p>
          </motion.div>
        </motion.div>
        
        {/* Abstract Hero UI Element */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: easing }}
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl translate-y-1/3 md:translate-y-1/4 z-0 pointer-events-none hidden sm:block"
        >
           <div className="relative w-full aspect-[21/9] rounded-t-3xl border border-black/5 bg-white shadow-hero overflow-hidden">
             {/* Mock UI Header */}
             <div className="h-12 border-b border-slate-100 flex items-center px-4 gap-2 bg-slate-50">
               <div className="w-3 h-3 rounded-full bg-red-400"></div>
               <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
               <div className="w-3 h-3 rounded-full bg-green-400"></div>
             </div>
             {/* Mock UI Body */}
             <div className="p-8 flex gap-8 h-full bg-white opacity-40">
               <div className="w-1/3 flex flex-col gap-4">
                 <div className="h-8 w-1/2 bg-slate-100 rounded-lg"></div>
                 <div className="h-24 w-full bg-slate-50 rounded-xl border border-slate-100"></div>
                 <div className="h-24 w-full bg-slate-50 rounded-xl border border-slate-100"></div>
               </div>
               <div className="w-2/3 flex flex-col gap-4">
                 <div className="h-8 w-1/3 bg-slate-100 rounded-lg"></div>
                 <div className="flex-1 w-full bg-slate-50 rounded-xl border border-slate-100 relative overflow-hidden">
                   <div className="absolute bottom-0 w-full h-1/2 bg-gradient-to-t from-blue-500/10 to-transparent"></div>
                 </div>
               </div>
             </div>
             <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white pointer-events-none"></div>
           </div>
        </motion.div>
      </section>

      {/* Bento Box Features Section */}
      <section className="w-full py-32 px-4 relative z-10 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="mb-20">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">A complete toolkit for your <br/><span className="text-slate-400">mental wellness.</span></h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[280px]">
            {/* Feature 1: Large Span */}
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={scaleUp}
              className="md:col-span-2 card-pristine p-8 flex flex-col md:flex-row gap-8 items-center overflow-hidden group bg-slate-50 border-transparent hover:border-black/5"
            >
              <div className="flex-1 space-y-4 relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-white shadow-sm border border-black/5 flex items-center justify-center text-blue-600">
                  <BrainCircuit className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold tracking-tight">AI Chat Helper</h3>
                <p className="text-muted-foreground leading-relaxed">A non-judgmental, intelligent companion available 24/7 to talk through stress, anxiety, or whatever is on your mind. Private and totally secure.</p>
              </div>
              <div className="flex-1 w-full relative h-full min-h-[200px]">
                <div className="absolute -right-8 top-1/2 -translate-y-1/2 w-[120%] card-pristine p-4 shadow-float group-hover:-translate-x-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
                  <div className="flex gap-3 mb-4">
                    <div className="w-8 h-8 rounded-full bg-slate-100 shrink-0"></div>
                    <div className="bg-slate-100 rounded-2xl rounded-tl-none p-3 text-xs text-slate-500 w-full">I'm feeling really overwhelmed with exams.</div>
                  </div>
                  <div className="flex gap-3 flex-row-reverse">
                    <div className="w-8 h-8 rounded-full bg-blue-600 shrink-0 flex items-center justify-center"><Sparkles className="w-4 h-4 text-white"/></div>
                    <div className="bg-blue-50 text-blue-900 rounded-2xl rounded-tr-none p-3 text-xs w-[80%] border border-blue-100">I hear you. Exam stress is tough. Let's break it down into smaller steps together.</div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Feature 2: Square */}
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={scaleUp}
              className="card-pristine p-8 flex flex-col group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-orange-100 rounded-bl-full blur-2xl group-hover:bg-orange-200 transition-colors duration-500"></div>
              <div className="w-12 h-12 rounded-2xl bg-white shadow-sm border border-black/5 flex items-center justify-center text-orange-500 mb-6 relative z-10">
                <SmilePlus className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold tracking-tight mb-2 relative z-10">Mood Tracking</h3>
              <p className="text-muted-foreground text-sm leading-relaxed relative z-10">Log your feelings daily. Uncover patterns and learn what triggers your anxiety or joy.</p>
              <div className="mt-auto flex gap-2 relative z-10">
                {['😢', '😐', '😊', '😀'].map((emoji, i) => (
                  <div key={i} className="w-10 h-10 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-lg shadow-sm hover:-translate-y-1 transition-transform cursor-default">{emoji}</div>
                ))}
              </div>
            </motion.div>

            {/* Feature 3: Square */}
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={scaleUp}
              className="card-pristine p-8 flex flex-col group relative overflow-hidden"
            >
              <div className="w-12 h-12 rounded-2xl bg-white shadow-sm border border-black/5 flex items-center justify-center text-pink-500 mb-6 relative z-10">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold tracking-tight mb-2 relative z-10">Safe Community</h3>
              <p className="text-muted-foreground text-sm leading-relaxed relative z-10">Connect with peers anonymously. Share your story, get advice, and realize you aren't alone.</p>
              
              <div className="mt-auto flex -space-x-2 relative z-10 opacity-70 group-hover:opacity-100 transition-opacity">
                 {[1,2,3,4,5].map(i => (
                   <div key={i} className="w-8 h-8 rounded-full bg-slate-200 border-2 border-white shadow-sm z-[i]"></div>
                 ))}
                 <div className="w-8 h-8 rounded-full bg-slate-50 border-2 border-white shadow-sm flex items-center justify-center text-[10px] font-bold text-slate-400">+99</div>
              </div>
            </motion.div>

            {/* Feature 4: Large Span */}
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={scaleUp}
              className="md:col-span-2 card-pristine p-8 flex flex-col md:flex-row gap-8 items-center overflow-hidden group bg-slate-900 text-white"
            >
              <div className="flex-1 space-y-4 relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-white border border-white/10">
                  <BookOpen className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold tracking-tight text-white">Expert Resources</h3>
                <p className="text-slate-400 leading-relaxed">Stop Googling your symptoms. Access a curated library of bite-sized, medically-reviewed guides on everything from panic attacks to friendship boundaries.</p>
              </div>
              <div className="flex-1 w-full relative h-full min-h-[200px] flex items-center justify-center">
                <div className="w-full max-w-[280px] bg-white/5 border border-white/10 rounded-2xl p-6 shadow-2xl group-hover:scale-105 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
                  <div className="h-4 w-1/3 bg-white/20 rounded mb-4"></div>
                  <div className="h-2 w-full bg-white/10 rounded mb-2"></div>
                  <div className="h-2 w-4/5 bg-white/10 rounded mb-6"></div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-white/50">3 min read</span>
                    <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center"><ArrowRight className="w-3 h-3 text-white"/></div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Proof Section */}
      <section className="w-full py-24 px-4 bg-slate-50 border-y border-slate-200">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">Built on science. <br/>Designed for <span className="text-blue-600">you.</span></h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                We combine Cognitive Behavioral Therapy (CBT) techniques with world-class product design. The result? A tool you'll actually want to use.
              </p>
              <ul className="space-y-5">
                {[
                  { text: 'Completely private and encrypted', icon: ShieldCheck },
                  { text: 'No ads, no selling data. Ever.', icon: HeartHandshake },
                  { text: 'Available seamlessly on any device', icon: Activity }
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-4 text-foreground font-medium">
                    <div className="w-8 h-8 rounded-full bg-white shadow-sm border border-slate-100 flex items-center justify-center text-blue-600">
                      <item.icon className="w-4 h-4" />
                    </div>
                    {item.text}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
              className="relative"
            >
               <div className="absolute -inset-4 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-3xl blur-2xl opacity-50"></div>
               <div className="card-pristine p-8 relative z-10 bg-white">
                 <div className="flex items-center gap-4 mb-6 pb-6 border-b border-slate-100">
                   <div className="text-5xl font-bold tracking-tight text-foreground">98<span className="text-blue-600">%</span></div>
                   <p className="text-sm text-muted-foreground leading-snug font-medium max-w-[150px]">of active users report feeling more in control.</p>
                 </div>
                 <div className="flex items-center gap-4">
                   <div className="text-4xl font-bold tracking-tight text-foreground">50k<span className="text-blue-600">+</span></div>
                   <p className="text-sm text-muted-foreground leading-snug font-medium max-w-[150px]">mood entries logged this month securely.</p>
                 </div>
               </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-32 px-4 relative bg-white overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-50 rounded-full blur-3xl -z-10 opacity-50"></div>
        
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={scaleUp}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">Ready to prioritize yourself?</h2>
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
            Join the safest corner of the internet. It takes less than 2 minutes to create your account, and it's completely free.
          </p>
          <Link href="/signup" className="btn-gradient text-lg px-10 py-5">
            Create your free account
          </Link>
          <p className="text-sm text-muted-foreground mt-6 font-medium">No credit card required. Cancel anytime.</p>
        </motion.div>
      </section>
    </div>
  );
}

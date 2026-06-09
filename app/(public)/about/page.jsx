"use client";

import { motion } from "framer-motion";
import { ShieldCheck, HeartHandshake, Users, Sparkles, Globe } from "lucide-react";
import AnimatedBackground from "@/components/layout/animated-background";

export default function AboutPage() {
  return (
    <div className="w-full min-h-screen py-12 px-4 relative">
      <AnimatedBackground />
      <div className="max-w-4xl mx-auto relative z-10">
        
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-20 h-20 bg-gradient-primary rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-primary/30"
          >
            <Globe className="w-10 h-10 text-white" />
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            About <span className="gradient-text">TeenSphere</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            We're building the safe space we wish we had when we were teenagers.
          </motion.p>
        </div>

        <div className="space-y-16">
          
          {/* Mission */}
          <motion.section 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="card-glass p-8 md:p-12"
          >
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <Target className="w-8 h-8 text-primary" /> Our Mission
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Being a teenager is hard. Between school pressure, changing friendships, social media, and figuring out who you are, it can feel completely overwhelming. We created TeenSphere because we believe no teen should have to navigate these challenges alone.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Our mission is to provide accessible, engaging, and genuinely helpful mental wellness tools for teenagers everywhere. We want to replace the stigma around mental health with understanding, support, and actionable guidance.
            </p>
          </motion.section>

          {/* Core Values */}
          <section>
            <h2 className="text-3xl font-bold mb-8 text-center">What We Stand For</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  icon: ShieldCheck,
                  title: "Radically Safe",
                  desc: "Your privacy is our top priority. We don't sell your data, we strictly moderate our community, and we ensure you have complete control over your profile.",
                  color: "text-green-400"
                },
                {
                  icon: HeartHandshake,
                  title: "Zero Judgment",
                  desc: "Whatever you're feeling is valid. Our AI, our community guidelines, and our resources are all built on a foundation of empathy and understanding.",
                  color: "text-pink-400"
                },
                {
                  icon: Sparkles,
                  title: "Simple & Actionable",
                  desc: "We don't use confusing medical jargon. We break down complex psychological concepts into simple, everyday language and practical steps.",
                  color: "text-accent"
                },
                {
                  icon: Users,
                  title: "Community First",
                  desc: "Healing happens together. We believe in the power of shared experiences and peer support guided by healthy boundaries.",
                  color: "text-primary"
                }
              ].map((value, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="card-glass p-8 hover-lift"
                >
                  <div className={`w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6 ${value.color}`}>
                    <value.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{value.desc}</p>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Contact */}
          <motion.section 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="card-glass p-8 text-center bg-gradient-to-br from-primary/10 to-transparent"
          >
            <h2 className="text-2xl font-bold mb-4">Want to reach out?</h2>
            <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
              Whether you have a suggestion, found a bug, or just want to say hi, we'd love to hear from you.
            </p>
            <a href="mailto:hello@teensphere.app" className="btn-primary inline-block">
              hello@teensphere.app
            </a>
          </motion.section>

        </div>
      </div>
    </div>
  );
}

// Temporary icon since Lucide Target wasn't imported at the top
function Target(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  );
}

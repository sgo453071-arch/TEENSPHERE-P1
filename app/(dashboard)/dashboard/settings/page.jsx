"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Bell, Lock, Eye, MonitorSmartphone, Shield, Check } from "lucide-react";
import { cn } from "@/lib/utils";

// Custom Toggle Switch Component
const Toggle = ({ enabled, onChange }) => (
  <button
    type="button"
    className={cn(
      "relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background",
      enabled ? "bg-primary" : "bg-muted"
    )}
    onClick={() => onChange(!enabled)}
  >
    <span
      className={cn(
        "pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out",
        enabled ? "translate-x-5" : "translate-x-0"
      )}
    />
  </button>
);

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    emailNotifs: true,
    pushNotifs: false,
    moodReminders: true,
    communityAlerts: true,
    privateProfile: false,
    showMoodHistory: false,
    darkMode: true, // Mock state
  });

  const [isSaving, setIsSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleToggle = (key) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
    setSaved(false);
  };

  const handleSave = async () => {
    setIsSaving(true);
    // Simulate API call
    await new Promise(r => setTimeout(r, 800));
    setIsSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-8"
      >
        <div>
          <h1 className="text-2xl font-bold">Settings</h1>
          <p className="text-muted-foreground text-sm">Manage your preferences and app behavior.</p>
        </div>
        <button 
          onClick={handleSave}
          disabled={isSaving}
          className="btn-primary py-2 px-4 flex items-center gap-2"
        >
          {isSaving ? (
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
          ) : saved ? (
            <><Check className="w-4 h-4" /> Saved</>
          ) : (
            "Save Changes"
          )}
        </button>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Notifications */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card-glass overflow-hidden"
        >
          <div className="p-4 bg-white/5 border-b border-white/5 flex items-center gap-2">
            <Bell className="w-5 h-5 text-primary" />
            <h2 className="font-semibold text-foreground">Notifications</h2>
          </div>
          <div className="p-6 space-y-6">
            
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium">Email Notifications</h3>
                <p className="text-xs text-muted-foreground mt-1">Receive updates via email.</p>
              </div>
              <Toggle enabled={settings.emailNotifs} onChange={() => handleToggle('emailNotifs')} />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium">Push Notifications</h3>
                <p className="text-xs text-muted-foreground mt-1">Receive alerts on your device.</p>
              </div>
              <Toggle enabled={settings.pushNotifs} onChange={() => handleToggle('pushNotifs')} />
            </div>

            <div className="border-t border-white/10 pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-medium">Daily Mood Reminders</h3>
                  <p className="text-xs text-muted-foreground mt-1">A gentle nudge to track your feelings.</p>
                </div>
                <Toggle enabled={settings.moodReminders} onChange={() => handleToggle('moodReminders')} />
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium">Community Alerts</h3>
                <p className="text-xs text-muted-foreground mt-1">When someone replies to or likes your post.</p>
              </div>
              <Toggle enabled={settings.communityAlerts} onChange={() => handleToggle('communityAlerts')} />
            </div>

          </div>
        </motion.div>

        {/* Privacy */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card-glass overflow-hidden"
        >
          <div className="p-4 bg-white/5 border-b border-white/5 flex items-center gap-2">
            <Lock className="w-5 h-5 text-accent" />
            <h2 className="font-semibold text-foreground">Privacy & Security</h2>
          </div>
          <div className="p-6 space-y-6">
            
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium flex items-center gap-1">
                  Private Profile <Shield className="w-3 h-3 text-muted-foreground"/>
                </h3>
                <p className="text-xs text-muted-foreground mt-1">Only show your name, hide bio from public.</p>
              </div>
              <Toggle enabled={settings.privateProfile} onChange={() => handleToggle('privateProfile')} />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium flex items-center gap-1">
                  Public Mood History <Eye className="w-3 h-3 text-muted-foreground"/>
                </h3>
                <p className="text-xs text-muted-foreground mt-1">Allow others to view your mood trends.</p>
              </div>
              <Toggle enabled={settings.showMoodHistory} onChange={() => handleToggle('showMoodHistory')} />
            </div>

            <div className="mt-4 p-3 bg-accent/10 border border-accent/20 rounded-lg">
              <p className="text-xs text-accent-foreground/80 leading-relaxed">
                <strong className="text-accent">Note:</strong> Your AI Chat history is strictly confidential and end-to-end encrypted. It is never shared with anyone or displayed publicly.
              </p>
            </div>

          </div>
        </motion.div>

        {/* Appearance */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="card-glass overflow-hidden md:col-span-2"
        >
          <div className="p-4 bg-white/5 border-b border-white/5 flex items-center gap-2">
            <MonitorSmartphone className="w-5 h-5 text-secondary" />
            <h2 className="font-semibold text-foreground">Appearance</h2>
          </div>
          <div className="p-6">
            <div className="flex items-center justify-between max-w-sm">
              <div>
                <h3 className="text-sm font-medium">Dark Mode</h3>
                <p className="text-xs text-muted-foreground mt-1">TeenSphere looks best in the dark.</p>
              </div>
              <Toggle enabled={settings.darkMode} onChange={() => {}} /> 
              {/* Disabled actual toggle for this demo since globals is dark by default */}
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}

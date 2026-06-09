"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { motion } from "framer-motion";
import { User, Mail, Shield, AlertTriangle, Settings, Save, Trash2, Camera } from "lucide-react";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const profileSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  bio: z.string().max(160, "Bio must be less than 160 characters").optional(),
});

const passwordSchema = z.object({
  currentPassword: z.string().min(1, "Current password is required"),
  newPassword: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string(),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export default function ProfilePage() {
  const { data: session, update } = useSession();
  const [isUpdatingProfile, setIsUpdatingProfile] = useState(false);
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  // Profile Form
  const {
    register: registerProfile,
    handleSubmit: handleProfileSubmit,
    formState: { errors: profileErrors },
  } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: session?.user?.name || "",
      bio: "I'm focusing on my mental wellness.", // Mock default bio
    },
  });

  // Password Form
  const {
    register: registerPassword,
    handleSubmit: handlePasswordSubmit,
    reset: resetPasswordForm,
    formState: { errors: passwordErrors },
  } = useForm({
    resolver: zodResolver(passwordSchema),
  });

  const onProfileSave = async (data) => {
    setIsUpdatingProfile(true);
    try {
      // In a real app, send to API
      await new Promise(r => setTimeout(r, 1000));
      
      // Update next-auth session
      await update({ name: data.name });
      toast.success("Profile updated successfully!");
    } catch (error) {
      toast.error("Failed to update profile.");
    } finally {
      setIsUpdatingProfile(false);
    }
  };

  const onPasswordSave = async (data) => {
    setIsUpdatingPassword(true);
    try {
      // API Call
      await new Promise(r => setTimeout(r, 1500));
      toast.success("Password changed successfully!");
      resetPasswordForm();
    } catch (error) {
      toast.error("Failed to change password.");
    } finally {
      setIsUpdatingPassword(false);
    }
  };

  const handleDeleteAccount = async () => {
    setIsDeleting(true);
    try {
      // API call to delete
      await new Promise(r => setTimeout(r, 2000));
      toast.success("Account deleted. Redirecting...");
      // In real app, signOut({ callbackUrl: '/' })
    } catch (error) {
      toast.error("Failed to delete account.");
      setIsDeleting(false);
      setShowDeleteConfirm(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Profile Header Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card-glass p-6 md:p-8 relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-r from-primary/30 via-accent/20 to-secondary/30"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row gap-6 items-center md:items-end mt-12">
          <div className="relative group">
            {session?.user?.image ? (
              <img 
                src={session.user.image} 
                alt="Profile" 
                className="w-28 h-28 rounded-full border-4 border-background object-cover bg-card"
              />
            ) : (
              <div className="w-28 h-28 rounded-full border-4 border-background bg-gradient-primary flex items-center justify-center text-4xl font-bold text-white shadow-xl">
                {session?.user?.name?.charAt(0) || "U"}
              </div>
            )}
            <button className="absolute bottom-0 right-0 p-2 bg-secondary text-white rounded-full hover:bg-secondary/80 transition-colors shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
              <Camera className="w-4 h-4" />
            </button>
          </div>
          
          <div className="flex-1 text-center md:text-left mb-2">
            <h1 className="text-2xl md:text-3xl font-bold">{session?.user?.name}</h1>
            <div className="flex items-center justify-center md:justify-start gap-4 mt-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-1"><Mail className="w-4 h-4" /> {session?.user?.email}</span>
              {session?.user?.role === "admin" && (
                <span className="flex items-center gap-1 text-warning bg-warning/10 px-2 py-0.5 rounded-full border border-warning/20">
                  <Shield className="w-3 h-3" /> Admin
                </span>
              )}
            </div>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Left Col: Edit Profile */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="md:col-span-2 space-y-6"
        >
          {/* Basic Info */}
          <div className="card-glass p-6">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <User className="w-5 h-5 text-primary" /> Personal Information
            </h2>
            <form onSubmit={handleProfileSubmit(onProfileSave)} className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-1 block">Display Name</label>
                <input 
                  {...registerProfile("name")}
                  type="text" 
                  className="input-glass"
                  placeholder="Your name"
                />
                {profileErrors.name && <p className="text-destructive text-xs mt-1">{profileErrors.name.message}</p>}
              </div>
              
              <div>
                <label className="text-sm font-medium mb-1 block">Bio</label>
                <textarea 
                  {...registerProfile("bio")}
                  className="input-glass min-h-[100px] resize-none"
                  placeholder="Tell us a bit about yourself..."
                />
                <div className="flex justify-between mt-1">
                  {profileErrors.bio ? (
                    <p className="text-destructive text-xs">{profileErrors.bio.message}</p>
                  ) : <span></span>}
                  <span className="text-xs text-muted-foreground">160 max</span>
                </div>
              </div>

              <div className="pt-2">
                <button 
                  type="submit" 
                  disabled={isUpdatingProfile}
                  className="btn-primary flex items-center gap-2"
                >
                  {isUpdatingProfile ? (
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  ) : <Save className="w-4 h-4" />}
                  Save Changes
                </button>
              </div>
            </form>
          </div>

          {/* Change Password (Only if not Google auth) */}
          <div className="card-glass p-6">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Shield className="w-5 h-5 text-accent" /> Change Password
            </h2>
            <form onSubmit={handlePasswordSubmit(onPasswordSave)} className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-1 block">Current Password</label>
                <input 
                  {...registerPassword("currentPassword")}
                  type="password" 
                  className="input-glass"
                  placeholder="••••••••"
                />
                {passwordErrors.currentPassword && <p className="text-destructive text-xs mt-1">{passwordErrors.currentPassword.message}</p>}
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-1 block">New Password</label>
                  <input 
                    {...registerPassword("newPassword")}
                    type="password" 
                    className="input-glass"
                    placeholder="••••••••"
                  />
                  {passwordErrors.newPassword && <p className="text-destructive text-xs mt-1">{passwordErrors.newPassword.message}</p>}
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Confirm New Password</label>
                  <input 
                    {...registerPassword("confirmPassword")}
                    type="password" 
                    className="input-glass"
                    placeholder="••••••••"
                  />
                  {passwordErrors.confirmPassword && <p className="text-destructive text-xs mt-1">{passwordErrors.confirmPassword.message}</p>}
                </div>
              </div>

              <div className="pt-2">
                <button 
                  type="submit" 
                  disabled={isUpdatingPassword}
                  className="btn-secondary flex items-center gap-2"
                >
                  {isUpdatingPassword ? (
                    <div className="w-4 h-4 border-2 border-foreground/30 border-t-foreground rounded-full animate-spin"></div>
                  ) : "Update Password"}
                </button>
              </div>
            </form>
          </div>
        </motion.div>

        {/* Right Col: Settings & Danger Zone */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-6"
        >
          {/* Quick Stats */}
          <div className="card-glass p-6">
            <h3 className="font-semibold mb-4 flex items-center gap-2 text-foreground/80">
              <Settings className="w-4 h-4" /> Account Stats
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center py-2 border-b border-white/5">
                <span className="text-sm text-muted-foreground">Joined</span>
                <span className="text-sm font-medium">May 2026</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-white/5">
                <span className="text-sm text-muted-foreground">Posts</span>
                <span className="text-sm font-medium">12</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-sm text-muted-foreground">Mood Entries</span>
                <span className="text-sm font-medium">45</span>
              </div>
            </div>
          </div>

          {/* Danger Zone */}
          <div className="card-glass border-destructive/30 p-6 bg-destructive/5 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-destructive"></div>
            <h3 className="font-bold text-destructive flex items-center gap-2 mb-2">
              <AlertTriangle className="w-5 h-5" /> Danger Zone
            </h3>
            <p className="text-xs text-muted-foreground mb-4">
              Once you delete your account, there is no going back. Please be certain.
            </p>
            
            {showDeleteConfirm ? (
              <div className="space-y-3 animate-fade-in">
                <p className="text-sm font-medium">Are you absolutely sure?</p>
                <div className="flex gap-2">
                  <button 
                    onClick={handleDeleteAccount}
                    disabled={isDeleting}
                    className="flex-1 bg-destructive text-white hover:bg-destructive/90 text-sm py-2 rounded-md transition-colors"
                  >
                    {isDeleting ? "Deleting..." : "Yes, Delete"}
                  </button>
                  <button 
                    onClick={() => setShowDeleteConfirm(false)}
                    disabled={isDeleting}
                    className="flex-1 bg-white/10 text-foreground hover:bg-white/20 text-sm py-2 rounded-md transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <button 
                onClick={() => setShowDeleteConfirm(true)}
                className="w-full bg-destructive/10 text-destructive border border-destructive/20 hover:bg-destructive/20 text-sm font-medium py-2 rounded-md transition-colors flex items-center justify-center gap-2"
              >
                <Trash2 className="w-4 h-4" /> Delete Account
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

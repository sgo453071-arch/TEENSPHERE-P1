"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { motion } from "framer-motion";
import { Heart, MessageSquare, Flag, Share2, Send, Search, Users, Sparkles } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export default function CommunityPage() {
  const { data: session } = useSession();
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [newPostContent, setNewPostContent] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeTag, setActiveTag] = useState("all");

  const tags = ["all", "anxiety", "school", "friends", "venting", "advice"];

  // Mock fetching data
  useEffect(() => {
    const fetchPosts = async () => {
      await new Promise(r => setTimeout(r, 800));
      setPosts([
        {
          id: 1,
          author: { name: "Alex J.", image: null, initials: "AJ" },
          content: "I'm really struggling with exams coming up next week. I feel like I can't breathe every time I sit down to study. Does anyone have any tips for test anxiety?",
          tags: ["school", "anxiety", "advice"],
          likes: 14,
          isLiked: false,
          comments: 5,
          createdAt: new Date(Date.now() - 1000 * 60 * 30), // 30 mins ago
        },
        {
          id: 2,
          author: { name: "Mia S.", image: null, initials: "MS" },
          content: "Just wanted to share a win! I finally told my parents about how I've been feeling, and they were actually really supportive. It's like a huge weight has been lifted off my chest. 💜",
          tags: ["venting", "win"],
          likes: 32,
          isLiked: true,
          comments: 2,
          createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hrs ago
        },
        {
          id: 3,
          author: { name: "Anonymous", image: null, initials: "?" },
          content: "My best friend has been ignoring me for a week and hanging out with other people. I don't know what I did wrong. Should I ask them or just let it go?",
          tags: ["friends", "advice"],
          likes: 8,
          isLiked: false,
          comments: 12,
          createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5), // 5 hrs ago
        }
      ]);
      setIsLoading(false);
    };
    fetchPosts();
  }, []);

  const handlePostSubmit = async () => {
    if (!newPostContent.trim()) return;
    setIsSubmitting(true);
    
    // Simulate API Call
    await new Promise(r => setTimeout(r, 1000));
    
    const newPost = {
      id: Date.now(),
      author: { 
        name: session?.user?.name || "Anonymous", 
        image: session?.user?.image, 
        initials: session?.user?.name?.charAt(0) || "U" 
      },
      content: newPostContent,
      tags: ["venting"],
      likes: 0,
      isLiked: false,
      comments: 0,
      createdAt: new Date(),
    };

    setPosts([newPost, ...posts]);
    setNewPostContent("");
    setIsSubmitting(false);
    toast.success("Post created successfully!");
  };

  const toggleLike = (id) => {
    setPosts(posts.map(post => {
      if (post.id === id) {
        return { 
          ...post, 
          isLiked: !post.isLiked, 
          likes: post.isLiked ? post.likes - 1 : post.likes + 1 
        };
      }
      return post;
    }));
  };

  const filteredPosts = activeTag === "all" ? posts : posts.filter(p => p.tags.includes(activeTag));

  return (
    <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
      
      {/* Main Feed Column */}
      <div className="md:col-span-2 space-y-6">
        
        {/* Create Post Card */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="card-glass p-5 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-bl-full blur-2xl pointer-events-none"></div>
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center text-white shrink-0 mt-1">
              {session?.user?.name?.charAt(0) || "U"}
            </div>
            <div className="flex-1 space-y-3">
              <textarea
                value={newPostContent}
                onChange={(e) => setNewPostContent(e.target.value)}
                placeholder="Share what's on your mind... It's safe here."
                className="w-full bg-white/5 border border-white/10 rounded-xl p-3 min-h-[100px] resize-none focus:outline-none focus:border-primary/50 text-sm"
              />
              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  <span className="px-2 py-1 bg-white/5 rounded-md text-xs text-muted-foreground flex items-center gap-1 cursor-pointer hover:bg-white/10">
                    # Add tags
                  </span>
                </div>
                <button
                  onClick={handlePostSubmit}
                  disabled={!newPostContent.trim() || isSubmitting}
                  className="btn-primary py-1.5 px-4 text-sm flex items-center gap-2"
                >
                  {isSubmitting ? (
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  ) : <><Send className="w-4 h-4" /> Post</>}
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Tags filter (mobile only) */}
        <div className="flex md:hidden overflow-x-auto pb-2 gap-2 custom-scrollbar">
          {tags.map(tag => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              className={cn(
                "px-3 py-1.5 rounded-full text-xs whitespace-nowrap border capitalize transition-colors",
                activeTag === tag 
                  ? "bg-primary border-primary text-white" 
                  : "bg-white/5 border-white/10 text-muted-foreground hover:bg-white/10"
              )}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Feed */}
        <div className="space-y-4">
          {isLoading ? (
            Array(3).fill(0).map((_, i) => (
              <div key={i} className="card-glass p-5 space-y-4 h-48 skeleton"></div>
            ))
          ) : filteredPosts.length === 0 ? (
             <div className="text-center py-12 card-glass">
                <Users className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
                <h3 className="text-lg font-medium">No posts found</h3>
                <p className="text-sm text-muted-foreground mt-1">Be the first to share something with this tag!</p>
             </div>
          ) : (
            filteredPosts.map((post, i) => (
              <motion.div 
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="card-glass p-5 hover:border-white/20 transition-colors"
              >
                {/* Post Header */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center font-bold">
                      {post.author.initials}
                    </div>
                    <div>
                      <div className="font-semibold text-sm">{post.author.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {formatDistanceToNow(post.createdAt, { addSuffix: true })}
                      </div>
                    </div>
                  </div>
                  <button className="text-muted-foreground hover:text-foreground p-1">
                    <Flag className="w-4 h-4" />
                  </button>
                </div>
                
                {/* Content */}
                <p className="text-sm leading-relaxed whitespace-pre-wrap mb-4">
                  {post.content}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {post.tags.map(tag => (
                    <span key={tag} className="px-2 py-0.5 rounded-md bg-white/5 text-[10px] text-primary border border-white/5">
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-6 pt-3 border-t border-white/5">
                  <button 
                    onClick={() => toggleLike(post.id)}
                    className={cn(
                      "flex items-center gap-1.5 text-xs font-medium transition-colors group",
                      post.isLiked ? "text-pink-500" : "text-muted-foreground hover:text-pink-400"
                    )}
                  >
                    <Heart className={cn("w-4 h-4 transition-transform group-hover:scale-110", post.isLiked && "fill-current")} />
                    {post.likes}
                  </button>
                  <button className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-accent transition-colors group">
                    <MessageSquare className="w-4 h-4 transition-transform group-hover:scale-110" />
                    {post.comments}
                  </button>
                  <button className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors ml-auto">
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>

      {/* Sidebar (Desktop only) */}
      <div className="hidden md:block space-y-6">
        
        {/* Search */}
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-muted-foreground">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            placeholder="Search community..."
            className="input-glass pl-9 w-full rounded-xl text-sm"
          />
        </div>

        {/* Guidelines */}
        <div className="card-glass p-5 border-primary/20 bg-primary/5">
          <h3 className="font-semibold mb-3 flex items-center gap-2 text-primary">
            <Sparkles className="w-4 h-4" /> Safe Space Rules
          </h3>
          <ul className="text-xs space-y-2 text-foreground/80">
            <li>• Be kind and supportive</li>
            <li>• No bullying or hate speech</li>
            <li>• Protect your privacy (no real names)</li>
            <li>• Report harmful content immediately</li>
          </ul>
        </div>

        {/* Trending Tags */}
        <div className="card-glass p-5">
          <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider text-muted-foreground">Trending Topics</h3>
          <div className="flex flex-wrap gap-2">
            {tags.filter(t => t !== "all").map(tag => (
              <button
                key={tag}
                onClick={() => setActiveTag(tag)}
                className={cn(
                  "px-3 py-1.5 rounded-md text-xs capitalize transition-colors border",
                  activeTag === tag 
                    ? "bg-primary border-primary text-white" 
                    : "bg-white/5 border-white/10 text-muted-foreground hover:bg-white/10"
                )}
              >
                #{tag}
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

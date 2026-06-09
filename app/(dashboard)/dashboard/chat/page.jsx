"use client";

import { useState, useEffect, useRef } from "react";
import { useSession } from "next-auth/react";
import { motion } from "framer-motion";
import { Send, Bot, User, ShieldAlert, Sparkles, Loader2, MessageSquarePlus } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import ReactMarkdown from "react-markdown";

export default function ChatPage() {
  const { data: session } = useSession();
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [chatId, setChatId] = useState(null);
  const messagesEndRef = useRef(null);

  // Initial greeting
  useEffect(() => {
    if (messages.length === 0) {
      setMessages([
        {
          id: 'greeting',
          role: 'assistant',
          content: `Hi ${session?.user?.name?.split(' ')[0] || 'there'}! 👋 I'm your AI Chat Helper. \n\nI'm here to listen if you're feeling stressed, anxious, or just want to talk about your day. It's a completely safe, judgment-free space.\n\nHow are you feeling today?`,
          timestamp: new Date()
        }
      ]);
    }
  }, [session]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput("");
    
    // Add optimistic user message
    const tempId = Date.now().toString();
    setMessages(prev => [...prev, { id: tempId, role: 'user', content: userMessage, timestamp: new Date() }]);
    setIsLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage, chatId }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to send message");
      }

      if (data.chatId && !chatId) {
        setChatId(data.chatId);
      }

      setMessages(prev => [...prev, { 
        id: Date.now().toString(), 
        role: 'assistant', 
        content: data.message.content, 
        timestamp: new Date() 
      }]);

    } catch (error) {
      console.error(error);
      toast.error(error.message || "Failed to send message");
      // Remove optimistic message on fail
      setMessages(prev => prev.filter(m => m.id !== tempId));
    } finally {
      setIsLoading(false);
    }
  };

  const startNewChat = () => {
    setChatId(null);
    setMessages([
        {
          id: 'greeting-' + Date.now(),
          role: 'assistant',
          content: `Hi ${session?.user?.name?.split(' ')[0] || 'there'}! 👋 Let's start a new conversation. What's on your mind?`,
          timestamp: new Date()
        }
      ]);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-10rem)] md:h-[calc(100vh-8rem)] max-w-4xl mx-auto w-full relative">
      
      {/* Header/Disclaimer */}
      <div className="flex items-center justify-between bg-primary/10 border border-primary/20 rounded-xl p-3 mb-4 shrink-0">
        <div className="flex items-center gap-3">
          <ShieldAlert className="w-5 h-5 text-primary" />
          <p className="text-xs md:text-sm text-primary/90 font-medium">
            AI Assistant is not a substitute for professional help. In an emergency, please call 988.
          </p>
        </div>
        <button 
          onClick={startNewChat}
          className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
          title="New Chat"
        >
          <MessageSquarePlus className="w-4 h-4 text-primary" />
        </button>
      </div>

      {/* Chat Area */}
      <div className="flex-1 card-glass flex flex-col overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent opacity-50 pointer-events-none"></div>
        
        {/* Messages List */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 flex flex-col gap-6 custom-scrollbar relative z-10">
          {messages.map((msg, i) => {
            const isBot = msg.role === "assistant";
            return (
              <motion.div
                key={msg.id || i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                  "flex gap-3 max-w-[85%] md:max-w-[75%]",
                  isBot ? "self-start" : "self-end flex-row-reverse"
                )}
              >
                <div className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-1",
                  isBot ? "bg-gradient-primary text-white" : "bg-white/10 border border-white/20 text-foreground"
                )}>
                  {isBot ? <Sparkles className="w-4 h-4" /> : <User className="w-4 h-4" />}
                </div>
                
                <div className={cn(
                  "p-4 rounded-2xl",
                  isBot 
                    ? "bg-white/5 border border-white/10 rounded-tl-none prose prose-invert prose-p:leading-relaxed prose-pre:bg-black/50" 
                    : "bg-primary text-white rounded-tr-none shadow-lg shadow-primary/20"
                )}>
                  {isBot ? (
                    <div className="text-sm">
                      <ReactMarkdown>{msg.content}</ReactMarkdown>
                    </div>
                  ) : (
                    <p className="text-sm">{msg.content}</p>
                  )}
                </div>
              </motion.div>
            );
          })}
          
          {isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex gap-3 max-w-[80%] self-start"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-primary text-white flex items-center justify-center shrink-0 mt-1">
                <Sparkles className="w-4 h-4" />
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 rounded-tl-none flex items-center gap-1 h-[52px]">
                <div className="w-2 h-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
            </motion.div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 bg-background/50 backdrop-blur-sm border-t border-white/10 shrink-0">
          <form onSubmit={handleSubmit} className="relative flex items-center">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message here..."
              className="w-full bg-white/5 border border-white/10 rounded-full py-3 pl-4 pr-12 focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="absolute right-2 p-2 rounded-full bg-primary text-white hover:bg-primary/90 disabled:opacity-50 disabled:hover:bg-primary transition-colors flex items-center justify-center"
            >
              {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4 ml-0.5" />}
            </button>
          </form>
          <div className="text-center mt-2">
            <p className="text-[10px] text-muted-foreground">Responses are generated by AI and may not be perfect.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

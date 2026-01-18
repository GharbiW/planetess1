"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { 
  Bot, 
  Send, 
  Mic, 
  ShoppingCart, 
  Calendar, 
  History, 
  HelpCircle,
  Sparkles,
  User
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { PageHeader } from "@/components/page-header"
import { BottomNav } from "@/components/bottom-nav"
import { staggerContainer, staggerItem, cardPress } from "@/lib/animations"

const quickActions = [
  { id: "tickets", icon: ShoppingCart, label: "Buy Tickets" },
  { id: "schedule", icon: Calendar, label: "Match Schedule" },
  { id: "history", icon: History, label: "Club History" },
  { id: "help", icon: HelpCircle, label: "FAQ" },
]

const sampleConversation = [
  { 
    role: "assistant", 
    content: "مرحبا بك! أنا مساعد ESS الذكي. كيف يمكنني مساعدتك اليوم؟" 
  },
  { 
    role: "user", 
    content: "When is the next match?" 
  },
  { 
    role: "assistant", 
    content: "The next match is ESS vs Club Africain on January 15, 2026 at 20:00 at Stade Olympique de Sousse. Would you like me to help you buy tickets?" 
  },
]

export default function AssistantPage() {
  const [messages, setMessages] = useState(sampleConversation)
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)

  const handleSend = () => {
    if (!input.trim()) return
    
    setMessages(prev => [...prev, { role: "user", content: input }])
    setInput("")
    setIsTyping(true)
    
    // Simulate AI response
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        role: "assistant", 
        content: "Thank you for your question! I'm processing your request. Is there anything else you'd like to know about ESS?" 
      }])
      setIsTyping(false)
    }, 1500)
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C1070A]">
              <Bot className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-sm font-bold text-white">ESS AI Assistant</h1>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                <span className="text-[10px] text-green-400">Online</span>
              </div>
            </div>
          </div>
          <span className="px-2 py-0.5 rounded text-[10px] bg-[#C1070A]/20 text-[#C1070A] font-medium">
            AI Powered
          </span>
        </div>
      </header>

      {/* Quick Actions */}
      <div className="p-4 border-b border-border">
        <div className="flex gap-2 overflow-x-auto hide-scrollbar">
          {quickActions.map((action) => {
            const Icon = action.icon
            return (
              <button
                key={action.id}
                className="flex-shrink-0 flex items-center gap-2 px-3 py-2 rounded-xl bg-muted text-xs text-foreground/70 hover:bg-muted transition-colors"
              >
                <Icon className="h-4 w-4" />
                <span>{action.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex items-start gap-2 ${
              message.role === "user" ? "flex-row-reverse" : ""
            }`}
          >
            <Avatar className="h-8 w-8 shrink-0">
              <AvatarFallback className={
                message.role === "assistant" 
                  ? "bg-[#C1070A] text-white" 
                  : "bg-muted text-foreground"
              }>
                {message.role === "assistant" ? <Sparkles className="h-4 w-4" /> : <User className="h-4 w-4" />}
              </AvatarFallback>
            </Avatar>
            <div className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm ${
              message.role === "assistant"
                ? "bg-muted text-foreground rounded-tl-none"
                : "bg-[#C1070A] text-white rounded-tr-none"
            }`}>
              {message.content}
            </div>
          </motion.div>
        ))}
        
        {isTyping && (
          <div className="flex items-start gap-2">
            <Avatar className="h-8 w-8 shrink-0">
              <AvatarFallback className="bg-[#C1070A] text-white">
                <Sparkles className="h-4 w-4" />
              </AvatarFallback>
            </Avatar>
            <div className="bg-muted px-4 py-3 rounded-2xl rounded-tl-none">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-white/40 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                <span className="w-2 h-2 bg-white/40 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                <span className="w-2 h-2 bg-white/40 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="sticky bottom-0 p-4 bg-background/80 backdrop-blur-md border-t border-border">
        <div className="flex items-center gap-2">
          <Button 
            size="icon" 
            variant="ghost" 
            className="h-10 w-10 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted"
          >
            <Mic className="h-5 w-5" />
          </Button>
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Ask me anything..."
            className="flex-1 bg-muted border-0 text-foreground placeholder:text-muted-foreground rounded-xl h-10"
          />
          <Button 
            size="icon" 
            onClick={handleSend}
            className="h-10 w-10 rounded-xl bg-[#C1070A] hover:bg-[#951013]"
          >
            <Send className="h-5 w-5" />
          </Button>
        </div>
        <p className="text-[10px] text-white/30 text-center mt-2">
          AI assistant may make mistakes. Verify important information.
        </p>
      </div>
    </div>
  )
}

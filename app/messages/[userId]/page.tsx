"use client"

import { useState, useEffect, useRef } from "react"
import { useParams, useRouter } from "next/navigation"
import { ArrowLeft, Send, Image as ImageIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { PageHeader } from "@/components/page-header"
import { BottomNav } from "@/components/bottom-nav"
import { profileRepo } from "@/lib/repo/profile"
import { useToast } from "@/hooks/use-toast"
import Link from "next/link"
import type { ChatMessage, UserProfile } from "@/types"
import { format } from "date-fns"
import { fr } from "date-fns/locale"

export default function ChatPage() {
  const params = useParams()
  const router = useRouter()
  const { toast } = useToast()
  const userId = params.userId as string
  
  const [recipient, setRecipient] = useState<UserProfile | null>(null)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [messageContent, setMessageContent] = useState("")
  const [isSending, setIsSending] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const recipientProfile = profileRepo.getProfile(userId)
    setRecipient(recipientProfile)
    
    const currentUserId = profileRepo.getCurrentUserId()
    const chatId = [currentUserId, userId].sort().join('-')
    const chatMessages = profileRepo.getChatMessages(chatId)
    setMessages(chatMessages)
    
    // Mark messages as read
    profileRepo.markMessagesAsRead(chatId)
  }, [userId])

  useEffect(() => {
    const updateMessages = () => {
      const currentUserId = profileRepo.getCurrentUserId()
      const chatId = [currentUserId, userId].sort().join('-')
      const chatMessages = profileRepo.getChatMessages(chatId)
      setMessages(chatMessages)
      
      // Mark as read
      profileRepo.markMessagesAsRead(chatId)
      
      // Scroll to bottom
      setTimeout(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    }

    const globalWindow = typeof globalThis !== 'undefined' ? globalThis.window : undefined
    if (globalWindow) {
      globalWindow.addEventListener('messagesUpdated', updateMessages)
    }
    
    // Update every 3 seconds for real-time feel
    const interval = setInterval(updateMessages, 3000)
    
    // Scroll to bottom on mount
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, 100)
    
    return () => {
      if (globalWindow) {
        globalWindow.removeEventListener('messagesUpdated', updateMessages)
      }
      clearInterval(interval)
    }
  }, [userId])

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!messageContent.trim()) {
      return
    }

    setIsSending(true)
    
    try {
      profileRepo.sendMessage(userId, messageContent)
      setMessageContent("")
      
      // Update messages immediately
      const currentUserId = profileRepo.getCurrentUserId()
      const chatId = [currentUserId, userId].sort().join('-')
      const chatMessages = profileRepo.getChatMessages(chatId)
      setMessages(chatMessages)
      
      // Scroll to bottom
      setTimeout(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Impossible d'envoyer le message",
        variant: "destructive"
      })
    } finally {
      setIsSending(false)
    }
  }

  const currentUserId = profileRepo.getCurrentUserId()

  if (!recipient) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background to-secondary/30 pb-24">
        <PageHeader title="Messages" backHref="/messages" />
        <div className="p-6 text-center">
          <p className="text-muted-foreground">Utilisateur introuvable</p>
        </div>
        <BottomNav />
      </div>
    )
  }

  return (
    <div className="flex flex-col h-screen pb-24">
      {/* Header */}
      <PageHeader 
        title={recipient.displayName} 
        subtitle={recipient.isOnline ? "En ligne" : "Vu récemment"}
        backHref="/messages"
        showBack={true}
      />

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Aucun message</p>
              <p className="text-sm text-muted-foreground mt-2">
                Commencez la conversation!
              </p>
            </div>
          ) : (
            messages.map((message, index) => {
              const isOwnMessage = message.senderId === currentUserId
              const prevMessage = index > 0 ? messages[index - 1] : null
              const showDate = !prevMessage || 
                new Date(message.createdAt).getDate() !== new Date(prevMessage.createdAt).getDate()
              
              return (
                <div key={message.id}>
                  {showDate && (
                    <div className="text-center my-4">
                      <Badge variant="secondary" className="text-xs">
                        {format(new Date(message.createdAt), "d MMMM yyyy", { locale: fr })}
                      </Badge>
                    </div>
                  )}
                  
                  <div className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'}`}>
                    <div className={`flex gap-2 max-w-[75%] ${isOwnMessage ? 'flex-row-reverse' : 'flex-row'}`}>
                      {!isOwnMessage && (
                        <Avatar className="h-8 w-8 shrink-0">
                          <AvatarImage src={message.senderInfo?.profilePicture || recipient.profilePicture} />
                          <AvatarFallback>
                            {(message.senderInfo?.displayName || recipient.displayName).charAt(0).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                      )}
                      
                      <div className={`rounded-2xl px-4 py-2 ${
                        isOwnMessage 
                          ? 'bg-primary text-primary-foreground' 
                          : 'bg-secondary text-foreground'
                      }`}>
                        <p className="text-sm whitespace-pre-wrap break-words">
                          {message.content}
                        </p>
                        <p className={`text-xs mt-1 ${
                          isOwnMessage ? 'text-primary-foreground/70' : 'text-muted-foreground'
                        }`}>
                          {format(new Date(message.createdAt), "HH:mm", { locale: fr })}
                          {isOwnMessage && message.isRead && (
                            <span className="ml-1">✓✓</span>
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Message Input */}
        <div className="sticky bottom-0 bg-background border-t border-border/50 p-4">
          <form onSubmit={handleSendMessage} className="flex gap-2">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="rounded-xl shrink-0"
              disabled
            >
              <ImageIcon className="h-5 w-5" />
            </Button>
            <Input
              value={messageContent}
              onChange={(e) => setMessageContent(e.target.value)}
              placeholder="Tapez un message..."
              className="rounded-xl flex-1"
              maxLength={500}
            />
            <Button
              type="submit"
              disabled={isSending || !messageContent.trim()}
              className="rounded-xl shrink-0"
            >
              <Send className="h-5 w-5" />
            </Button>
          </form>
        </div>

      <BottomNav />
    </div>
  )
}



"use client"

import { useState, useEffect } from "react"
import { MessageCircle, Search, Send } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { PageHeader } from "@/components/page-header"
import { BottomNav } from "@/components/bottom-nav"
import { profileRepo } from "@/lib/repo/profile"
import { useRouter } from "next/navigation"
import { useLanguage } from "@/lib/language-context"
import type { ChatConversation } from "@/types"
import { formatDistanceToNow } from "date-fns"
import { fr } from "date-fns/locale"

export default function MessagesPage() {
  const router = useRouter()
  const [conversations, setConversations] = useState<ChatConversation[]>([])
  const [searchQuery, setSearchQuery] = useState("")

  useEffect(() => {
    const updateConversations = () => {
      const convos = profileRepo.getConversations()
      setConversations(convos)
    }

    updateConversations()
    
    // Listen for message updates
    const globalWindow = typeof globalThis !== 'undefined' ? globalThis.window : undefined
    if (globalWindow) {
      globalWindow.addEventListener('messagesUpdated', updateConversations)
    }
    
    // Update every 5 seconds for live feel
    const interval = setInterval(updateConversations, 5000)
    
    return () => {
      if (globalWindow) {
        globalWindow.removeEventListener('messagesUpdated', updateConversations)
      }
      clearInterval(interval)
    }
  }, [])

  const filteredConversations = conversations.filter(conv => {
    if (!searchQuery) return true
    const query = searchQuery.toLowerCase()
    return (
      conv.participantInfo.displayName.toLowerCase().includes(query) ||
      conv.participantInfo.handle.toLowerCase().includes(query) ||
      conv.lastMessage?.content.toLowerCase().includes(query)
    )
  })

  const getChatId = (conversation: ChatConversation) => {
    const currentUserId = profileRepo.getCurrentUserId()
    const otherUserId = conversation.participantIds.find(id => id !== currentUserId) || conversation.participantIds[1]
    return otherUserId
  }

  const { t } = useLanguage()

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/30 pb-24">
      <PageHeader title="Messages" subtitle="Vos conversations" />
      
      <div className="p-4 space-y-4">

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Rechercher une conversation..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 rounded-xl"
            />
          </div>

          {/* Conversations List */}
          {filteredConversations.length === 0 ? (
            <Card className="border-0 shadow-md">
              <CardContent className="p-8 text-center">
                <MessageCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                <p className="text-muted-foreground">
                  {searchQuery ? "Aucune conversation trouvée" : "Aucune conversation pour le moment"}
                </p>
                <p className="text-sm text-muted-foreground mt-2">
                  Commencez une conversation avec vos amis!
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-2">
              {filteredConversations.map((conversation) => {
                const chatId = getChatId(conversation)
                const isOnline = conversation.participantInfo.isOnline
                
                return (
                  <Card
                    key={conversation.id}
                    className="border-0 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                    onClick={() => router.push(`/messages/${chatId}`)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <Avatar className="h-12 w-12">
                            <AvatarImage src={conversation.participantInfo.profilePicture} alt={conversation.participantInfo.displayName} />
                            <AvatarFallback>
                              {conversation.participantInfo.displayName.charAt(0).toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                          {isOnline && (
                            <span className="absolute bottom-0 right-0 h-3 w-3 bg-green-500 border-2 border-background rounded-full" />
                          )}
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <div className="flex items-center gap-2">
                              <p className="font-semibold truncate">{conversation.participantInfo.displayName}</p>
                              {conversation.participantInfo.isVerified && (
                                <Badge variant="default" className="bg-blue-500 text-xs px-1 py-0">
                                  ✓
                                </Badge>
                              )}
                            </div>
                            {conversation.lastMessage && (
                              <p className="text-xs text-muted-foreground shrink-0">
                                {formatDistanceToNow(new Date(conversation.lastMessage.createdAt), { 
                                  addSuffix: true, 
                                  locale: fr 
                                })}
                              </p>
                            )}
                          </div>
                          
                          {conversation.lastMessage ? (
                            <p className="text-sm text-muted-foreground truncate">
                              {conversation.lastMessage.content}
                            </p>
                          ) : (
                            <p className="text-sm text-muted-foreground italic">
                              Aucun message
                            </p>
                          )}
                        </div>

                        {conversation.unreadCount > 0 && (
                          <Badge variant="default" className="shrink-0">
                            {conversation.unreadCount}
                          </Badge>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          )}
        </div>

      <BottomNav />
    </div>
  )
}



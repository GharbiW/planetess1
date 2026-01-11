"use client"

import { useState, useEffect } from "react"
import { UserPlus, Check, X, MessageCircle, User } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { profileRepo } from "@/lib/repo/profile"
import { useToast } from "@/hooks/use-toast"
import { useRouter } from "next/navigation"
import type { Friend } from "@/types"

interface FriendsListProps {
  currentUserId: string
}

export function FriendsList({ currentUserId }: FriendsListProps) {
  const router = useRouter()
  const { toast } = useToast()
  const [friends, setFriends] = useState<Friend[]>([])
  const [pendingRequests, setPendingRequests] = useState<Friend[]>([])
  const [activeTab, setActiveTab] = useState<"friends" | "pending">("friends")

  useEffect(() => {
    const updateLists = () => {
      const allFriends = profileRepo.getFriends(currentUserId)
      const pending = profileRepo.getPendingRequests()
      setFriends(allFriends.filter(f => f.status === 'accepted'))
      setPendingRequests(pending)
    }

    updateLists()
    
    // Listen for updates
    const globalWindow = typeof globalThis !== 'undefined' ? globalThis.window : undefined
    if (globalWindow) {
      globalWindow.addEventListener('feedUpdated', updateLists)
    }
    
    return () => {
      if (globalWindow) {
        globalWindow.removeEventListener('feedUpdated', updateLists)
      }
    }
  }, [currentUserId])

  const handleAcceptRequest = (friendshipId: string) => {
    const result = profileRepo.acceptFriendRequest(friendshipId)
    if (result.success) {
      toast({
        title: "Demande acceptée",
        description: "Vous êtes maintenant amis!",
      })
      // Refresh lists
      const allFriends = profileRepo.getFriends(currentUserId)
      const pending = profileRepo.getPendingRequests()
      setFriends(allFriends.filter(f => f.status === 'accepted'))
      setPendingRequests(pending)
    }
  }

  const handleSendMessage = (friendId: string) => {
    router.push(`/messages/${friendId}`)
  }

  if (friends.length === 0 && pendingRequests.length === 0) {
    return (
      <Card className="border-0 shadow-md">
        <CardContent className="p-8 text-center">
          <User className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
          <p className="text-muted-foreground">Aucun ami pour le moment</p>
          <p className="text-sm text-muted-foreground mt-2">
            Commencez à ajouter des amis pour voir leurs publications
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {/* Tabs */}
      <div className="flex gap-2 border-b">
        <button
          onClick={() => setActiveTab("friends")}
          className={`px-4 py-2 font-semibold text-sm border-b-2 transition-colors ${
            activeTab === "friends"
              ? "border-primary text-primary"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          Amis ({friends.length})
        </button>
        {pendingRequests.length > 0 && (
          <button
            onClick={() => setActiveTab("pending")}
            className={`px-4 py-2 font-semibold text-sm border-b-2 transition-colors relative ${
              activeTab === "pending"
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            Demandes ({pendingRequests.length})
            {pendingRequests.length > 0 && (
              <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full" />
            )}
          </button>
        )}
      </div>

      {/* Friends List */}
      {activeTab === "friends" && (
        <div className="space-y-2">
          {friends.length === 0 ? (
            <Card className="border-0 shadow-md">
              <CardContent className="p-8 text-center">
                <p className="text-muted-foreground">Aucun ami pour le moment</p>
              </CardContent>
            </Card>
          ) : (
            friends.map((friend) => (
              <Card key={friend.id} className="border-0 shadow-sm">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={friend.friendInfo.profilePicture} alt={friend.friendInfo.displayName} />
                      <AvatarFallback>
                        {friend.friendInfo.displayName.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="font-semibold truncate">{friend.friendInfo.displayName}</p>
                        {friend.friendInfo.isVerified && (
                          <Badge variant="default" className="bg-blue-500 text-xs px-1 py-0">
                            ✓
                          </Badge>
                        )}
                        {friend.friendInfo.isOnline && (
                          <span className="h-2 w-2 rounded-full bg-green-500" />
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground truncate">
                        @{friend.friendInfo.handle}
                      </p>
                      {friend.friendInfo.bio && (
                        <p className="text-xs text-muted-foreground mt-1 line-clamp-1">
                          {friend.friendInfo.bio}
                        </p>
                      )}
                    </div>

                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleSendMessage(friend.friendId)}
                      className="rounded-lg"
                    >
                      <MessageCircle className="h-4 w-4 mr-2" />
                      Message
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      )}

      {/* Pending Requests */}
      {activeTab === "pending" && (
        <div className="space-y-2">
          {pendingRequests.map((request) => (
            <Card key={request.id} className="border-0 shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={request.friendInfo.profilePicture} alt={request.friendInfo.displayName} />
                    <AvatarFallback>
                      {request.friendInfo.displayName.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold truncate">{request.friendInfo.displayName}</p>
                    <p className="text-xs text-muted-foreground truncate">
                      @{request.friendInfo.handle}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {request.requestedBy === currentUserId ? "Demande envoyée" : "Demande reçue"}
                    </p>
                  </div>

                  {request.requestedBy !== currentUserId && request.status === 'pending' && (
                    <div className="flex gap-2">
                      <Button
                        variant="default"
                        size="sm"
                        onClick={() => handleAcceptRequest(request.id)}
                        className="rounded-lg"
                      >
                        <Check className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="rounded-lg"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  )}
                  {request.requestedBy === currentUserId && request.status === 'pending' && (
                    <Badge variant="secondary">En attente</Badge>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}



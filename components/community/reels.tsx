"use client"

import { useState } from "react"
import { Heart, MessageCircle, Share2, MoreVertical, Play, Pause, Volume2, VolumeX } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/lib/language-context"

interface Reel {
  id: string
  userId: string
  username: string
  avatar: string
  video: string
  thumbnail: string
  caption: string
  likes: number
  comments: number
  shares: number
  isLiked: boolean
  timestamp: string
  club?: string
}

const mockReels: Reel[] = [
  {
    id: "1",
    userId: "user1",
    username: "Lotfi_ESS",
    avatar: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=100&q=80",
    video: "/basketball-center.jpg",
    thumbnail: "/basketball-center.jpg",
    caption: "Amazing goal from yesterday's match! 🔥 #ESS #Football",
    likes: 1240,
    comments: 89,
    shares: 45,
    isLiked: false,
    timestamp: "2h",
    club: "ESS",
  },
  {
    id: "2",
    userId: "user2",
    username: "Sara_Fan",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
    video: "/defender-portrait.jpg",
    thumbnail: "/defender-portrait.jpg",
    caption: "Behind the scenes at training 🏃‍♀️",
    likes: 890,
    comments: 56,
    shares: 23,
    isLiked: true,
    timestamp: "5h",
    club: "ESS",
  },
  {
    id: "3",
    userId: "user3",
    username: "Mohamed_Blue",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
    video: "/midfielder-portrait.jpg",
    thumbnail: "/midfielder-portrait.jpg",
    caption: "Match highlights compilation ⚽",
    likes: 2100,
    comments: 145,
    shares: 78,
    isLiked: false,
    timestamp: "1d",
  },
  {
    id: "4",
    userId: "user4",
    username: "Fatma_Star",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
    video: "/striker-portrait.jpg",
    thumbnail: "/striker-portrait.jpg",
    caption: "Fan celebration after the win! 🎉",
    likes: 1567,
    comments: 98,
    shares: 67,
    isLiked: true,
    timestamp: "3h",
  },
]

export function Reels() {
  const { t } = useLanguage()
  const [reels] = useState<Reel[]>(mockReels)
  const [playingId, setPlayingId] = useState<string | null>(null)
  const [muted, setMuted] = useState<boolean>(false)
  const [likedReels, setLikedReels] = useState<Set<string>>(new Set())

  const handleLike = (reelId: string) => {
    setLikedReels((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(reelId)) {
        newSet.delete(reelId)
      } else {
        newSet.add(reelId)
      }
      return newSet
    })
  }

  const handlePlayPause = (reelId: string) => {
    setPlayingId(playingId === reelId ? null : reelId)
  }

  return (
    <div className="space-y-4">
      {reels.map((reel) => {
        const isLiked = likedReels.has(reel.id) || reel.isLiked
        const isPlaying = playingId === reel.id

        return (
          <Card key={reel.id} className="border-0 shadow-sm overflow-hidden">
            <div className="relative aspect-[9/16] bg-black">
              {/* Video/Image */}
              <img
                src={reel.thumbnail || reel.video}
                alt={reel.caption}
                className="h-full w-full object-cover"
              />
              
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              {/* Play/Pause Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-16 w-16 rounded-full bg-background/50 text-foreground hover:bg-background/70"
                  onClick={() => handlePlayPause(reel.id)}
                >
                  {isPlaying ? (
                    <Pause className="h-8 w-8 fill-white" />
                  ) : (
                    <Play className="h-8 w-8 fill-white" />
                  )}
                </Button>
              </div>

              {/* Mute Button */}
              <Button
                size="icon"
                variant="ghost"
                className="absolute top-4 right-4 h-10 w-10 rounded-full bg-background/50 text-foreground hover:bg-background/70"
                onClick={() => setMuted(!muted)}
              >
                {muted ? (
                  <VolumeX className="h-5 w-5" />
                ) : (
                  <Volume2 className="h-5 w-5" />
                )}
              </Button>

              {/* Club Badge */}
              {reel.club && (
                <Badge className="absolute top-4 left-4 bg-primary border-0">
                  {reel.club}
                </Badge>
              )}

              {/* User Info */}
              <div className="absolute bottom-4 left-4 right-4">
                <div className="flex items-center gap-2 mb-2">
                  <Avatar className="h-8 w-8 border-2 border-white">
                    <AvatarImage src={reel.avatar} alt={reel.username} />
                    <AvatarFallback className="text-xs">{reel.username[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-semibold text-white">{reel.username}</p>
                    <p className="text-xs text-white/80">{reel.timestamp}</p>
                  </div>
                </div>
                <p className="text-sm text-foreground mb-3 line-clamp-2">{reel.caption}</p>
              </div>

              {/* Action Buttons */}
              <div className="absolute bottom-4 right-4 flex flex-col gap-4">
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-12 w-12 rounded-full bg-background/50 text-foreground hover:bg-background/70"
                  onClick={() => handleLike(reel.id)}
                >
                  <Heart className={`h-6 w-6 ${isLiked ? "fill-red-500 text-red-500" : ""}`} />
                </Button>
                <div className="text-center">
                  <p className="text-xs font-semibold text-white">{isLiked ? reel.likes + 1 : reel.likes}</p>
                </div>

                <Button
                  size="icon"
                  variant="ghost"
                  className="h-12 w-12 rounded-full bg-background/50 text-foreground hover:bg-background/70"
                >
                  <MessageCircle className="h-6 w-6" />
                </Button>
                <div className="text-center">
                  <p className="text-xs font-semibold text-white">{reel.comments}</p>
                </div>

                <Button
                  size="icon"
                  variant="ghost"
                  className="h-12 w-12 rounded-full bg-background/50 text-foreground hover:bg-background/70"
                >
                  <Share2 className="h-6 w-6" />
                </Button>
                <div className="text-center">
                  <p className="text-xs font-semibold text-white">{reel.shares}</p>
                </div>

                <Button
                  size="icon"
                  variant="ghost"
                  className="h-12 w-12 rounded-full bg-background/50 text-foreground hover:bg-background/70"
                >
                  <MoreVertical className="h-6 w-6" />
                </Button>
              </div>
            </div>
          </Card>
        )
      })}
    </div>
  )
}


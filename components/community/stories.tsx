"use client"

import { useState } from "react"
import { Plus, Play } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card } from "@/components/ui/card"
import { useLanguage } from "@/lib/language-context"

interface Story {
  id: string
  userId: string
  username: string
  avatar: string
  image: string
  viewed: boolean
  timestamp: string
}

const mockStories: Story[] = [
  {
    id: "1",
    userId: "user1",
    username: "Lotfi_ESS",
    avatar: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=100&q=80",
    image: "/basketball-center.jpg",
    viewed: false,
    timestamp: "2h",
  },
  {
    id: "2",
    userId: "user2",
    username: "Sara_Fan",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
    image: "/defender-portrait.jpg",
    viewed: false,
    timestamp: "5h",
  },
  {
    id: "3",
    userId: "user3",
    username: "Mohamed_Blue",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
    image: "/midfielder-portrait.jpg",
    viewed: true,
    timestamp: "1d",
  },
  {
    id: "4",
    userId: "user4",
    username: "Fatma_Star",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
    image: "/striker-portrait.jpg",
    viewed: false,
    timestamp: "3h",
  },
  {
    id: "5",
    userId: "user5",
    username: "Youssef_ESS",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80",
    image: "/football-coach-elderly.jpg",
    viewed: true,
    timestamp: "8h",
  },
]

export function Stories() {
  const { t } = useLanguage()
  const [stories] = useState<Story[]>(mockStories)

  const handleStoryClick = (story: Story) => {
    // Demo: Mark as viewed
    console.log("Viewing story:", story.id)
  }

  return (
    <div className="mb-4">
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide px-4">
        {/* Create Story */}
        <Card className="flex-shrink-0 w-20 border-0 shadow-sm cursor-pointer hover:scale-105 transition-transform">
          <div className="relative">
            <div className="aspect-[9/16] w-20 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex flex-col items-center justify-center">
              <div className="flex flex-col items-center gap-2">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center border-2 border-dashed border-primary/30">
                  <Plus className="h-6 w-6 text-primary" />
                </div>
                <span className="text-[10px] font-semibold text-center px-1">Your Story</span>
              </div>
            </div>
          </div>
        </Card>

        {/* Stories */}
        {stories.map((story) => (
          <Card
            key={story.id}
            className="flex-shrink-0 w-20 border-0 shadow-sm cursor-pointer hover:scale-105 transition-transform"
            onClick={() => handleStoryClick(story)}
          >
            <div className="relative">
              <div className="aspect-[9/16] w-20 rounded-xl overflow-hidden">
                <img
                  src={story.image || "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&q=80"}
                  alt={story.username}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>
              
              {/* Avatar */}
              <div className="absolute top-1 left-1/2 -translate-x-1/2">
                <div className={`relative ${story.viewed ? "opacity-50" : ""}`}>
                  <div className={`absolute inset-0 rounded-full ${story.viewed ? "" : "bg-gradient-to-r from-primary to-primary/50 p-0.5"}`}>
                    <div className="bg-background rounded-full p-0.5">
                      <Avatar className="h-10 w-10 border-2 border-background">
                        <AvatarImage src={story.avatar} alt={story.username} />
                        <AvatarFallback className="text-xs">{story.username[0]}</AvatarFallback>
                      </Avatar>
                    </div>
                  </div>
                </div>
              </div>

              {/* Username */}
              <div className="absolute bottom-1 left-0 right-0 px-1">
                <p className="text-[10px] font-semibold text-foreground text-center truncate drop-shadow-lg">
                  {story.username}
                </p>
              </div>

              {/* Play indicator for unviewed */}
              {!story.viewed && (
                <div className="absolute top-1 right-1">
                  <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}


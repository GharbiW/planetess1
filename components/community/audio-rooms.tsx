"use client"

import { useState } from "react"
import { Mic, MicOff, Users, Lock, Radio, Crown, Volume2, Hand } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useLanguage } from "@/lib/language-context"

interface AudioRoom {
  id: string
  title: string
  club: string
  clubColor: string
  host: {
    name: string
    avatar: string
    isVerified: boolean
  }
  speakers: Array<{
    id: string
    name: string
    avatar: string
    isMuted: boolean
    isSpeaking: boolean
  }>
  listeners: number
  isPrivate: boolean
  topic: string
}

const mockRooms: AudioRoom[] = [
  {
    id: "1",
    title: "Post-Match Discussion: ESS vs CA",
    club: "ESS",
    clubColor: "bg-primary",
    host: {
      name: "Lotfi_ESS",
      avatar: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=100&q=80",
      isVerified: true,
    },
    speakers: [
      {
        id: "s1",
        name: "Sara_Fan",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
        isMuted: false,
        isSpeaking: true,
      },
      {
        id: "s2",
        name: "Mohamed_Blue",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
        isMuted: true,
        isSpeaking: false,
      },
    ],
    listeners: 124,
    isPrivate: false,
    topic: "Football",
  },
  {
    id: "2",
    title: "Transfer Window Analysis",
    club: "EST",
    clubColor: "bg-red-500",
    host: {
      name: "Youssef_EST",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80",
      isVerified: false,
    },
    speakers: [
      {
        id: "s3",
        name: "Fatma_Star",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
        isMuted: false,
        isSpeaking: false,
      },
    ],
    listeners: 89,
    isPrivate: false,
    topic: "Mercato",
  },
  {
    id: "3",
    title: "Handball Team Strategy",
    club: "ESS",
    clubColor: "bg-primary",
    host: {
      name: "Coach_Toni",
      avatar: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=100&q=80",
      isVerified: true,
    },
    speakers: [],
    listeners: 45,
    isPrivate: true,
    topic: "Handball",
  },
  {
    id: "4",
    title: "Youth Academy Updates",
    club: "CSS",
    clubColor: "bg-blue-500",
    host: {
      name: "Academy_Director",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
      isVerified: true,
    },
    speakers: [
      {
        id: "s4",
        name: "Player_U19",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80",
        isMuted: false,
        isSpeaking: true,
      },
    ],
    listeners: 67,
    isPrivate: false,
    topic: "Academy",
  },
]

export function AudioRooms() {
  const { t } = useLanguage()
  const [rooms] = useState<AudioRoom[]>(mockRooms)
  const [joinedRoom, setJoinedRoom] = useState<string | null>(null)

  const handleJoinRoom = (roomId: string) => {
    setJoinedRoom(roomId)
    console.log("Joined room:", roomId)
  }

  const handleLeaveRoom = () => {
    setJoinedRoom(null)
  }

  return (
    <div className="space-y-4">
      {/* Create Room Button */}
      <Card className="border-0 shadow-sm bg-gradient-to-r from-primary/10 to-primary/5">
        <CardContent className="p-4">
          <Button className="w-full rounded-xl bg-primary hover:bg-primary/90" size="lg">
            <Radio className="h-5 w-5 mr-2" />
            Start a Room
          </Button>
        </CardContent>
      </Card>

      {/* Active Rooms */}
      <div className="space-y-3">
        {rooms.map((room) => (
          <Card
            key={room.id}
            className={`border-0 shadow-sm hover:shadow-md transition-all cursor-pointer ${
              joinedRoom === room.id ? "ring-2 ring-primary" : ""
            }`}
            onClick={() => handleJoinRoom(room.id)}
          >
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                {/* Club Badge */}
                <div className={`flex-shrink-0 h-12 w-12 rounded-xl ${room.clubColor} flex items-center justify-center text-foreground font-bold text-sm shadow-lg`}>
                  {room.club}
                </div>

                <div className="flex-1 min-w-0">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-bold text-sm truncate">{room.title}</h3>
                        {room.isPrivate && (
                          <Lock className="h-3 w-3 text-muted-foreground flex-shrink-0" />
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-xs rounded-lg">
                          {room.topic}
                        </Badge>
                        <span className="text-xs text-muted-foreground">•</span>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Users className="h-3 w-3" />
                          <span>{room.listeners}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Host */}
                  <div className="flex items-center gap-2 mb-3">
                    <Avatar className="h-6 w-6 border border-primary/20">
                      <AvatarImage src={room.host.avatar} alt={room.host.name} />
                      <AvatarFallback className="text-[8px]">{room.host.name[0]}</AvatarFallback>
                    </Avatar>
                    <span className="text-xs text-muted-foreground">
                      Hosted by <span className="font-semibold text-foreground">{room.host.name}</span>
                    </span>
                    {room.host.isVerified && (
                      <Crown className="h-3 w-3 text-yellow-500" />
                    )}
                  </div>

                  {/* Speakers */}
                  {room.speakers.length > 0 && (
                    <div className="flex items-center gap-2">
                      <div className="flex -space-x-2">
                        {room.speakers.slice(0, 3).map((speaker) => (
                          <div key={speaker.id} className="relative">
                            <Avatar className="h-8 w-8 border-2 border-background">
                              <AvatarImage src={speaker.avatar} alt={speaker.name} />
                              <AvatarFallback className="text-[8px]">{speaker.name[0]}</AvatarFallback>
                            </Avatar>
                            {speaker.isSpeaking && (
                              <div className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-green-500 border-2 border-background animate-pulse">
                                <Volume2 className="h-1.5 w-1.5 text-foreground m-0.5" />
                              </div>
                            )}
                            {speaker.isMuted && (
                              <div className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-red-500 border-2 border-background">
                                <MicOff className="h-1.5 w-1.5 text-foreground m-0.5" />
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {room.speakers.length} {room.speakers.length === 1 ? "speaker" : "speakers"}
                      </span>
                    </div>
                  )}

                  {/* Join Button */}
                  {joinedRoom === room.id ? (
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full mt-3 rounded-xl"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleLeaveRoom()
                      }}
                    >
                      <MicOff className="h-4 w-4 mr-2" />
                      Leave Room
                    </Button>
                  ) : (
                    <Button
                      size="sm"
                      className="w-full mt-3 rounded-xl bg-primary hover:bg-primary/90"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleJoinRoom(room.id)
                      }}
                    >
                      <Radio className="h-4 w-4 mr-2" />
                      Join Room
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}


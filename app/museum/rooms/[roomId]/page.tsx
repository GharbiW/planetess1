"use client"

import { ArrowLeft, Info } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { AppShell } from "@/components/fan/app-shell"
import { dataRepo } from "@/lib/repo/data"
import { useEffect, useState } from "react"
import type { MuseumRoom, Exhibit } from "@/types"
import { notFound } from "next/navigation"

export default function RoomPage({ params }: { params: { roomId: string } }) {
  const [room, setRoom] = useState<MuseumRoom | null>(null)
  const [exhibits, setExhibits] = useState<Exhibit[]>([])

  useEffect(() => {
    const roomData = dataRepo.getMuseumRoom(params.roomId)
    if (!roomData) {
      notFound()
    }
    
    setRoom(roomData)
    setExhibits(dataRepo.getExhibitsByRoom(params.roomId))
  }, [params.roomId])

  if (!room) return null

  return (
    <AppShell>
      <div className="min-h-screen bg-gradient-to-b from-background to-secondary/30 pb-24">
        {/* Header */}
        <div className="p-6">
          <Link href="/museum/rooms">
            <Button variant="ghost" size="sm" className="mb-4">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Retour aux salles
            </Button>
          </Link>
          
          <h1 className="text-2xl font-bold mb-2">{room.title}</h1>
          <p className="text-muted-foreground">{room.description}</p>
        </div>

        {/* Exhibits Grid */}
        <div className="px-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          {exhibits.map((exhibit) => (
            <Link key={exhibit.id} href={`/museum/exhibits/${exhibit.id}`}>
              <Card className="interactive-card overflow-hidden border-0 shadow-md h-full">
                <div className="relative h-48 bg-gradient-to-br from-secondary to-muted">
                  {exhibit.media.image && (
                    <img
                      src={exhibit.media.image}
                      alt={exhibit.title}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <Badge className="absolute top-3 left-3 bg-white/90 text-foreground border-0">
                    {exhibit.year}
                  </Badge>
                </div>
                
                <div className="p-4">
                  <h3 className="font-bold mb-2 line-clamp-2">{exhibit.title}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-3">
                    {exhibit.shortDesc}
                  </p>
                  
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {exhibit.tags.slice(0, 3).map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs rounded-full">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>

        {exhibits.length === 0 && (
          <div className="px-4 text-center py-12">
            <Info className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground">Aucune œuvre dans cette salle pour le moment</p>
          </div>
        )}
      </div>
    </AppShell>
  )
}


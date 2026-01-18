"use client"

import { Trophy, MapPin, TrendingUp } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import Image from "next/image"
import type { MercatoPlayer } from "@/types"

interface PlayerCardProps {
  player: MercatoPlayer
  voteCount?: number
  rank?: number
  percentage?: number
  showRanking?: boolean
}

export function PlayerCard({ player, voteCount, rank, percentage, showRanking = false }: PlayerCardProps) {
  const positionLabels = {
    forward: "Attaquant",
    midfielder: "Milieu",
    defender: "Défenseur",
    goalkeeper: "Gardien",
    winger: "Ailier"
  }

  return (
    <Link href={`/mercato/players/${player.id}`}>
      <Card className="group relative overflow-hidden border-0 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer h-full">
        <div className="relative h-48 w-full overflow-hidden">
          <Image
            src={player.photo || '/placeholder-user.jpg'}
            alt={player.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
          
          {showRanking && rank !== undefined && (
            <div className="absolute top-4 left-4">
              <Badge className="bg-primary text-white text-lg font-bold px-3 py-1">
                #{rank}
              </Badge>
            </div>
          )}
          
          <div className="absolute bottom-4 left-4 right-4">
            <h3 className="text-xl font-bold text-foreground mb-1">{player.name}</h3>
            <Badge variant="secondary" className="mb-2">
              {positionLabels[player.position]}
            </Badge>
            {voteCount !== undefined && (
              <div className="flex items-center gap-2 text-foreground text-sm mt-2">
                <Trophy className="h-4 w-4" />
                <span className="font-semibold">{voteCount.toLocaleString()} vote{voteCount > 1 ? 's' : ''}</span>
                {percentage !== undefined && (
                  <span className="text-white/80">({percentage.toFixed(1)}%)</span>
                )}
              </div>
            )}
          </div>
        </div>
        
        <CardContent className="p-4 space-y-3">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="h-4 w-4" />
              <span>{player.club}</span>
            </div>
            <Badge variant="outline">{player.marketValueLabel}</Badge>
          </div>
          
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>{player.age} ans</span>
            <span>•</span>
            <span>{player.nationality}</span>
          </div>

          {player.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {player.tags.slice(0, 3).map((tag) => (
                <Badge key={tag} variant="outline" className="text-xs">
                  {tag}
                </Badge>
              ))}
              {player.tags.length > 3 && (
                <Badge variant="outline" className="text-xs">
                  +{player.tags.length - 3}
                </Badge>
              )}
            </div>
          )}

          {percentage !== undefined && showRanking && (
            <div className="pt-2">
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-muted-foreground">Progression</span>
                <span className="font-semibold">{percentage.toFixed(1)}%</span>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary transition-all duration-500"
                  style={{ width: `${Math.min(percentage, 100)}%` }}
                />
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </Link>
  )
}



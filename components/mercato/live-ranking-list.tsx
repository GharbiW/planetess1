"use client"

import { Trophy, Medal, Award } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { mercatoRepo } from "@/lib/mercato/repo"
import { PlayerCard } from "./player-card"
import type { VoteTally, MercatoWindow } from "@/types"
import { useState, useEffect } from "react"

interface LiveRankingListProps {
  windowId: string
  limit?: number
  showPlayers?: boolean
}

export function LiveRankingList({ windowId, limit = 10, showPlayers = true }: LiveRankingListProps) {
  const [tally, setTally] = useState<VoteTally[]>([])
  const [players, setPlayers] = useState<Map<string, any>>(new Map())

  useEffect(() => {
    const updateTally = () => {
      const newTally = mercatoRepo.getLiveTally(windowId)
      setTally(newTally.slice(0, limit))
      
      // Load player data
      const playersMap = new Map()
      newTally.slice(0, limit).forEach(item => {
        const player = mercatoRepo.getPlayer(item.playerId)
        if (player) {
          playersMap.set(item.playerId, player)
        }
      })
      setPlayers(playersMap)
    }

    updateTally()
    
    // Listen for vote updates
    const handleUpdate = () => updateTally()
    // Use globalThis.window to avoid shadowing issues
    const globalWindow = typeof globalThis !== 'undefined' ? globalThis.window : undefined
    if (globalWindow) {
      globalWindow.addEventListener('mercatoVoteUpdated', handleUpdate)
    }
    
    // Also update every 5 seconds for "live" feel
    const interval = setInterval(updateTally, 5000)
    
    return () => {
      if (globalWindow) {
        globalWindow.removeEventListener('mercatoVoteUpdated', handleUpdate)
      }
      clearInterval(interval)
    }
  }, [windowId, limit])

  if (tally.length === 0) {
    return (
      <Card className="border-0 shadow-md">
        <CardContent className="p-8 text-center">
          <Trophy className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
          <p className="text-muted-foreground">Aucun vote pour le moment</p>
        </CardContent>
      </Card>
    )
  }

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Medal className="h-5 w-5 text-amber-500 fill-amber-500" />
    if (rank === 2) return <Medal className="h-5 w-5 text-gray-400 fill-gray-400" />
    if (rank === 3) return <Medal className="h-5 w-5 text-amber-700 fill-amber-700" />
    return <Award className="h-5 w-5 text-muted-foreground" />
  }

  const totalVotes = tally.reduce((sum, t) => sum + t.votes, 0)

  return (
    <div className="space-y-3">
      {tally.map((item, index) => {
        const rank = index + 1
        const player = players.get(item.playerId)
        
        if (!player) return null

        return (
          <Card key={item.playerId} className="border-0 shadow-md">
            <CardContent className="p-4">
              <div className="flex items-start gap-4">
                <div className="flex items-center justify-center shrink-0">
                  {getRankIcon(rank)}
                  <span className="ml-2 text-2xl font-bold w-8 text-center">#{rank}</span>
                </div>
                
                {showPlayers ? (
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <h3 className="font-bold text-lg">{player.name}</h3>
                        <p className="text-sm text-muted-foreground">{player.club} • {player.position}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-lg">{item.votes.toLocaleString()}</p>
                        <p className="text-xs text-muted-foreground">{item.percentage.toFixed(1)}%</p>
                      </div>
                    </div>
                    <Progress value={item.percentage} className="h-2" />
                  </div>
                ) : (
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-bold">{player.name}</h3>
                      <Badge variant="outline">
                        {item.votes.toLocaleString()} vote{item.votes > 1 ? 's' : ''}
                      </Badge>
                    </div>
                    <Progress value={item.percentage} className="h-2" />
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        )
      })}
      
      {totalVotes > 0 && (
        <div className="text-center text-sm text-muted-foreground pt-2">
          Total: {totalVotes.toLocaleString()} {totalVotes === 1 ? 'vote' : 'votes'}
        </div>
      )}
    </div>
  )
}


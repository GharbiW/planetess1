"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { ArrowLeft, Trophy, Medal, Calendar, Users, Share2 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { AppShell } from "@/components/fan/app-shell"
import { ShareResults } from "@/components/mercato/share-results"
import { Milestones } from "@/components/mercato/milestones"
import { mercatoRepo } from "@/lib/mercato/repo"
import type { MercatoWindow, VoteTally } from "@/types"
import { format } from "date-fns"
import { fr } from "date-fns/locale"
import Link from "next/link"
import Image from "next/image"

export default function MercatoResultsPage() {
  const params = useParams()
  const router = useRouter()
  const windowId = params.windowId as string

  const [window, setWindow] = useState<MercatoWindow | null>(null)
  const [tally, setTally] = useState<VoteTally[]>([])
  const [participation, setParticipation] = useState<any>(null)

  useEffect(() => {
    const windowData = mercatoRepo.getWindow(windowId)
    if (!windowData) {
      router.push("/mercato")
      return
    }
    
    setWindow(windowData)
    const finalTally = mercatoRepo.getLiveTally(windowId)
    setTally(finalTally.slice(0, 10)) // Top 10
    
    const stats = mercatoRepo.getParticipation(windowId)
    setParticipation(stats)
  }, [windowId, router])

  if (!window || !participation) {
    return (
      <AppShell>
        <div className="min-h-screen bg-gradient-to-b from-background to-secondary/30 pb-24">
          <div className="p-6 text-center">
            <p className="text-muted-foreground">Chargement...</p>
          </div>
        </div>
      </AppShell>
    )
  }

  const winner = tally[0]
  const winnerPlayer = winner ? mercatoRepo.getPlayer(winner.playerId) : null
  const startDate = new Date(window.startAt)
  const endDate = new Date(window.endAt)

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Medal className="h-6 w-6 text-amber-500 fill-amber-500" />
    if (rank === 2) return <Medal className="h-6 w-6 text-gray-400 fill-gray-400" />
    if (rank === 3) return <Medal className="h-6 w-6 text-amber-700 fill-amber-700" />
    return <Trophy className="h-6 w-6 text-muted-foreground" />
  }

  return (
    <AppShell>
      <div className="min-h-screen bg-gradient-to-b from-background to-secondary/30 pb-24">
        <div className="p-4 space-y-4">
          {/* Header */}
          <div className="flex items-center gap-3">
            <Link href="/mercato">
              <Button variant="ghost" size="sm" className="rounded-xl">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Retour
              </Button>
            </Link>
            <div className="flex-1">
              <h1 className="text-xl font-bold">Résultats</h1>
              <p className="text-sm text-muted-foreground">{window.name}</p>
            </div>
            <Badge variant="secondary">Fermé</Badge>
          </div>

          {/* Winner Banner */}
          {winnerPlayer && (
            <Card className="border-0 shadow-xl bg-gradient-to-br from-amber-500/10 via-amber-500/5 to-background">
              <CardContent className="p-6">
                <div className="text-center mb-4">
                  <Badge className="mb-3 bg-amber-500 text-white">
                    <Trophy className="mr-2 h-4 w-4" />
                    Joueur plébiscité
                  </Badge>
                  <h2 className="text-2xl font-bold mb-2">{winnerPlayer.name}</h2>
                  <p className="text-muted-foreground">
                    {winner.votes.toLocaleString()} votes • {winner.percentage.toFixed(1)}% des votes
                  </p>
                </div>
                
                <div className="relative h-48 w-full rounded-xl overflow-hidden mb-4">
                  <Image
                    src={winnerPlayer.photo || 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80'}
                    alt={winnerPlayer.name}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-white/90 text-foreground text-lg px-3 py-1">
                      #{1}
                    </Badge>
                  </div>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Club</span>
                    <span className="font-semibold">{winnerPlayer.club}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Position</span>
                    <Badge variant="outline">{winnerPlayer.position}</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Valeur estimée</span>
                    <span className="font-semibold">{winnerPlayer.marketValueLabel}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Final Ranking Top 10 */}
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Trophy className="h-5 w-5" />
                Classement final (Top 10)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {tally.map((item, index) => {
                  const rank = index + 1
                  const player = mercatoRepo.getPlayer(item.playerId)
                  if (!player) return null

                  return (
                    <div
                      key={item.playerId}
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-secondary/50 transition-colors"
                    >
                      <div className="flex items-center gap-2 shrink-0 w-12">
                        {getRankIcon(rank)}
                        <span className="font-bold">#{rank}</span>
                      </div>
                      
                      <div className="relative h-12 w-12 rounded-lg overflow-hidden shrink-0">
                        <Image
                          src={player.photo || 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80'}
                          alt={player.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold truncate">{player.name}</h3>
                        <p className="text-xs text-muted-foreground truncate">
                          {player.club} • {player.position}
                        </p>
                      </div>
                      
                      <div className="text-right shrink-0">
                        <p className="font-bold">{item.votes.toLocaleString()}</p>
                        <p className="text-xs text-muted-foreground">{item.percentage.toFixed(1)}%</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Timeline Recap */}
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Récapitulatif
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Période</span>
                <span className="text-sm font-semibold">
                  {format(startDate, "d MMM yyyy", { locale: fr })} - {format(endDate, "d MMM yyyy", { locale: fr })}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Total de votes</span>
                <span className="text-sm font-semibold">{participation.totalVotes.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Participations</span>
                <span className="text-sm font-semibold">{participation.uniqueVoters.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Candidats</span>
                <span className="text-sm font-semibold">{tally.length}</span>
              </div>
            </CardContent>
          </Card>

          {/* Milestones */}
          <Milestones stats={participation} />

          {/* Share Results */}
          <ShareResults window={window} top3={tally.slice(0, 3)} />
        </div>
      </div>
    </AppShell>
  )
}


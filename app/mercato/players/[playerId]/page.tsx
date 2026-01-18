"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { ArrowLeft, Trophy, MapPin, CheckCircle, AlertTriangle, TrendingUp } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { AppShell } from "@/components/fan/app-shell"
import { VoteButton } from "@/components/mercato/vote-button"
import { CountdownTimer } from "@/components/mercato/countdown-timer"
import { DonationForm } from "@/components/mercato/donation-form"
import { mercatoRepo } from "@/lib/mercato/repo"
import type { MercatoPlayer, MercatoWindow } from "@/types"
import Image from "next/image"
import Link from "next/link"

export default function PlayerProfilePage() {
  const params = useParams()
  const router = useRouter()
  const playerId = params.playerId as string

  const [player, setPlayer] = useState<MercatoPlayer | null>(null)
  const [windows, setWindows] = useState<MercatoWindow[]>([])
  const [currentWindow, setCurrentWindow] = useState<MercatoWindow | null>(null)
  const [userVote, setUserVote] = useState<string | null>(null)
  const [voteCount, setVoteCount] = useState<number>(0)
  const [percentage, setPercentage] = useState<number>(0)
  const [rank, setRank] = useState<number | null>(null)

  useEffect(() => {
    const playerData = mercatoRepo.getPlayer(playerId)
    if (!playerData) {
      router.push("/mercato")
      return
    }
    
    setPlayer(playerData)
    
    // Find which windows include this player
    const allWindows = mercatoRepo.getWindows()
    const playerWindows = allWindows.filter(window => {
      const candidates = mercatoRepo.getCandidates(window.id)
      return candidates.some(p => p.id === playerId)
    })
    setWindows(playerWindows)
    
    // Get current/active window for this player
    const liveWindow = playerWindows.find(w => w.status === 'live')
    const upcomingWindow = playerWindows.find(w => w.status === 'upcoming')
    const activeWindow = liveWindow || upcomingWindow
    setCurrentWindow(activeWindow || null)
    
    // Get vote data if window is active
    if (activeWindow) {
      const userVoteData = mercatoRepo.getUserVote(activeWindow.id)
      setUserVote(userVoteData?.playerId || null)
      
      updateVoteStats(activeWindow.id)
    }

    // Listen for vote updates
    const handleUpdate = () => {
      if (activeWindow) {
        updateVoteStats(activeWindow.id)
        const userVoteData = mercatoRepo.getUserVote(activeWindow.id)
        setUserVote(userVoteData?.playerId || null)
      }
    }

    // Use globalThis.window to avoid shadowing issues
    const globalWindow = typeof globalThis !== 'undefined' ? globalThis.window : undefined
    if (globalWindow) {
      globalWindow.addEventListener('mercatoVoteUpdated', handleUpdate)
    }
    const interval = setInterval(() => {
      if (activeWindow) updateVoteStats(activeWindow.id)
    }, 5000)
    
    return () => {
      if (globalWindow) {
        globalWindow.removeEventListener('mercatoVoteUpdated', handleUpdate)
      }
      clearInterval(interval)
    }
  }, [playerId, router])

  const updateVoteStats = (windowId: string) => {
    const tally = mercatoRepo.getLiveTally(windowId)
    const playerTally = tally.find(t => t.playerId === playerId)
    
    if (playerTally) {
      setVoteCount(playerTally.votes)
      setPercentage(playerTally.percentage)
      setRank(tally.findIndex(t => t.playerId === playerId) + 1)
    } else {
      setVoteCount(0)
      setPercentage(0)
      setRank(null)
    }
  }

  if (!player) {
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

  const positionLabels = {
    forward: "Attaquant",
    midfielder: "Milieu",
    defender: "Défenseur",
    goalkeeper: "Gardien",
    winger: "Ailier"
  }

  const handleVoteSuccess = () => {
    if (currentWindow) {
      updateVoteStats(currentWindow.id)
      const userVoteData = mercatoRepo.getUserVote(currentWindow.id)
      setUserVote(userVoteData?.playerId || null)
    }
  }

  return (
    <AppShell>
      <div className="min-h-screen bg-gradient-to-b from-background to-secondary/30 pb-24">
        <div className="p-4 space-y-4">
          {/* Header */}
          <div className="flex items-center gap-3">
            <Link href={currentWindow ? `/mercato/windows/${currentWindow.id}` : '/mercato'}>
              <Button variant="ghost" size="sm" className="rounded-xl">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Retour
              </Button>
            </Link>
            <div className="flex-1">
              <h1 className="text-xl font-bold">{player.name}</h1>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative h-64 bg-gradient-to-br from-secondary to-muted rounded-xl overflow-hidden">
            <Image
              src={player.photo || 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80'}
              alt={player.name}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              <Badge className="mb-2 bg-white/90 text-foreground border-0">
                {positionLabels[player.position]}
              </Badge>
              <h2 className="text-2xl font-bold text-foreground mb-1">{player.name}</h2>
              <div className="flex items-center gap-2 text-white/90 text-sm">
                <MapPin className="h-4 w-4" />
                <span>{player.club}</span>
                <span>•</span>
                <span>{player.nationality}</span>
              </div>
            </div>
          </div>

          {/* Current Window Countdown & Vote Stats */}
          {currentWindow && (
            <>
              <CountdownTimer window={currentWindow} />
              
              {(voteCount > 0 || rank) && (
                <Card className="border-0 shadow-md">
                  <CardContent className="p-4">
                    <div className="grid grid-cols-3 gap-4 text-center">
                      {rank && (
                        <div>
                          <p className="text-2xl font-bold">#{rank}</p>
                          <p className="text-xs text-muted-foreground">Position</p>
                        </div>
                      )}
                      <div>
                        <p className="text-2xl font-bold">{voteCount.toLocaleString()}</p>
                        <p className="text-xs text-muted-foreground">Votes</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold">{percentage.toFixed(1)}%</p>
                        <p className="text-xs text-muted-foreground">Part</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Vote Button */}
              <VoteButton
                window={currentWindow}
                player={player}
                currentVote={userVote}
                onVoteSuccess={handleVoteSuccess}
              />

              {/* Donation Form for this player */}
              <DonationForm
                window={currentWindow}
                selectedPlayer={player}
                onDonationSuccess={() => {
                  // Trigger update event
                  if (typeof globalThis !== 'undefined' && globalThis.window) {
                    globalThis.window.dispatchEvent(new Event('mercatoDonationUpdated'))
                  }
                }}
              />
            </>
          )}

          {/* Player Info */}
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle className="text-lg">Informations</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-semibold text-muted-foreground mb-1">Âge</p>
                  <p className="font-semibold">{player.age} ans</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-muted-foreground mb-1">Nationalité</p>
                  <p className="font-semibold">{player.nationality}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-muted-foreground mb-1">Club actuel</p>
                  <p className="font-semibold">{player.club}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-muted-foreground mb-1">Valeur estimée</p>
                  <Badge variant="outline">{player.marketValueLabel}</Badge>
                </div>
              </div>

              {player.tags.length > 0 && (
                <div>
                  <p className="text-sm font-semibold text-muted-foreground mb-2">Caractéristiques</p>
                  <div className="flex flex-wrap gap-2">
                    {player.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Highlights */}
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Présentation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed whitespace-pre-wrap">
                {player.highlightsText}
              </p>
            </CardContent>
          </Card>

          {/* Strengths */}
          <Card className="border-0 shadow-md bg-green-500/5">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-500" />
                Points forts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {player.strengths.map((strength, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />
                    <span>{strength}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Risks */}
          <Card className="border-0 shadow-md bg-amber-500/5">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-amber-500" />
                Risques / Points d'attention
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {player.risks.map((risk, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    <AlertTriangle className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                    <span>{risk}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppShell>
  )
}


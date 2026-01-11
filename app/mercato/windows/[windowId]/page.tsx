"use client"

import { useState, useEffect, useCallback } from "react"
import { useParams, useRouter } from "next/navigation"
import { ArrowLeft, Users, Trophy, FileText, Filter, ArrowUpDown } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { PageHeader } from "@/components/page-header"
import { BottomNav } from "@/components/bottom-nav"
import { CountdownTimer } from "@/components/mercato/countdown-timer"
import { PlayerCard } from "@/components/mercato/player-card"
import { LiveRankingList } from "@/components/mercato/live-ranking-list"
import { Milestones } from "@/components/mercato/milestones"
import { DonationProgress } from "@/components/mercato/donation-progress"
import { DonationForm } from "@/components/mercato/donation-form"
import { RecentDonations } from "@/components/mercato/recent-donations"
import { mercatoRepo } from "@/lib/mercato/repo"
import { useLanguage } from "@/lib/language-context"
import type { MercatoWindow, MercatoPlayer, VoteTally } from "@/types"

export default function MercatoWindowDetailPage() {
  const { t } = useLanguage()
  const params = useParams()
  const router = useRouter()
  const windowId = params.windowId as string

  const [mercatoWindow, setMercatoWindow] = useState<MercatoWindow | null>(null)
  const [candidates, setCandidates] = useState<MercatoPlayer[]>([])
  const [filteredCandidates, setFilteredCandidates] = useState<MercatoPlayer[]>([])
  const [tally, setTally] = useState<VoteTally[]>([])
  const [userVote, setUserVote] = useState<string | null>(null)
  const [positionFilter, setPositionFilter] = useState<string>("all")
  const [sortOrder, setSortOrder] = useState<"votes" | "name">("votes")
  const [activeTab, setActiveTab] = useState("candidates")

  // Memoize the filter function
  const updateFilteredCandidates = useCallback((newTally: VoteTally[], candidatesList: MercatoPlayer[]) => {
    let filtered = [...candidatesList]
    
    // Filter by position
    if (positionFilter !== "all") {
      filtered = filtered.filter(p => p.position === positionFilter)
    }
    
    // Sort
    filtered.sort((a, b) => {
      const aTally = newTally.find(t => t.playerId === a.id)
      const bTally = newTally.find(t => t.playerId === b.id)
      const aVotes = aTally?.votes || 0
      const bVotes = bTally?.votes || 0
      
      if (sortOrder === "votes") {
        return bVotes - aVotes
      } else {
        return a.name.localeCompare(b.name)
      }
    })
    
    setFilteredCandidates(filtered)
  }, [positionFilter, sortOrder])

  useEffect(() => {
    const windowData = mercatoRepo.getWindow(windowId)
    if (!windowData) {
      router.push("/mercato")
      return
    }

    setMercatoWindow(windowData)
    const candidatesData = mercatoRepo.getCandidates(windowId)
    setCandidates(candidatesData)

    const userVoteData = mercatoRepo.getUserVote(windowId)
    setUserVote(userVoteData?.playerId || null)

    const newTally = mercatoRepo.getLiveTally(windowId)
    setTally(newTally)
    updateFilteredCandidates(newTally, candidatesData)
  }, [windowId, router, updateFilteredCandidates])

  useEffect(() => {
    // Listen for vote updates
    const handleUpdate = () => {
      const newTally = mercatoRepo.getLiveTally(windowId)
      setTally(newTally)
      const userVoteData = mercatoRepo.getUserVote(windowId)
      setUserVote(userVoteData?.playerId || null)
      
      // Update filtered candidates
      updateFilteredCandidates(newTally, candidates)
    }

    // Use globalThis.window to avoid shadowing issues
    const globalWindow = typeof globalThis !== 'undefined' ? globalThis.window : undefined
    if (globalWindow) {
      globalWindow.addEventListener('mercatoVoteUpdated', handleUpdate)
    }
    const interval = setInterval(() => {
      const newTally = mercatoRepo.getLiveTally(windowId)
      setTally(newTally)
      updateFilteredCandidates(newTally, candidates)
    }, 5000) // Update every 5 seconds
    
    return () => {
      if (globalWindow) {
        globalWindow.removeEventListener('mercatoVoteUpdated', handleUpdate)
      }
      clearInterval(interval)
    }
  }, [windowId, candidates, updateFilteredCandidates])

  useEffect(() => {
    if (candidates.length > 0) {
      updateFilteredCandidates(tally, candidates)
    }
  }, [positionFilter, sortOrder, candidates, tally, updateFilteredCandidates])

  if (!mercatoWindow) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background to-secondary/30 pb-24">
        <PageHeader title="Mercato" backHref="/mercato" />
        <div className="p-6 text-center">
          <p className="text-muted-foreground">Chargement...</p>
        </div>
        <BottomNav />
      </div>
    )
  }

  const participation = mercatoRepo.getParticipation(windowId)
  const canVote = mercatoWindow.status === 'live'

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/30 pb-24">
      <PageHeader 
        title={mercatoWindow.name} 
        subtitle={mercatoWindow.season}
        backHref="/mercato"
      />
      
      <div className="p-4 space-y-4">

          {/* Countdown */}
          <CountdownTimer window={mercatoWindow} />

          {/* Participation Counter */}
          <Card className="border-0 shadow-md">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-semibold">{participation.totalVotes.toLocaleString()}</p>
                    <p className="text-xs text-muted-foreground">Votes totaux</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold">{participation.uniqueVoters.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground">Participations</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* User Vote Status */}
          {userVote && canVote && (
            <Card className="border-0 shadow-md bg-primary/5">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold">Votre vote actuel</p>
                    <p className="text-sm text-muted-foreground">
                      {mercatoRepo.getPlayer(userVote)?.name || "Chargement..."}
                    </p>
                  </div>
                  <Badge variant="default">Actif</Badge>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  Vous pouvez modifier votre vote à tout moment avant la fin du mercato
                </p>
              </CardContent>
            </Card>
          )}

          {/* Donation Progress & Form */}
          <DonationProgress window={mercatoWindow} />
          <DonationForm 
            window={mercatoWindow} 
            onDonationSuccess={() => {
              // Trigger update event
              if (typeof globalThis !== 'undefined' && globalThis.window) {
                globalThis.window.dispatchEvent(new Event('mercatoDonationUpdated'))
              }
            }}
          />

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <div className="sticky top-16 z-40 glass border-b border-border/50">
              <div className="px-4 pt-4">
                <TabsList className="grid w-full grid-cols-3 rounded-2xl bg-secondary p-1">
                  <TabsTrigger value="candidates" className="rounded-xl">
                    Candidats
                  </TabsTrigger>
                  <TabsTrigger value="ranking" className="rounded-xl">
                    <Trophy className="mr-2 h-4 w-4" />
                    Classement
                  </TabsTrigger>
                  <TabsTrigger value="rules" className="rounded-xl">
                    <FileText className="mr-2 h-4 w-4" />
                    Règles
                  </TabsTrigger>
                </TabsList>
              </div>
            </div>

            {/* Candidates Tab */}
            <TabsContent value="candidates" className="mt-4 space-y-4">
              {/* Filters */}
              <div className="px-4 space-y-3">
                <Card className="p-4 border-0 shadow-md">
                  <div className="flex flex-col sm:flex-row gap-3">
                    <div className="flex-1">
                      <label className="text-xs font-semibold mb-2 block flex items-center gap-2">
                        <Filter className="h-3 w-3" />
                        Position
                      </label>
                      <Select value={positionFilter} onValueChange={setPositionFilter}>
                        <SelectTrigger className="rounded-lg">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">Toutes</SelectItem>
                          <SelectItem value="forward">Attaquant</SelectItem>
                          <SelectItem value="midfielder">Milieu</SelectItem>
                          <SelectItem value="defender">Défenseur</SelectItem>
                          <SelectItem value="goalkeeper">Gardien</SelectItem>
                          <SelectItem value="winger">Ailier</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="w-full sm:w-auto">
                      <label className="text-xs font-semibold mb-2 block flex items-center gap-2">
                        <ArrowUpDown className="h-3 w-3" />
                        Trier
                      </label>
                      <Select value={sortOrder} onValueChange={(v) => setSortOrder(v as typeof sortOrder)}>
                        <SelectTrigger className="w-full sm:w-[150px] rounded-lg">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="votes">Par votes</SelectItem>
                          <SelectItem value="name">A-Z</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Candidates Grid */}
              <div className="px-4">
                {filteredCandidates.length === 0 ? (
                  <Card className="border-0 shadow-md">
                    <CardContent className="p-8 text-center">
                      <p className="text-muted-foreground">Aucun candidat trouvé avec ces filtres.</p>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredCandidates.map((player) => {
                      const playerTally = tally.find(t => t.playerId === player.id)
                      const rank = tally.findIndex(t => t.playerId === player.id) + 1
                      
                      return (
                        <PlayerCard
                          key={player.id}
                          player={player}
                          voteCount={playerTally?.votes}
                          rank={rank > 0 ? rank : undefined}
                          percentage={playerTally?.percentage}
                          showRanking={true}
                        />
                      )
                    })}
                  </div>
                )}
              </div>
            </TabsContent>

            {/* Ranking Tab */}
            <TabsContent value="ranking" className="mt-4">
              <div className="px-4">
                <LiveRankingList windowId={windowId} limit={10} showPlayers={true} />
              </div>
            </TabsContent>

            {/* Rules Tab */}
            <TabsContent value="rules" className="mt-4">
              <div className="px-4 space-y-4">
                <Card className="border-0 shadow-md">
                  <CardHeader>
                    <CardTitle className="text-lg">Règles du vote</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="prose prose-sm max-w-none">
                      <p className="whitespace-pre-wrap text-sm leading-relaxed">
                        {mercatoWindow.rulesText}
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {participation.totalVotes > 0 && (
                  <Milestones stats={participation} />
                )}
              </div>
            </TabsContent>
          </Tabs>

          {/* Recent Donations Section */}
          <div className="mt-6">
            <RecentDonations windowId={windowId} limit={10} showTopDonors={true} />
          </div>
      </div>

      <BottomNav />
    </div>
  )
}


"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Trophy, ArrowRight, Users, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { PageHeader } from "@/components/page-header"
import { BottomNav } from "@/components/bottom-nav"
import { MercatoHero } from "@/components/mercato/mercato-hero"
import { CountdownTimer } from "@/components/mercato/countdown-timer"
import { LiveRankingList } from "@/components/mercato/live-ranking-list"
import { Milestones } from "@/components/mercato/milestones"
import { DonationProgress } from "@/components/mercato/donation-progress"
import { DonationForm } from "@/components/mercato/donation-form"
import { mercatoRepo } from "@/lib/mercato/repo"
import { useLanguage } from "@/lib/language-context"
import type { MercatoWindow } from "@/types"

export default function MercatoPage() {
  const { t } = useLanguage()
  const router = useRouter()
  const [currentWindow, setCurrentWindow] = useState<MercatoWindow | null>(null)
  const [stats, setStats] = useState<{ totalVotes: number; uniqueVoters: number } | null>(null)

  useEffect(() => {
    const window = mercatoRepo.getCurrentWindow()
    setCurrentWindow(window)
    
    if (window) {
      const participation = mercatoRepo.getParticipation(window.id)
      setStats({
        totalVotes: participation.totalVotes,
        uniqueVoters: participation.uniqueVoters
      })
    }
  }, [])

  if (!currentWindow) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background to-secondary/30 pb-24">
        <PageHeader title={t("mercatoVote")} subtitle="Votez pour vos joueurs préférés" />
        <div className="p-6 text-center">
          <Trophy className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
          <p className="text-muted-foreground">Aucune fenêtre de mercato disponible pour le moment.</p>
        </div>
        <BottomNav />
      </div>
    )
  }

  const participation = mercatoRepo.getParticipation(currentWindow.id)
  const top3 = mercatoRepo.getLiveTally(currentWindow.id).slice(0, 3)

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/30 pb-24">
      <PageHeader title={t("mercatoVote")} subtitle={currentWindow.name} />
      
      <div className="p-4 space-y-6">
        {/* Hero Section */}
        <MercatoHero 
          window={currentWindow} 
          participantCount={stats?.totalVotes}
        />

        {/* Countdown Timer */}
        <CountdownTimer window={currentWindow} />

        {/* Donation Section - Show FIRST before voting */}
        {currentWindow.status === 'live' && (
          <>
            <DonationProgress window={currentWindow} />
            <DonationForm 
              window={currentWindow}
              onDonationSuccess={() => {
                // Trigger update event
                if (typeof globalThis !== 'undefined' && globalThis.window) {
                  globalThis.window.dispatchEvent(new Event('mercatoDonationUpdated'))
                }
              }}
            />
          </>
        )}

        {/* Participation Stats - Show BEFORE voting */}
        <Milestones stats={participation} />

        {/* Vote Section - Show AFTER donation and participation */}
        {currentWindow.status === 'live' && (
          <>
            {/* CTA Button */}
            <Button
              onClick={() => router.push(`/mercato/windows/${currentWindow.id}`)}
              className="w-full rounded-xl"
              size="lg"
            >
              Voter maintenant
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>

            {/* Top 3 Preview */}
            {top3.length > 0 && (
              <Card className="border-0 shadow-md">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-bold">Top 3 actuel</h2>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => router.push(`/mercato/windows/${currentWindow.id}`)}
                      className="rounded-xl"
                    >
                      Voir tout
                      <ArrowRight className="ml-2 h-3 w-3" />
                    </Button>
                  </div>
                  <LiveRankingList windowId={currentWindow.id} limit={3} showPlayers={false} />
                </CardContent>
              </Card>
            )}
          </>
        )}

        {currentWindow.status === 'closed' && (
          <Button
            onClick={() => router.push(`/mercato/results/${currentWindow.id}`)}
            className="w-full rounded-xl"
            size="lg"
            variant="outline"
          >
            Voir les résultats
            <Trophy className="ml-2 h-4 w-4" />
          </Button>
        )}

        {/* Quick Links */}
        <Card className="border-0 shadow-md">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-muted-foreground" />
                <span className="font-semibold">Toutes les fenêtres</span>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => router.push('/mercato/windows')}
                className="rounded-xl"
              >
                Voir
                <ArrowRight className="ml-2 h-3 w-3" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <BottomNav />
    </div>
  )
}


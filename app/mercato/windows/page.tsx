"use client"

import { useState, useEffect } from "react"
import { Trophy, Calendar } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { PageHeader } from "@/components/page-header"
import { BottomNav } from "@/components/bottom-nav"
import { WindowCard } from "@/components/mercato/window-card"
import { mercatoRepo } from "@/lib/mercato/repo"
import { useLanguage } from "@/lib/language-context"
import type { MercatoWindow } from "@/types"

export default function MercatoWindowsPage() {
  const { t } = useLanguage()
  const [windows, setWindows] = useState<MercatoWindow[]>([])

  useEffect(() => {
    const allWindows = mercatoRepo.getWindows()
    setWindows(allWindows)
  }, [])

  const liveWindows = windows.filter(w => w.status === 'live')
  const upcomingWindows = windows.filter(w => w.status === 'upcoming')
  const closedWindows = windows.filter(w => w.status === 'closed')

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/30 pb-24">
      <PageHeader 
        title="Fenêtres de Mercato" 
        subtitle="Découvrez toutes les périodes de transferts" 
      />
      
      <div className="p-4 space-y-6">

          {/* Live Windows */}
          {liveWindows.length > 0 && (
            <div className="space-y-3">
              <h2 className="text-lg font-bold px-4">En cours</h2>
              <div className="space-y-3">
                {liveWindows.map((window) => {
                  const participation = mercatoRepo.getParticipation(window.id)
                  return (
                    <WindowCard
                      key={window.id}
                      window={window}
                      participantCount={participation.totalVotes}
                    />
                  )
                })}
              </div>
            </div>
          )}

          {/* Upcoming Windows */}
          {upcomingWindows.length > 0 && (
            <div className="space-y-3">
              <h2 className="text-lg font-bold px-4">À venir</h2>
              <div className="space-y-3">
                {upcomingWindows.map((window) => (
                  <WindowCard key={window.id} window={window} />
                ))}
              </div>
            </div>
          )}

          {/* Closed Windows */}
          {closedWindows.length > 0 && (
            <div className="space-y-3">
              <h2 className="text-lg font-bold px-4">Fermées</h2>
              <div className="space-y-3">
                {closedWindows.map((window) => {
                  const participation = mercatoRepo.getParticipation(window.id)
                  return (
                    <WindowCard
                      key={window.id}
                      window={window}
                      participantCount={participation.totalVotes}
                    />
                  )
                })}
              </div>
            </div>
          )}

          {windows.length === 0 && (
            <Card className="border-0 shadow-md">
              <CardContent className="p-8 text-center">
                <Trophy className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                <p className="text-muted-foreground">Aucune fenêtre de mercato disponible.</p>
              </CardContent>
            </Card>
          )}
      </div>

      <BottomNav />
    </div>
  )
}



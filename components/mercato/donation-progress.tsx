"use client"

import { useState, useEffect } from "react"
import { Target, TrendingUp, Users, Trophy, CheckCircle } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { donationRepo } from "@/lib/mercato/donationRepo"
import { CountdownTimer } from "./countdown-timer"
import type { MercatoWindow, MercatoCrowdfunding } from "@/types"

interface DonationProgressProps {
  window: MercatoWindow
  className?: string
}

export function DonationProgress({ window, className }: DonationProgressProps) {
  const [stats, setStats] = useState<MercatoCrowdfunding | null>(null)
  const [progress, setProgress] = useState<number>(0)

  useEffect(() => {
    const updateStats = () => {
      const newStats = donationRepo.getCrowdfundingStats(window.id, window)
      setStats(newStats)
      setProgress(donationRepo.getProgressPercentage(window.id))
    }

    updateStats()
    
    // Listen for donation updates
    const globalWindow = typeof globalThis !== 'undefined' ? globalThis.window : undefined
    if (globalWindow) {
      globalWindow.addEventListener('mercatoDonationUpdated', updateStats)
    }
    
    // Update every 5 seconds for live feel
    const interval = setInterval(updateStats, 5000)
    
    return () => {
      if (globalWindow) {
        globalWindow.removeEventListener('mercatoDonationUpdated', updateStats)
      }
      clearInterval(interval)
    }
  }, [window])

  if (!stats) {
    return (
      <Card className={`border-0 shadow-md ${className}`}>
        <CardContent className="p-6 text-center">
          <div className="animate-pulse">Chargement...</div>
        </CardContent>
      </Card>
    )
  }

  const isTargetReached = stats.currentAmount >= stats.targetAmount
  const remaining = Math.max(0, stats.targetAmount - stats.currentAmount)

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Main Progress Card */}
      <Card className="border-0 shadow-xl bg-gradient-to-br from-primary/10 via-primary/5 to-background">
        <CardHeader>
          <div className="flex items-center justify-between mb-2">
            <CardTitle className="text-lg flex items-center gap-2">
              <Target className="h-5 w-5 text-primary" />
              Financement Participatif
            </CardTitle>
            {isTargetReached && (
              <Badge className="bg-green-500">
                <CheckCircle className="mr-1 h-3 w-3" />
                Objectif atteint!
              </Badge>
            )}
          </div>
          <p className="text-sm text-muted-foreground">
            Aidez le club à recruter vos joueurs favoris
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold">Progression</span>
              <span className="text-muted-foreground">{progress.toFixed(1)}%</span>
            </div>
            <Progress value={progress} className="h-3" />
          </div>

          {/* Amount Stats */}
          <div className="grid grid-cols-3 gap-4 pt-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-primary">
                {stats.currentAmount.toLocaleString('fr-FR', { maximumFractionDigits: 0 })}
              </p>
              <p className="text-xs text-muted-foreground mt-1">€ Collectés</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-muted-foreground">
                {remaining.toLocaleString('fr-FR', { maximumFractionDigits: 0 })}
              </p>
              <p className="text-xs text-muted-foreground mt-1">€ Restants</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-primary">
                {stats.targetAmount.toLocaleString('fr-FR', { maximumFractionDigits: 0 })}
              </p>
              <p className="text-xs text-muted-foreground mt-1">€ Objectif</p>
            </div>
          </div>

          {/* Countdown Timer */}
          {window.status === 'live' && (
            <div className="pt-2">
              <CountdownTimer window={window} />
            </div>
          )}

          {/* Donor Stats */}
          <div className="flex items-center justify-between pt-2 border-t">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-semibold">{stats.donorCount}</span>
              <span className="text-xs text-muted-foreground">
                {stats.donorCount === 1 ? 'contributeur' : 'contributeurs'}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-semibold">
                {stats.recentDonations.length > 0 
                  ? `${stats.recentDonations.length} don${stats.recentDonations.length > 1 ? 's' : ''} récent${stats.recentDonations.length > 1 ? 's' : ''}`
                  : 'Aucun don encore'
                }
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}



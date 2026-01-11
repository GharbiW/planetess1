"use client"

import { useState, useEffect } from "react"
import { Heart, User, MessageSquare, Trophy, TrendingUp } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { donationRepo } from "@/lib/mercato/donationRepo"
import { mercatoRepo } from "@/lib/mercato/repo"
import type { MercatoWindow, MercatoDonation, MercatoCrowdfunding } from "@/types"
import { formatDistanceToNow } from "date-fns"
import { fr } from "date-fns/locale"

interface RecentDonationsProps {
  windowId: string
  limit?: number
  showTopDonors?: boolean
}

export function RecentDonations({ windowId, limit = 10, showTopDonors = true }: RecentDonationsProps) {
  const [donations, setDonations] = useState<MercatoDonation[]>([])
  const [stats, setStats] = useState<MercatoCrowdfunding | null>(null)

  useEffect(() => {
    const updateDonations = () => {
      const windowData = mercatoRepo.getWindow(windowId)
      if (!windowData) return
      
      const newDonations = donationRepo.getWindowDonations(windowId)
      setDonations(newDonations.slice(0, limit))
      
      const newStats = donationRepo.getCrowdfundingStats(windowId, windowData)
      setStats(newStats)
    }

    updateDonations()
    
    // Listen for donation updates
    const globalWindow = typeof globalThis !== 'undefined' ? globalThis.window : undefined
    if (globalWindow) {
      globalWindow.addEventListener('mercatoDonationUpdated', updateDonations)
    }
    
    // Update every 5 seconds for live feel
    const interval = setInterval(updateDonations, 5000)
    
    return () => {
      if (globalWindow) {
        globalWindow.removeEventListener('mercatoDonationUpdated', updateDonations)
      }
      clearInterval(interval)
    }
  }, [windowId, limit])

  if (donations.length === 0) {
    return (
      <Card className="border-0 shadow-md">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Heart className="h-5 w-5 text-primary" />
            Dons récents
          </CardTitle>
        </CardHeader>
        <CardContent className="p-8 text-center">
          <Heart className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
          <p className="text-muted-foreground">Aucun don pour le moment</p>
          <p className="text-sm text-muted-foreground mt-2">
            Soyez le premier à contribuer!
          </p>
        </CardContent>
      </Card>
    )
  }

  const getInitials = (name?: string) => {
    if (!name) return "?"
    return name
      .split(" ")
      .map(n => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)
  }

  return (
    <div className="space-y-4">
      {/* Recent Donations List */}
      <Card className="border-0 shadow-md">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Heart className="h-5 w-5 text-primary" />
            Dons récents
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {donations.map((donation) => {
              const player = donation.playerId ? mercatoRepo.getPlayer(donation.playerId) : null
              
              return (
                <div
                  key={donation.id}
                  className="flex items-start gap-3 p-3 rounded-lg hover:bg-secondary/50 transition-colors"
                >
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {donation.isAnonymous ? "?" : getInitials(donation.userName)}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-semibold text-sm">
                        {donation.isAnonymous ? "Donateur anonyme" : donation.userName || "Fan anonyme"}
                      </p>
                      <Badge variant="default" className="text-sm">
                        {donation.amount.toLocaleString('fr-FR')}€
                      </Badge>
                    </div>
                    
                    {player && (
                      <div className="flex items-center gap-1 mb-1">
                        <Trophy className="h-3 w-3 text-muted-foreground" />
                        <p className="text-xs text-muted-foreground">Pour {player.name}</p>
                      </div>
                    )}
                    
                    {donation.message && (
                      <div className="flex items-start gap-1 mt-1">
                        <MessageSquare className="h-3 w-3 text-muted-foreground shrink-0 mt-0.5" />
                        <p className="text-xs text-muted-foreground italic line-clamp-2">
                          "{donation.message}"
                        </p>
                      </div>
                    )}
                    
                    <p className="text-xs text-muted-foreground mt-1">
                      Il y a {formatDistanceToNow(new Date(donation.createdAt), { 
                        addSuffix: true, 
                        locale: fr 
                      })}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Top Donors */}
      {showTopDonors && stats && stats.topDonors.length > 0 && (
        <Card className="border-0 shadow-md">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Trophy className="h-5 w-5 text-amber-500" />
              Top contributeurs
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {stats.topDonors.map((donor, index) => (
                <div
                  key={donor.userId}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-secondary/50 transition-colors"
                >
                  <div className="flex items-center justify-center shrink-0 w-8 h-8 rounded-full bg-amber-500/10 text-amber-500 font-bold text-sm">
                    #{index + 1}
                  </div>
                  
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {donor.isAnonymous ? "?" : getInitials(donor.userName)}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm">
                      {donor.isAnonymous ? "Contributeur anonyme" : donor.userName || "Fan anonyme"}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {donor.totalAmount.toLocaleString('fr-FR')}€ au total
                    </p>
                  </div>
                  
                  <TrendingUp className="h-4 w-4 text-green-500 shrink-0" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}



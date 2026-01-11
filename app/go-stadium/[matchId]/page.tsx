"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { Car, Bus, ArrowLeft, Plus, MapPin } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { AppShell } from "@/components/fan/app-shell"
import { goStadiumRepo } from "@/lib/repo/goStadium"
import { CarpoolFeed } from "@/components/go-stadium/carpool-feed"
import type { Match, Stadium } from "@/types"
import { format } from "date-fns"
import { fr } from "date-fns/locale"
import Link from "next/link"

export default function GoStadiumMatchPage() {
  const params = useParams()
  const router = useRouter()
  const matchId = params.matchId as string
  
  const [match, setMatch] = useState<Match | null>(null)
  const [stadium, setStadium] = useState<Stadium | null>(null)
  const [activeTab, setActiveTab] = useState("carpool")

  useEffect(() => {
    const matchData = goStadiumRepo.getMatch(matchId)
    if (!matchData) {
      router.push("/go-stadium")
      return
    }
    
    setMatch(matchData)
    const stadiumData = goStadiumRepo.getStadium(matchData.stadiumId)
    setStadium(stadiumData)
  }, [matchId, router])

  if (!match || !stadium) {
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

  const matchDate = new Date(match.dateTime)
  const hoursUntilMatch = Math.floor((matchDate.getTime() - Date.now()) / (1000 * 60 * 60))

  return (
    <AppShell>
      <div className="min-h-screen bg-gradient-to-b from-background to-secondary/30 pb-24">
        <div className="p-4 space-y-4">
          {/* Header */}
          <div className="flex items-center gap-3">
            <Link href="/go-stadium">
              <Button variant="ghost" size="sm" className="rounded-xl">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Retour
              </Button>
            </Link>
            <div className="flex-1">
              <h1 className="text-xl font-bold">{match.opponent}</h1>
              <p className="text-sm text-muted-foreground">
                {format(matchDate, "EEEE d MMMM à HH:mm", { locale: fr })}
              </p>
            </div>
          </div>

          {/* Match Info Card */}
          <Card className="border-0 shadow-md">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-3">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <span className="font-semibold">{stadium.name}</span>
              </div>
              <p className="text-sm text-muted-foreground mb-3">
                {stadium.address}, {stadium.city}
              </p>
              
              {hoursUntilMatch > 0 && hoursUntilMatch < 24 && (
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="text-xs">
                    Dans {hoursUntilMatch}h
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    Arrivez 60-90 minutes avant le coup d'envoi
                  </span>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <div className="sticky top-16 z-40 glass border-b border-border/50">
              <div className="px-4 pt-4">
                <TabsList className="grid w-full grid-cols-2 rounded-2xl bg-secondary p-1">
                  <TabsTrigger value="carpool" className="rounded-xl">
                    <Car className="mr-2 h-4 w-4" />
                    Covoiturage
                  </TabsTrigger>
                  <TabsTrigger value="transit" className="rounded-xl">
                    <Bus className="mr-2 h-4 w-4" />
                    Transport Public
                  </TabsTrigger>
                </TabsList>
              </div>
            </div>

            <TabsContent value="carpool" className="mt-4 space-y-4">
              <div className="px-4">
                <Button
                  onClick={() => router.push(`/go-stadium/${matchId}/carpool/new`)}
                  className="w-full rounded-xl"
                  size="lg"
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Proposer ou chercher un trajet
                </Button>
              </div>
              
              <CarpoolFeed matchId={matchId} />
            </TabsContent>

            <TabsContent value="transit" className="mt-4">
              <div className="px-4">
                <Button
                  onClick={() => router.push(`/go-stadium/${matchId}/transit`)}
                  className="w-full rounded-xl"
                  size="lg"
                >
                  Voir les itinéraires
                  <Bus className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </AppShell>
  )
}


"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Calendar, MapPin, Car, Bus, ArrowRight } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { PageHeader } from "@/components/page-header"
import { BottomNav } from "@/components/bottom-nav"
import { goStadiumRepo } from "@/lib/repo/goStadium"
import type { Match } from "@/types"
import { format } from "date-fns"
import { fr } from "date-fns/locale"

export default function GoStadiumPage() {
  const router = useRouter()
  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null)
  const [matches, setMatches] = useState<Match[]>([])

  useEffect(() => {
    const upcoming = goStadiumRepo.getUpcomingMatches()
    setMatches(upcoming)
    // Auto-select first match if available
    if (upcoming.length > 0 && !selectedMatch) {
      setSelectedMatch(upcoming[0])
    }
  }, [])

  const handleMatchSelect = (matchId: string) => {
    const match = matches.find(m => m.id === matchId)
    if (match) {
      setSelectedMatch(match)
    }
  }

  const handleContinue = () => {
    if (selectedMatch) {
      router.push(`/go-stadium/${selectedMatch.id}`)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/30 pb-24">
      <PageHeader title="Aller au Stade" subtitle="Trouvez votre moyen de transport" />
        <div className="p-6 space-y-6">
          {/* Header */}
          <div className="text-center space-y-2">
            <h1 className="text-2xl font-bold">Aller au Stade</h1>
            <p className="text-muted-foreground">
              Trouvez votre moyen de transport pour le match
            </p>
          </div>

          {/* Match Selector */}
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Choisissez un match
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Select
                value={selectedMatch?.id || ""}
                onValueChange={handleMatchSelect}
              >
                <SelectTrigger className="w-full rounded-xl">
                  <SelectValue placeholder="Sélectionnez un match" />
                </SelectTrigger>
                <SelectContent>
                  {matches.map((match) => {
                    const matchDate = new Date(match.dateTime)
                    const stadium = goStadiumRepo.getStadium(match.stadiumId)
                    
                    return (
                      <SelectItem key={match.id} value={match.id}>
                        <div className="flex flex-col">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold">
                              {match.opponent}
                            </span>
                            {match.isImportant && (
                              <Badge variant="secondary" className="text-xs">
                                Important
                              </Badge>
                            )}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {format(matchDate, "EEEE d MMMM à HH:mm", { locale: fr })}
                            {stadium && ` • ${stadium.name}`}
                          </div>
                        </div>
                      </SelectItem>
                    )
                  })}
                </SelectContent>
              </Select>

              {selectedMatch && (
                <div className="p-4 rounded-lg bg-primary/5 space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold">
                        {selectedMatch.opponent}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {format(new Date(selectedMatch.dateTime), "EEEE d MMMM à HH:mm", { locale: fr })}
                      </p>
                    </div>
                    <Badge variant="outline">
                      {selectedMatch.competition}
                    </Badge>
                  </div>
                  
                  {(() => {
                    const stadium = goStadiumRepo.getStadium(selectedMatch.stadiumId)
                    if (!stadium) return null
                    
                    return (
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4" />
                        <span>{stadium.name}, {stadium.city}</span>
                      </div>
                    )
                  })()}
                </div>
              )}

              <Button
                onClick={handleContinue}
                disabled={!selectedMatch}
                className="w-full rounded-xl"
                size="lg"
              >
                Continuer
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </CardContent>
          </Card>

          {/* Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="border-0 shadow-md">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 shrink-0">
                    <Car className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Covoiturage Fan</h3>
                    <p className="text-sm text-muted-foreground">
                      Proposez ou rejoignez un trajet avec d'autres supporters
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-md">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-500/10 shrink-0">
                    <Bus className="h-6 w-6 text-green-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Transport Public</h3>
                    <p className="text-sm text-muted-foreground">
                      Itinéraires, horaires et conseils pour le match
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      <BottomNav />
    </div>
  )
}


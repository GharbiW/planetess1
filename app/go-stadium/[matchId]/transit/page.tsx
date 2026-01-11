"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { ArrowLeft, Bus, MapPin, Clock, AlertCircle, CheckCircle, TrendingUp, Accessibility, Wallet } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AppShell } from "@/components/fan/app-shell"
import { goStadiumRepo } from "@/lib/repo/goStadium"
import type { Match, Stadium, TransitTemplate, TransitRoute } from "@/types"
import { format } from "date-fns"
import { fr } from "date-fns/locale"
import Link from "next/link"

export default function TransitPage() {
  const params = useParams()
  const router = useRouter()
  const matchId = params.matchId as string

  const [match, setMatch] = useState<Match | null>(null)
  const [stadium, setStadium] = useState<Stadium | null>(null)
  const [selectedZone, setSelectedZone] = useState<string>("")
  const [template, setTemplate] = useState<TransitTemplate | null>(null)
  const [selectedRoute, setSelectedRoute] = useState<TransitRoute | null>(null)

  useEffect(() => {
    const matchData = goStadiumRepo.getMatch(matchId)
    if (!matchData) {
      router.push("/go-stadium")
      return
    }
    
    setMatch(matchData)
    const stadiumData = goStadiumRepo.getStadium(matchData.stadiumId)
    setStadium(stadiumData)
    
    if (stadiumData) {
      const zones = goStadiumRepo.getZonesForCity(stadiumData.city)
      if (zones.length > 0) {
        setSelectedZone(zones[0])
      }
    }
  }, [matchId, router])

  useEffect(() => {
    if (match && stadium && selectedZone) {
      const templateData = goStadiumRepo.getTransitTemplate(stadium.id, selectedZone)
      setTemplate(templateData)
      if (templateData && templateData.routes.length > 0) {
        setSelectedRoute(templateData.routes[0])
      }
    }
  }, [match, stadium, selectedZone])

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

  const zones = goStadiumRepo.getZonesForCity(stadium.city)
  const routeIcons = {
    zen: CheckCircle,
    fast: TrendingUp,
    accessible: Accessibility,
    budget: Wallet
  }

  return (
    <AppShell>
      <div className="min-h-screen bg-gradient-to-b from-background to-secondary/30 pb-24">
        <div className="p-4 space-y-4">
          {/* Header */}
          <div className="flex items-center gap-3">
            <Link href={`/go-stadium/${matchId}`}>
              <Button variant="ghost" size="sm" className="rounded-xl">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Retour
              </Button>
            </Link>
            <div>
              <h1 className="text-xl font-bold">Transport Public</h1>
              <p className="text-sm text-muted-foreground">
                {match.opponent} • {format(new Date(match.dateTime), "EEEE d MMMM", { locale: fr })}
              </p>
            </div>
          </div>

          {/* Stadium Info */}
          <Card className="border-0 shadow-md">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <span className="font-semibold">{stadium.name}</span>
              </div>
              <p className="text-sm text-muted-foreground">
                {stadium.address}, {stadium.city}
              </p>
            </CardContent>
          </Card>

          {/* Zone Selector */}
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle className="text-lg">Je pars de</CardTitle>
            </CardHeader>
            <CardContent>
              <Select value={selectedZone} onValueChange={setSelectedZone}>
                <SelectTrigger className="rounded-xl">
                  <SelectValue placeholder="Sélectionnez votre zone de départ" />
                </SelectTrigger>
                <SelectContent>
                  {zones.map((zone) => (
                    <SelectItem key={zone} value={zone}>
                      {zone}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          {/* Transit Routes */}
          {template && template.routes.length > 0 ? (
            <>
              <div className="space-y-3">
                <h2 className="text-lg font-bold px-4">Itinéraires disponibles</h2>
                {template.routes.map((route) => {
                  const Icon = routeIcons[route.type] || Bus
                  const isSelected = selectedRoute?.id === route.id
                  
                  return (
                    <Card
                      key={route.id}
                      className={`border-0 shadow-md cursor-pointer transition-all ${
                        isSelected ? 'ring-2 ring-primary bg-primary/5' : 'hover:shadow-lg'
                      }`}
                      onClick={() => setSelectedRoute(route)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start gap-3">
                          <div className={`flex h-10 w-10 items-center justify-center rounded-xl shrink-0 ${
                            isSelected ? 'bg-primary text-white' : 'bg-secondary'
                          }`}>
                            <Icon className="h-5 w-5" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-semibold">{route.name}</span>
                              <Badge variant="outline" className="text-xs">
                                {route.type === 'zen' ? 'Zen' :
                                 route.type === 'fast' ? 'Rapide' :
                                 route.type === 'accessible' ? 'PMR' :
                                 'Budget'}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mb-2">
                              {route.summary}
                            </p>
                            <div className="flex items-center gap-4 text-xs text-muted-foreground">
                              <div className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {route.totalTime} min
                              </div>
                              {route.totalCost && (
                                <div className="flex items-center gap-1">
                                  <Wallet className="h-3 w-3" />
                                  {route.totalCost}€
                                </div>
                              )}
                              <div>
                                {route.changes} changement{route.changes > 1 ? 's' : ''}
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>

              {/* Selected Route Details */}
              {selectedRoute && (
                <Card className="border-0 shadow-md">
                  <CardHeader>
                    <CardTitle className="text-lg">Détails de l'itinéraire</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Steps */}
                    <div className="space-y-3">
                      {selectedRoute.steps.map((step, index) => (
                        <div key={index} className="flex items-start gap-3">
                          <div className="flex flex-col items-center">
                            <div className={`flex h-8 w-8 items-center justify-center rounded-full ${
                              step.mode === 'walk' ? 'bg-muted' :
                              step.mode === 'metro' ? 'bg-blue-500 text-white' :
                              step.mode === 'tram' ? 'bg-green-500 text-white' :
                              step.mode === 'bus' ? 'bg-orange-500 text-white' :
                              'bg-purple-500 text-white'
                            }`}>
                              {step.mode === 'walk' ? '🚶' :
                               step.mode === 'metro' ? '🚇' :
                               step.mode === 'tram' ? '🚊' :
                               step.mode === 'bus' ? '🚌' :
                               step.mode === 'train' ? '🚂' : '🚗'}
                            </div>
                            {index < selectedRoute.steps.length - 1 && (
                              <div className="w-px h-8 bg-border mt-1" />
                            )}
                          </div>
                          <div className="flex-1 pb-3">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-semibold text-sm">{step.from}</span>
                              {step.line && (
                                <Badge variant="outline" className="text-xs">
                                  {step.line}
                                </Badge>
                              )}
                            </div>
                            {step.instructions && (
                              <p className="text-xs text-muted-foreground mb-1">
                                {step.instructions}
                              </p>
                            )}
                            <p className="text-xs text-muted-foreground">
                              {step.duration} min
                              {step.distance && ` • ${step.distance}m`}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Tips */}
                    {selectedRoute.tips.length > 0 && (
                      <div className="pt-3 border-t">
                        <p className="text-sm font-semibold mb-2">💡 Conseils</p>
                        <ul className="space-y-1">
                          {selectedRoute.tips.map((tip, index) => (
                            <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                              <span className="mt-0.5">•</span>
                              <span>{tip}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Warnings */}
                    {selectedRoute.warnings && selectedRoute.warnings.length > 0 && (
                      <div className="pt-3 border-t">
                        <div className="flex items-center gap-2 mb-2">
                          <AlertCircle className="h-4 w-4 text-amber-500" />
                          <p className="text-sm font-semibold">Attention</p>
                        </div>
                        <ul className="space-y-1">
                          {selectedRoute.warnings.map((warning, index) => (
                            <li key={index} className="text-sm text-amber-600 flex items-start gap-2">
                              <span className="mt-0.5">⚠</span>
                              <span>{warning}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}

              {/* Template Tips */}
              {template.tips.length > 0 && (
                <Card className="border-0 shadow-md bg-primary/5">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <AlertCircle className="h-5 w-5" />
                      Informations importantes
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {template.tips.map((tip, index) => (
                        <li key={index} className="text-sm flex items-start gap-2">
                          <span className="mt-0.5">•</span>
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                    {template.lastReturnDeparture && (
                      <div className="mt-4 p-3 rounded-lg bg-background">
                        <p className="text-sm font-semibold mb-1">Dernier départ retour</p>
                        <p className="text-sm text-muted-foreground">
                          {format(new Date(template.lastReturnDeparture), "HH:mm", { locale: fr })}
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}

              {/* Recommended Exits */}
              {template.recommendedExits && template.recommendedExits.length > 0 && (
                <Card className="border-0 shadow-md">
                  <CardHeader>
                    <CardTitle className="text-lg">Sorties recommandées</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {template.recommendedExits.map((exit, index) => (
                        <Badge key={index} variant="outline">
                          {exit}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </>
          ) : (
            <Card className="border-0 shadow-md">
              <CardContent className="p-8 text-center">
                <Bus className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                <p className="text-muted-foreground">
                  Aucun itinéraire disponible pour cette zone pour le moment.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </AppShell>
  )
}


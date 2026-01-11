"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { ArrowLeft, Car, Users, Clock, MapPin, CheckCircle } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { AppShell } from "@/components/fan/app-shell"
import { RdvPointSelector } from "@/components/go-stadium/rdv-point-selector"
import { goStadiumRepo } from "@/lib/repo/goStadium"
import { fanProfileRepo } from "@/lib/repo/fanProfile"
import type { Match, Stadium, RdvPoint, CarpoolPost } from "@/types"
import { format, addMinutes } from "date-fns"
import { fr } from "date-fns/locale"
import Link from "next/link"

export default function NewCarpoolPage() {
  const params = useParams()
  const router = useRouter()
  const matchId = params.matchId as string

  const [match, setMatch] = useState<Match | null>(null)
  const [stadium, setStadium] = useState<Stadium | null>(null)
  const [postType, setPostType] = useState<"offer" | "request">("offer")
  const [fromRdvPoint, setFromRdvPoint] = useState<RdvPoint | null>(null)
  const [fromCustomAddress, setFromCustomAddress] = useState("")
  const [departTime, setDepartTime] = useState("")
  const [seats, setSeats] = useState(1)
  const [preferences, setPreferences] = useState({
    smoking: "flexible" as "allowed" | "forbidden" | "flexible",
    music: "flexible" as "yes" | "no" | "flexible",
    silence: false,
    pets: false,
    luggage: false,
    accessibility: false,
    familyFriendly: false,
    womenOnly: false,
    merchFriendly: false
  })
  const [costSharing, setCostSharing] = useState({
    enabled: false,
    amount: 0,
    description: ""
  })
  const [description, setDescription] = useState("")
  const [tags, setTags] = useState<string[]>([])

  useEffect(() => {
    const matchData = goStadiumRepo.getMatch(matchId)
    if (!matchData) {
      router.push("/go-stadium")
      return
    }
    
    setMatch(matchData)
    const stadiumData = goStadiumRepo.getStadium(matchData.stadiumId)
    setStadium(stadiumData)
    
    // Auto-suggest departure time (60-90 min before match)
    const matchDate = new Date(matchData.dateTime)
    const suggestedTime = addMinutes(matchDate, -75) // 75 min before
    setDepartTime(format(suggestedTime, "yyyy-MM-dd'T'HH:mm"))
  }, [matchId, router])

  const handleSubmit = () => {
    if (!match || !stadium) return

    const userProfile = fanProfileRepo.getProfile()
    const fromLabel = fromRdvPoint 
      ? `Point RDV: ${fromRdvPoint.name}`
      : fromCustomAddress || "Adresse personnalisée"
    
    const newPost: Omit<CarpoolPost, 'id' | 'createdAt' | 'seatsTaken'> = {
      matchId: match.id,
      type: postType,
      userId: userProfile.userId,
      username: userProfile.username,
      avatar: userProfile.avatar,
      userBadge: "Profil complété",
      userTripsCount: 0, // Will be calculated from history
      
      fromLabel,
      fromAddress: fromCustomAddress || undefined,
      fromIsRdvPoint: !!fromRdvPoint,
      rdvPointId: fromRdvPoint?.id,
      
      toLabel: stadium.name,
      toIsStadium: true,
      
      departTime: new Date(departTime).toISOString(),
      estimatedArrival: new Date(match.dateTime).toISOString(),
      seats,
      preferences,
      
      costSharing: costSharing.enabled ? {
        estimated: costSharing.amount,
        description: costSharing.description || "Partage des frais (essence, péage)"
      } : undefined,
      
      status: "active",
      lastMinute: (new Date(departTime).getTime() - Date.now()) < 6 * 60 * 60 * 1000, // < 6h
      afterMatch: false,
      isConvoy: tags.includes("convoi"),
      
      description: description || undefined,
      tags: tags.length > 0 ? tags : undefined
    }

    goStadiumRepo.createCarpoolPost(newPost)
    router.push(`/go-stadium/${matchId}`)
  }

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

  return (
    <AppShell>
      <div className="min-h-screen bg-gradient-to-b from-background to-secondary/30 pb-24">
        <div className="p-4 space-y-6">
          {/* Header */}
          <div className="flex items-center gap-3">
            <Link href={`/go-stadium/${matchId}`}>
              <Button variant="ghost" size="sm" className="rounded-xl">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Retour
              </Button>
            </Link>
            <div>
              <h1 className="text-xl font-bold">
                {postType === "offer" ? "Proposer un trajet" : "Chercher un trajet"}
              </h1>
              <p className="text-sm text-muted-foreground">
                {match.opponent} • {format(matchDate, "EEEE d MMMM à HH:mm", { locale: fr })}
              </p>
            </div>
          </div>

          {/* Type Selector */}
          <Card className="border-0 shadow-md">
            <CardContent className="p-4">
              <div className="grid grid-cols-2 gap-3">
                <Button
                  variant={postType === "offer" ? "default" : "outline"}
                  onClick={() => setPostType("offer")}
                  className="rounded-xl h-auto py-4"
                >
                  <div className="text-center">
                    <Car className="h-6 w-6 mx-auto mb-2" />
                    <div className="font-semibold">Je suis conducteur</div>
                    <div className="text-xs opacity-80">J'ai des places disponibles</div>
                  </div>
                </Button>
                <Button
                  variant={postType === "request" ? "default" : "outline"}
                  onClick={() => setPostType("request")}
                  className="rounded-xl h-auto py-4"
                >
                  <div className="text-center">
                    <Users className="h-6 w-6 mx-auto mb-2" />
                    <div className="font-semibold">Je suis passager</div>
                    <div className="text-xs opacity-80">Je cherche des places</div>
                  </div>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* From Location */}
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Je pars de
              </CardTitle>
            </CardHeader>
            <CardContent>
              {stadium && (
                <RdvPointSelector
                  city={stadium.city}
                  selectedId={fromRdvPoint?.id}
                  onSelect={(point) => {
                    setFromRdvPoint(point)
                    if (point) setFromCustomAddress("")
                  }}
                  onCustomAddress={(address) => {
                    setFromCustomAddress(address)
                    setFromRdvPoint(null)
                  }}
                />
              )}
            </CardContent>
          </Card>

          {/* Departure Time */}
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Heure de départ
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <Label htmlFor="departTime">Date et heure</Label>
                <Input
                  id="departTime"
                  type="datetime-local"
                  value={departTime}
                  onChange={(e) => setDepartTime(e.target.value)}
                  className="rounded-xl mt-1"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Suggestion: Arrivez 60-90 minutes avant le coup d'envoi ({format(addMinutes(matchDate, -75), "HH:mm")})
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Seats */}
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Users className="h-5 w-5" />
                {postType === "offer" ? "Places disponibles" : "Places recherchées"}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setSeats(Math.max(1, seats - 1))}
                  className="rounded-xl"
                >
                  -
                </Button>
                <span className="text-2xl font-bold w-12 text-center">{seats}</span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setSeats(Math.min(8, seats + 1))}
                  className="rounded-xl"
                >
                  +
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Preferences */}
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle className="text-lg">Préférences</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Fumeur</Label>
                <Select
                  value={preferences.smoking}
                  onValueChange={(v) => setPreferences({ ...preferences, smoking: v as typeof preferences.smoking })}
                >
                  <SelectTrigger className="rounded-xl mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="allowed">Fumeur autorisé</SelectItem>
                    <SelectItem value="forbidden">Non-fumeur</SelectItem>
                    <SelectItem value="flexible">Flexible</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Musique</Label>
                <Select
                  value={preferences.music}
                  onValueChange={(v) => setPreferences({ ...preferences, music: v as typeof preferences.music })}
                >
                  <SelectTrigger className="rounded-xl mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="yes">Oui</SelectItem>
                    <SelectItem value="no">Non</SelectItem>
                    <SelectItem value="flexible">Flexible</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label htmlFor="silence">Silence préféré</Label>
                  <Switch
                    id="silence"
                    checked={preferences.silence}
                    onCheckedChange={(checked) => setPreferences({ ...preferences, silence: checked })}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="luggage">Bagages</Label>
                  <Switch
                    id="luggage"
                    checked={preferences.luggage}
                    onCheckedChange={(checked) => setPreferences({ ...preferences, luggage: checked })}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="pets">Animaux acceptés</Label>
                  <Switch
                    id="pets"
                    checked={preferences.pets}
                    onCheckedChange={(checked) => setPreferences({ ...preferences, pets: checked })}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="accessibility">Accessible PMR</Label>
                  <Switch
                    id="accessibility"
                    checked={preferences.accessibility}
                    onCheckedChange={(checked) => setPreferences({ ...preferences, accessibility: checked })}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="familyFriendly">Famille avec enfants</Label>
                  <Switch
                    id="familyFriendly"
                    checked={preferences.familyFriendly}
                    onCheckedChange={(checked) => setPreferences({ ...preferences, familyFriendly: checked })}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="womenOnly">Femmes uniquement</Label>
                  <Switch
                    id="womenOnly"
                    checked={preferences.womenOnly}
                    onCheckedChange={(checked) => setPreferences({ ...preferences, womenOnly: checked })}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="merchFriendly">Espace pour drapeaux/tambours</Label>
                  <Switch
                    id="merchFriendly"
                    checked={preferences.merchFriendly}
                    onCheckedChange={(checked) => setPreferences({ ...preferences, merchFriendly: checked })}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Cost Sharing */}
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle className="text-lg">Partage des frais (optionnel)</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <Label htmlFor="costSharing">Activer le partage des frais</Label>
                <Switch
                  id="costSharing"
                  checked={costSharing.enabled}
                  onCheckedChange={(checked) => setCostSharing({ ...costSharing, enabled: checked })}
                />
              </div>
              
              {costSharing.enabled && (
                <>
                  <div>
                    <Label htmlFor="costAmount">Montant estimé (€)</Label>
                    <Input
                      id="costAmount"
                      type="number"
                      min="0"
                      step="0.50"
                      value={costSharing.amount}
                      onChange={(e) => setCostSharing({ ...costSharing, amount: parseFloat(e.target.value) || 0 })}
                      className="rounded-xl mt-1"
                      placeholder="5.00"
                    />
                  </div>
                  <div>
                    <Label htmlFor="costDescription">Description (optionnel)</Label>
                    <Input
                      id="costDescription"
                      value={costSharing.description}
                      onChange={(e) => setCostSharing({ ...costSharing, description: e.target.value })}
                      className="rounded-xl mt-1"
                      placeholder="Essence, péage, etc."
                    />
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          {/* Description */}
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle className="text-lg">Description (optionnel)</CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Ajoutez des détails sur votre trajet..."
                rows={3}
                className="rounded-xl"
              />
            </CardContent>
          </Card>

          {/* Submit */}
          <div className="pb-4">
            <Button
              onClick={handleSubmit}
              className="w-full rounded-xl"
              size="lg"
              disabled={!departTime || (!fromRdvPoint && !fromCustomAddress)}
            >
              <CheckCircle className="mr-2 h-4 w-4" />
              Publier le trajet
            </Button>
          </div>
        </div>
      </div>
    </AppShell>
  )
}


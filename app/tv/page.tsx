"use client"

import { Volume2, Video, Eye, ChevronLeft, ChevronRight, ArrowLeft, ArrowRight, Play, Lock, Download, Clock, Calendar, Trophy, Users, TrendingUp, Radio, Filter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BottomNav } from "@/components/bottom-nav"
import { PageHeader } from "@/components/page-header"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useLanguage } from "@/lib/language-context"
import Link from "next/link"
import Image from "next/image"
import { useState } from "react"

export default function TVPage() {
  const { t, direction } = useLanguage()
  const BackIcon = direction === "rtl" ? ArrowRight : ArrowLeft
  const ChevronIcon = direction === "rtl" ? ChevronLeft : ChevronRight
  const [selectedSeason, setSelectedSeason] = useState("2024-2025")

  const seasons = ["2024-2025", "2023-2024", "2022-2023", "2021-2022", "2020-2021"]

  // Demo matches data
  const lastMatch = {
    date: "15 Jan 2026",
    opponent: "Club Africain",
    score: "3-1",
    venue: "Stade Olympique",
    competition: "Ligue 1 Professionnelle",
    image: "/basketball-center.jpg"
  }

  const historicalMatches = [
    {
      id: 1,
      date: "10 Jan 2026",
      opponent: "US Monastir",
      score: "2-0",
      venue: "Stade Olympique",
      competition: "Ligue 1",
      season: "2024-2025",
      image: "/football-training-session-behind-scenes.jpg"
    },
    {
      id: 2,
      date: "5 Jan 2026",
      opponent: "ES Tunis",
      score: "1-1",
      venue: "Stade Olympique",
      competition: "Ligue 1",
      season: "2024-2025",
      image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80"
    },
    {
      id: 3,
      date: "28 Dec 2025",
      opponent: "CS Sfaxien",
      score: "4-2",
      venue: "Stade Olympique",
      competition: "Ligue 1",
      season: "2024-2025",
      image: "/striker-portrait.jpg"
    },
    {
      id: 4,
      date: "15 May 2024",
      opponent: "Club Africain",
      score: "2-1",
      venue: "Stade Olympique",
      competition: "Finale Coupe",
      season: "2023-2024",
      image: "/defender-portrait.jpg"
    },
    {
      id: 5,
      date: "10 May 2024",
      opponent: "ES Tunis",
      score: "1-0",
      venue: "Stade Olympique",
      competition: "Ligue 1",
      season: "2023-2024",
      image: "/midfielder-portrait.jpg"
    },
    {
      id: 6,
      date: "20 Apr 2024",
      opponent: "US Monastir",
      score: "3-0",
      venue: "Stade Olympique",
      competition: "Ligue 1",
      season: "2023-2024",
      image: "/goalkeeper-portrait.jpg"
    }
  ]

  const filteredMatches = historicalMatches.filter(match => match.season === selectedSeason)

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/30 pb-24">
      <PageHeader title="L'ETOILE TV" subtitle="En Direct, Matchs, Emissions & Highlights" />

      {/* Main Tabs: En Direct (default), Matchs, Emissions, Highlights */}
      <Tabs defaultValue="live" className="w-full">
        <div className="sticky top-16 z-40 glass border-b border-border/50">
          <div className="px-4 pt-4">
            <TabsList className="grid w-full grid-cols-4 rounded-2xl bg-secondary p-1">
              <TabsTrigger value="live" className="rounded-xl text-xs sm:text-sm">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse-live" />
                  En Direct
                </div>
              </TabsTrigger>
              <TabsTrigger value="matches" className="rounded-xl text-xs sm:text-sm">
                Matchs
              </TabsTrigger>
              <TabsTrigger value="emissions" className="rounded-xl text-xs sm:text-sm">
                Emissions
              </TabsTrigger>
              <TabsTrigger value="highlights" className="rounded-xl text-xs sm:text-sm">
                Highlights
              </TabsTrigger>
            </TabsList>
          </div>
        </div>

        {/* TAB 1: EN DIRECT (Live) - Contenu original de /live */}
        <TabsContent value="live" className="m-0 space-y-0">
          {/* Live Video Player */}
          <div className="relative aspect-video w-full bg-black">
            <Image
              src="/basketball-center.jpg"
              alt="Live Match"
              fill
              className="object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
            
            <div className="absolute start-4 top-4 z-50">
              <Link href="/home">
                <Button
                  size="icon"
                  variant="secondary"
                  className="h-10 w-10 rounded-xl bg-black/50 text-white hover:bg-black/70"
                >
                  <BackIcon className="h-5 w-5" />
                </Button>
              </Link>
            </div>

            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="mb-4 flex items-center justify-center gap-2">
                  <span className="h-3 w-3 animate-pulse-live rounded-full bg-red-500" />
                  <span className="text-sm font-bold uppercase tracking-wider text-white">{t("liveNow")}</span>
                </div>
                <p className="text-white/80 text-lg mb-2">ESS vs Club Africain</p>
                <p className="text-white/60 text-sm mb-4">Pre-Match Studio</p>
                <Button size="lg" className="rounded-2xl bg-white/20 text-white hover:bg-white/30">
                  <Play className="h-6 w-6 me-2 fill-white" />
                  {t("watchNow")}
                </Button>
              </div>
            </div>

            {/* Live Overlay Controls */}
            <div className="absolute inset-x-0 top-0 bg-gradient-to-b from-black/80 to-transparent p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-red-500" />
                  <span className="text-sm font-semibold text-white">LIVE</span>
                </div>
                <Badge variant="secondary" className="gap-1.5 rounded-xl bg-black/50 text-white border-0">
                  <Eye className="h-3 w-3" />
                  12.5K
                </Badge>
              </div>
            </div>

            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4">
              <div className="mb-3">
                <h2 className="text-lg font-bold text-white text-balance">ESS vs Club Africain - Pre-Match</h2>
                <p className="text-sm text-white/70">Karim Haggui & Oussama Darragi</p>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  variant="secondary"
                  className="rounded-xl bg-white/20 text-white hover:bg-white/30 border-0"
                >
                  <Video className="h-4 w-4 me-2" />
                  HD
                </Button>
                <Button
                  size="sm"
                  variant="secondary"
                  className="rounded-xl bg-white/20 text-white hover:bg-white/30 border-0"
                >
                  <Volume2 className="h-4 w-4 me-2" />
                  Audio
                </Button>
              </div>
            </div>
          </div>

          <div className="p-4 space-y-4">
            {/* Match Timeline During Live */}
            <Card className="overflow-hidden border-0 shadow-lg animate-slide-up">
              <div className="bg-gradient-to-r from-primary/10 to-transparent p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{t("nextMatch")}</p>
                    <p className="text-2xl font-bold">1h 45m</p>
                  </div>
                  <Button className="rounded-xl shadow-md">Set Reminder</Button>
                </div>
              </div>
            </Card>

            {/* Sub-tabs for Live Content */}
            <Tabs defaultValue="chat" className="w-full">
              <TabsList className="grid w-full grid-cols-3 rounded-2xl bg-secondary p-1">
                <TabsTrigger value="chat" className="rounded-xl">
                  Chat
                </TabsTrigger>
                <TabsTrigger value="stats" className="rounded-xl">
                  Stats
                </TabsTrigger>
                <TabsTrigger value="upcoming" className="rounded-xl">
                  Upcoming
                </TabsTrigger>
              </TabsList>

              <TabsContent value="chat" className="mt-4 space-y-3 animate-fade-in">
                <div className="rounded-2xl bg-primary/5 p-4 text-center">
                  <p className="font-medium text-primary">{t("premium")} chat access</p>
                  <Button size="sm" className="mt-3 rounded-xl">
                    {t("subscribe")}
                  </Button>
                </div>

                {/* Sample Chat Messages */}
                <Card className="p-4 border-0 shadow-sm">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-sm font-bold">
                      AH
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold">Ahmed_ESS</span>
                        <Badge variant="outline" className="text-xs rounded-lg">
                          Ultra
                        </Badge>
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">Yezzi ESS! 🔴⚪</p>
                    </div>
                  </div>
                </Card>

                <Card className="p-4 border-0 shadow-sm">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-sm font-bold">
                      MK
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold">Mohamed_1925</span>
                        <Badge variant="outline" className="text-xs rounded-lg">
                          Gold
                        </Badge>
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">Great analysis!</p>
                    </div>
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="stats" className="mt-4 space-y-3 animate-fade-in">
                <Card className="p-5 border-0 shadow-sm">
                  <h3 className="mb-4 font-bold">Live Predictions</h3>
                  <div className="space-y-4">
                    <div>
                      <div className="mb-2 flex items-center justify-between text-sm">
                        <span>ESS Win</span>
                        <span className="font-bold text-primary">62%</span>
                      </div>
                      <div className="h-2.5 overflow-hidden rounded-full bg-secondary">
                        <div className="h-full w-[62%] rounded-full bg-primary transition-all" />
                      </div>
                    </div>
                    <div>
                      <div className="mb-2 flex items-center justify-between text-sm">
                        <span>Draw</span>
                        <span className="font-bold">23%</span>
                      </div>
                      <div className="h-2.5 overflow-hidden rounded-full bg-secondary">
                        <div className="h-full w-[23%] rounded-full bg-muted-foreground transition-all" />
                      </div>
                    </div>
                    <div>
                      <div className="mb-2 flex items-center justify-between text-sm">
                        <span>CA Win</span>
                        <span className="font-bold">15%</span>
                      </div>
                      <div className="h-2.5 overflow-hidden rounded-full bg-secondary">
                        <div className="h-full w-[15%] rounded-full bg-destructive transition-all" />
                      </div>
                    </div>
                  </div>
                </Card>

                <Card className="p-5 border-0 shadow-sm">
                  <h3 className="mb-4 font-bold">Fan Sentiment</h3>
                  <div className="flex gap-6 text-center">
                    <div className="flex-1">
                      <div className="text-3xl">🔥</div>
                      <p className="mt-1 text-sm font-medium">8.5K</p>
                    </div>
                    <div className="flex-1">
                      <div className="text-3xl">❤️</div>
                      <p className="mt-1 text-sm font-medium">12.3K</p>
                    </div>
                    <div className="flex-1">
                      <div className="text-3xl">👏</div>
                      <p className="mt-1 text-sm font-medium">6.1K</p>
                    </div>
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="upcoming" className="mt-4 space-y-3 animate-fade-in">
                <Card className="interactive-card overflow-hidden border-0 shadow-sm">
                  <div className="relative h-28 bg-gradient-to-br from-primary/20 to-secondary">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Badge className="bg-primary border-0 shadow-lg">Up Next</Badge>
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="mb-2 flex items-center justify-between">
                      <Badge variant="outline" className="rounded-lg">
                        {t("kickoffIn")} 1h 45m
                      </Badge>
                      <span className="text-sm font-medium">20:00</span>
                    </div>
                    <h4 className="font-bold">Match Kickoff</h4>
                    <p className="mt-1 text-sm text-muted-foreground">ESS vs Club Africain</p>
                  </div>
                </Card>

                <Card className="interactive-card p-4 border-0 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div>
                      <Badge variant="outline" className="mb-2 rounded-lg">
                        After Match
                      </Badge>
                      <h4 className="font-bold">Post-Match Analysis</h4>
                      <p className="mt-1 text-sm text-muted-foreground">Live reactions & interviews</p>
                    </div>
                    <ChevronIcon className="h-5 w-5 text-muted-foreground" />
                  </div>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </TabsContent>

        {/* TAB 2: MATCHS - Page complète avec filtres */}
        <TabsContent value="matches" className="m-0 p-4 space-y-4 animate-fade-in">
          {/* Last Match */}
          <div>
            <h3 className="text-lg font-bold mb-3">Dernier Match</h3>
            <Card className="interactive-card overflow-hidden border-0 shadow-lg">
              <div className="relative h-48 bg-gradient-to-br from-primary/20 to-secondary">
                <Image
                  src={lastMatch.image}
                  alt={lastMatch.opponent}
                  fill
                  className="object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="relative p-6 h-full flex flex-col justify-end">
                  <Badge className="mb-3 w-fit bg-primary border-0">{lastMatch.competition}</Badge>
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <h4 className="font-bold text-white text-xl">ESS</h4>
                    </div>
                    <div className="text-center">
                      <p className="text-3xl font-bold text-white">{lastMatch.score}</p>
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-xl">{lastMatch.opponent}</h4>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-white/80 text-sm">
                    <Calendar className="h-4 w-4" />
                    <span>{lastMatch.date}</span>
                    <span>•</span>
                    <span>{lastMatch.venue}</span>
                  </div>
                  <Button className="mt-4 w-full rounded-xl" size="lg">
                    <Play className="h-4 w-4 me-2" />
                    Voir les Highlights
                  </Button>
                </div>
              </div>
            </Card>
          </div>

          {/* Season Filter */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-bold">Matchs Historiques</h3>
              <Select value={selectedSeason} onValueChange={setSelectedSeason}>
                <SelectTrigger className="w-[140px] rounded-xl">
                  <Filter className="h-4 w-4 me-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {seasons.map((season) => (
                    <SelectItem key={season} value={season}>
                      {season}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Historical Matches List */}
            <div className="space-y-3">
              {filteredMatches.map((match) => (
                <Card key={match.id} className="interactive-card overflow-hidden border-0 shadow-sm">
                  <div className="flex gap-3">
                    <div className="relative h-24 w-32 shrink-0 rounded-xl overflow-hidden bg-gradient-to-br from-muted to-muted/70">
                      <Image
                        src={match.image}
                        alt={match.opponent}
                        fill
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-black/20" />
                    </div>
                    <div className="flex-1 p-3">
                      <div className="flex items-center justify-between mb-2">
                        <Badge variant="outline" className="text-xs rounded-lg">
                          {match.competition}
                        </Badge>
                        <span className="text-xs text-muted-foreground">{match.date}</span>
                      </div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-semibold text-sm">ESS</span>
                        <span className="font-bold text-lg">{match.score}</span>
                        <span className="font-semibold text-sm">{match.opponent}</span>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <span>{match.venue}</span>
                      </div>
                      <Button variant="ghost" size="sm" className="mt-2 h-7 text-xs rounded-lg">
                        Voir détails
                        <ChevronIcon className="h-3 w-3 ms-1" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {filteredMatches.length === 0 && (
              <Card className="p-8 text-center border-0 shadow-sm">
                <Trophy className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                <p className="text-muted-foreground">Aucun match trouvé pour cette saison</p>
              </Card>
            )}
          </div>
        </TabsContent>

        {/* TAB 3: EMISSIONS - Contenu original */}
        <TabsContent value="emissions" className="m-0 p-4 space-y-4 animate-fade-in">
          {/* Featured Emission */}
          <Card className="interactive-card overflow-hidden border-0 shadow-lg animate-slide-up">
            <div className="relative aspect-video bg-gradient-to-br from-primary/30 via-primary/10 to-muted">
              <Image
                src="/assistant-coach.png"
                alt="Featured Emission"
                fill
                className="object-cover opacity-50"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <Button size="lg" className="h-16 w-16 rounded-full p-0 shadow-xl bg-white/20 hover:bg-white/30">
                  <Play className="h-8 w-8 fill-white text-white" />
                </Button>
              </div>
              <Badge className="absolute start-3 top-3 bg-primary border-0 shadow-md">En Direct</Badge>
              <div className="absolute bottom-3 end-3 rounded-lg bg-black/70 px-2 py-1 text-xs text-white">45:30</div>
            </div>
            <div className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <Radio className="h-4 w-4 text-red-500" />
                <span className="text-xs font-semibold text-red-500">LIVE</span>
              </div>
              <h3 className="font-bold text-balance">Pre-Match Studio</h3>
              <p className="mt-2 text-sm text-muted-foreground">Analyse avant match avec Karim Haggui & Oussama Darragi</p>
              <div className="mt-3 flex items-center gap-4 text-sm text-muted-foreground">
                <span>12.5K spectateurs</span>
                <span>•</span>
                <span>En cours</span>
              </div>
            </div>
          </Card>

          {/* Emission Series */}
          <div>
            <h3 className="text-lg font-bold mb-3">Émissions Populaires</h3>
            <div className="space-y-3">
              <Card className="interactive-card p-4 border-0 shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="relative h-20 w-20 shrink-0 rounded-xl overflow-hidden bg-primary/10">
                    <Image
                      src="/goalkeeper-coach.jpg"
                      alt="Legends Talk"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold">Legends Talk</h4>
                    <p className="text-sm text-muted-foreground">Interviews avec les légendes du club</p>
                    <div className="mt-2 flex items-center gap-2">
                      <Badge variant="outline" className="text-xs rounded-lg">
                        24 Épisodes
                      </Badge>
                      <Clock className="h-3 w-3 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">45 min</span>
                    </div>
                  </div>
                  <ChevronIcon className="h-5 w-5 text-muted-foreground" />
                </div>
              </Card>

              <Card className="interactive-card p-4 border-0 shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="relative h-20 w-20 shrink-0 rounded-xl overflow-hidden bg-primary/10">
                    <Image
                      src="/football-coach-elderly.jpg"
                      alt="Tactical Breakdown"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold">Tactical Breakdown</h4>
                    <p className="text-sm text-muted-foreground">Analyse tactique approfondie</p>
                    <div className="mt-2 flex items-center gap-2">
                      <Badge variant="outline" className="text-xs rounded-lg">
                        18 Épisodes
                      </Badge>
                      <Clock className="h-3 w-3 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">30 min</span>
                    </div>
                  </div>
                  <ChevronIcon className="h-5 w-5 text-muted-foreground" />
                </div>
              </Card>

              {/* Premium Emission */}
              <Card className="interactive-card p-4 border-primary/20 shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="relative h-20 w-20 shrink-0 rounded-xl overflow-hidden bg-primary/20">
                    <Image
                      src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&q=80"
                      alt="Inside Locker Room"
                      fill
                      className="object-cover opacity-60"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Lock className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="mb-1 flex items-center gap-2">
                      <h4 className="font-bold">Inside the Locker Room</h4>
                      <Badge className="bg-primary text-xs border-0">{t("premium")}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">Accès exclusif aux vestiaires</p>
                    <Button size="sm" className="mt-2 rounded-xl">
                      {t("subscribe")}
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* Recent Episodes */}
          <div>
            <h3 className="text-lg font-bold mb-3">Dernières Émissions</h3>
            <div className="space-y-2">
              <Card className="interactive-card p-3 border-0 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="relative h-16 w-16 shrink-0 rounded-lg overflow-hidden bg-primary/10">
                    <Image
                      src="/placeholder.jpg"
                      alt="Episode 46"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <Button size="icon" variant="outline" className="absolute shrink-0 rounded-xl bg-white/80">
                    <Play className="h-4 w-4" />
                  </Button>
                  <div className="flex-1">
                    <p className="text-sm font-semibold">Épisode 46: Road to Glory</p>
                    <p className="text-xs text-muted-foreground">Il y a 2 jours • 52 min</p>
                  </div>
                  <Button size="icon" variant="ghost" className="rounded-xl">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </Card>

              <Card className="interactive-card p-3 border-0 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="relative h-16 w-16 shrink-0 rounded-lg overflow-hidden bg-primary/10">
                    <Image
                      src="/placeholder.jpg"
                      alt="Episode 45"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <Button size="icon" variant="outline" className="absolute shrink-0 rounded-xl bg-white/80">
                    <Play className="h-4 w-4" />
                  </Button>
                  <div className="flex-1">
                    <p className="text-sm font-semibold">Épisode 45: CAF Champions Review</p>
                    <p className="text-xs text-muted-foreground">Il y a 1 semaine • 48 min</p>
                  </div>
                  <Button size="icon" variant="ghost" className="rounded-xl">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* TAB 4: HIGHLIGHTS - Contenu original */}
        <TabsContent value="highlights" className="m-0 p-4 space-y-4 animate-fade-in">
          {/* Featured Highlight */}
          <Card className="interactive-card overflow-hidden border-0 shadow-lg animate-slide-up">
            <div className="relative aspect-video bg-gradient-to-br from-primary/30 via-primary/10 to-muted">
              <Image
                src="/football-training-session-behind-scenes.jpg"
                alt="Match Highlights"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <Button size="lg" className="h-16 w-16 rounded-full p-0 shadow-xl bg-white/20 hover:bg-white/30">
                  <Play className="h-8 w-8 fill-white text-white" />
                </Button>
              </div>
              <Badge className="absolute start-3 top-3 bg-primary border-0 shadow-md">Featured</Badge>
              <div className="absolute bottom-3 end-3 rounded-lg bg-black/70 px-2 py-1 text-xs text-white">12:45</div>
            </div>
            <div className="p-4">
              <h3 className="font-bold text-balance">Résumé du Match: ESS 3-1 US Monastir</h3>
              <p className="mt-2 text-sm text-muted-foreground">Tous les buts et moments clés du match</p>
              <div className="mt-3 flex items-center gap-4 text-sm text-muted-foreground">
                <span>Il y a 2 jours</span>
                <span>•</span>
                <span>85K vues</span>
              </div>
            </div>
          </Card>

          {/* Premium Locked Content */}
          <Card className="interactive-card overflow-hidden border-0 shadow-sm animate-slide-up stagger-1">
            <div className="relative aspect-video bg-gradient-to-br from-muted to-muted/50">
              <Image
                src="/placeholder.jpg"
                alt="Behind the Scenes"
                fill
                className="object-cover opacity-40"
              />
              <div className="absolute inset-0 flex items-center justify-center backdrop-blur-[2px]">
                <div className="text-center">
                  <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/20 backdrop-blur-sm">
                    <Lock className="h-6 w-6 text-primary" />
                  </div>
                  <p className="font-semibold">{t("premium")}</p>
                  <Button size="sm" className="mt-3 rounded-xl">
                    {t("subscribe")}
                  </Button>
                </div>
              </div>
              <Badge className="absolute start-3 top-3 bg-primary border-0 shadow-md">{t("exclusiveContent")}</Badge>
            </div>
            <div className="p-4">
              <h3 className="font-bold">{t("behindTheScenes")}</h3>
              <p className="mt-2 text-sm text-muted-foreground">Accès exclusif aux préparations de l'équipe</p>
            </div>
          </Card>

          {/* Highlights Grid */}
          <div>
            <h3 className="text-lg font-bold mb-3">Derniers Highlights</h3>
            <div className="space-y-3">
              <Card className="interactive-card overflow-hidden border-0 shadow-sm">
                <div className="flex gap-3">
                  <div className="relative h-24 w-36 shrink-0 rounded-xl overflow-hidden bg-gradient-to-br from-muted to-muted/70">
                    <Image
                      src="/striker-portrait.jpg"
                      alt="Player Interview"
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                      <Play className="h-8 w-8 text-white fill-white/50" />
                    </div>
                    <div className="absolute bottom-2 end-2 rounded bg-black/70 px-1.5 py-0.5 text-xs text-white">
                      8:32
                    </div>
                  </div>
                  <div className="flex-1 py-2 pe-3">
                    <h4 className="font-semibold text-sm leading-tight">Interview Joueur: Le Capitaine Parle</h4>
                    <p className="mt-1 text-xs text-muted-foreground">Il y a 4 jours • 42K vues</p>
                  </div>
                </div>
              </Card>

              <Card className="interactive-card overflow-hidden border-0 shadow-sm">
                <div className="flex gap-3">
                  <div className="relative h-24 w-36 shrink-0 rounded-xl overflow-hidden bg-gradient-to-br from-primary/20 to-muted">
                    <Image
                      src="/defender-portrait.jpg"
                      alt="Tactical Analysis"
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                      <Play className="h-8 w-8 text-white fill-white/50" />
                    </div>
                    <div className="absolute bottom-2 end-2 rounded bg-black/70 px-1.5 py-0.5 text-xs text-white">
                      15:20
                    </div>
                  </div>
                  <div className="flex-1 py-2 pe-3">
                    <h4 className="font-semibold text-sm leading-tight">Analyse Tactique: Comment Nous Avons Gagné</h4>
                    <p className="mt-1 text-xs text-muted-foreground">Il y a 1 semaine • 38K vues</p>
                  </div>
                </div>
              </Card>

              <Card className="interactive-card overflow-hidden border-0 shadow-sm">
                <div className="flex gap-3">
                  <div className="relative h-24 w-36 shrink-0 rounded-xl overflow-hidden bg-gradient-to-br from-amber-500/20 to-muted">
                    <Image
                      src="/midfielder-portrait.jpg"
                      alt="Training Session"
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                      <Play className="h-8 w-8 text-white fill-white/50" />
                    </div>
                    <div className="absolute bottom-2 end-2 rounded bg-black/70 px-1.5 py-0.5 text-xs text-white">
                      5:45
                    </div>
                  </div>
                  <div className="flex-1 py-2 pe-3">
                    <h4 className="font-semibold text-sm leading-tight">Session d'Entraînement: Les Meilleurs Moments</h4>
                    <p className="mt-1 text-xs text-muted-foreground">Il y a 3 jours • 28K vues</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </TabsContent>
      </Tabs>

      <BottomNav />
    </div>
  )
}

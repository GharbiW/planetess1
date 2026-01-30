"use client"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import Image from "next/image"
import { motion } from "framer-motion"
import { 
  ArrowLeft, 
  Star, 
  Share2, 
  MapPin,
  Clock,
  Users,
  TrendingUp
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { BottomNav } from "@/components/bottom-nav"
import { useLanguage } from "@/lib/language-context"
import { staggerContainer, staggerItem } from "@/lib/animations"

export default function MatchDetailPage() {
  const { t } = useLanguage()
  const params = useParams()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("details")

  // Mock match data: ESS - CSS 3-1
  const match = {
    id: "ess-css-live",
    home: "ESS",
    away: "CSS",
    homeScore: 3,
    awayScore: 1,
    time: "78'",
    status: "live",
    competition: "Ligue 1 Professionnelle",
    venue: "Stade Olympique de Sousse",
    date: "Jan 17, 2026",
    attendance: "24,500",
    referee: "Sadok Selmi",
    events: [
      { time: "23'", type: "goal", player: "M. Y. Chaabani", team: "home" },
      { time: "42'", type: "yellow", player: "M. A. Ben Amor", team: "home" },
      { time: "45+2'", type: "goal", player: "Cristo", team: "home" },
      { time: "55'", type: "goal", player: "A. Harzi", team: "away" },
      { time: "58'", type: "yellow", player: "M. Dahmen", team: "away" },
      { time: "67'", type: "goal", player: "M. Senghor", team: "home" },
      { time: "72'", type: "yellow", player: "S. Trabelsi", team: "away" },
    ],
    stats: [
      { label: "Possession", home: 58, away: 42 },
      { label: "Total Shots", home: 14, away: 8 },
      { label: "Shots on Target", home: 7, away: 3 },
      { label: "Corners", home: 6, away: 4 },
      { label: "Fouls", home: 12, away: 15 },
      { label: "Offsides", home: 2, away: 3 },
      { label: "Yellow Cards", home: 1, away: 3 },
    ],
    lineups: {
      home: [
        { id: 1, name: "Sabri Ben Hessen", number: 32, pos: "GK", x: 50, y: 8, rating: 7.4 },
        { id: 2, name: "Salaheddine Ghedamsi", number: 26, pos: "RB", x: 15, y: 25, rating: 7.4 },
        { id: 3, name: "Nassim Hnid", number: 5, pos: "CB", x: 38, y: 22, rating: 7.5 },
        { id: 4, name: "Zied Boughattas", number: 15, pos: "CB", x: 62, y: 22, rating: 7.1 },
        { id: 5, name: "Ghofrane Naouali", number: 3, pos: "LB", x: 85, y: 25, rating: 7.2 },
        { id: 6, name: "Cedrik Gbo", number: 6, pos: "DM", x: 50, y: 38, rating: 7.5 },
        { id: 7, name: "Mohamed Hedi Bouslama", number: 19, pos: "CM", x: 30, y: 50, rating: 7.1 },
        { id: 8, name: "Fedi Ben Choug", number: 25, pos: "CM", x: 70, y: 50, rating: 7.7 },
        { id: 9, name: "Cristo", number: 18, pos: "RW", x: 20, y: 70, rating: 7.6, scored: true },
        { id: 10, name: "Mohamed Rayane Anane", number: 30, pos: "LW", x: 80, y: 70, rating: 7.3 },
        { id: 11, name: "Mohamed Yassine Chaabani", number: 9, pos: "ST", x: 50, y: 85, rating: 6.9, scored: true },
      ],
      away: []
    }
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="flex items-center justify-between p-4">
          <Button
            size="icon"
            variant="ghost"
            onClick={() => router.back()}
            className="h-10 w-10 rounded-xl text-foreground/70 hover:text-foreground hover:bg-muted"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="text-center">
            <p className="text-[10px] text-muted-foreground uppercase">{match.competition}</p>
          </div>
          <Button
            size="icon"
            variant="ghost"
            className="h-10 w-10 rounded-xl text-foreground/70 hover:text-foreground hover:bg-muted"
          >
            <Share2 className="h-5 w-5" />
          </Button>
        </div>
      </header>

      {/* Score Header */}
      <div className="p-6">
        <div className="flex items-center justify-between">
          {/* Home Team */}
          <div className="flex flex-col items-center gap-2 flex-1">
            <div className="relative h-16 w-16 rounded-2xl overflow-hidden bg-white">
              <Image 
                src="https://upload.wikimedia.org/wikipedia/fr/thumb/5/52/Blason_%C3%A9toile_du_sahel.svg/1280px-Blason_%C3%A9toile_du_sahel.svg.png"
                alt="ESS Logo"
                fill
                className="object-contain p-2"
              />
            </div>
            <span className="text-sm font-bold text-white">{match.home}</span>
          </div>

          {/* Score */}
          <div className="flex flex-col items-center gap-2 px-6">
            <div className="flex items-center gap-3">
              <span className="text-4xl font-bold text-white">{match.homeScore}</span>
              <span className="text-2xl text-white/30">-</span>
              <span className="text-4xl font-bold text-white">{match.awayScore}</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#C1070A]/20">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C1070A] animate-pulse-live" />
              <span className="text-xs font-bold text-[#C1070A]">{match.time}</span>
            </div>
          </div>

          {/* Away Team */}
          <div className="flex flex-col items-center gap-2 flex-1">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-muted">
              <span className="text-xl font-bold text-white">{match.away}</span>
            </div>
            <span className="text-sm font-bold text-white">{match.away}</span>
          </div>
        </div>

        {/* Match Info */}
        <div className="flex items-center justify-center gap-4 mt-4 text-[10px] text-muted-foreground">
          <div className="flex items-center gap-1">
            <MapPin className="h-3 w-3" />
            <span>{match.venue}</span>
          </div>
          <span>•</span>
          <div className="flex items-center gap-1">
            <Users className="h-3 w-3" />
            <span>{match.attendance}</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-4">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3 rounded-xl bg-muted p-1 h-11">
            <TabsTrigger 
              value="details" 
              className="rounded-lg text-xs data-[state=active]:bg-[#C1070A] data-[state=active]:text-white"
            >
              {t("details") || "Details"}
            </TabsTrigger>
            <TabsTrigger 
              value="lineups" 
              className="rounded-lg text-xs data-[state=active]:bg-[#C1070A] data-[state=active]:text-white"
            >
              {t("lineups") || "Lineups"}
            </TabsTrigger>
            <TabsTrigger 
              value="stats" 
              className="rounded-lg text-xs data-[state=active]:bg-[#C1070A] data-[state=active]:text-white"
            >
              {t("stats") || "Stats"}
            </TabsTrigger>
          </TabsList>

          {/* DETAILS TAB */}
          <TabsContent value="details" className="mt-4">
            <motion.div 
              className="space-y-3"
              variants={staggerContainer}
              initial="initial"
              animate="animate"
            >
              <h3 className="text-xs text-muted-foreground uppercase tracking-wider mb-3">
                {t("matchEvents") || "Match Events"}
              </h3>
              
              {match.events.map((event, index) => (
                <motion.div 
                  key={index}
                  variants={staggerItem}
                  className={`flex items-center gap-3 ${
                    event.team === "home" ? "" : "flex-row-reverse"
                  }`}
                >
                  <div className={`flex-1 flex items-center gap-2 ${
                    event.team === "home" ? "" : "flex-row-reverse"
                  }`}>
                    <span className="text-[10px] text-muted-foreground/70 w-8 text-center">{event.time}</span>
                    <div className={`flex items-center gap-2 premium-card rounded-lg px-3 py-2 ${
                      event.team === "home" ? "" : "flex-row-reverse"
                    }`}>
                      {event.type === "goal" && (
                        <span className="text-sm">⚽</span>
                      )}
                      {event.type === "yellow" && (
                        <span className="w-3 h-4 bg-yellow-400 rounded-sm" />
                      )}
                      {event.type === "red" && (
                        <span className="w-3 h-4 bg-red-500 rounded-sm" />
                      )}
                      <span className="text-xs text-white">{event.player}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>

          {/* LINEUPS TAB */}
          <TabsContent value="lineups" className="mt-4">
            <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-gradient-to-b from-green-900 to-green-800">
              {/* Field markings */}
              <div className="absolute inset-0">
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-white/30" />
                <div className="absolute top-[18%] left-[15%] right-[15%] h-[35%] border border-white/30" />
                <div className="absolute top-[50%] left-0 right-0 h-[1px] bg-white/30" />
                <div className="absolute top-[50%] left-1/2 -translate-x-1/2 w-20 h-20 rounded-full border border-white/30" />
              </div>

              {/* Players */}
              {match.lineups.home.map((player) => (
                <div
                  key={player.id}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${player.x}%`, top: `${100 - player.y}%` }}
                >
                  <div className="flex flex-col items-center">
                    <div className={`relative flex h-8 w-8 items-center justify-center rounded-full ${
                      player.scored ? "bg-[#C1070A] ring-2 ring-yellow-400" : "bg-[#C1070A]"
                    }`}>
                      <span className="text-[10px] font-bold text-white">{player.number}</span>
                      {player.scored && (
                        <span className="absolute -top-1 -right-1 text-[10px]">⚽</span>
                      )}
                    </div>
                    <span className="text-[8px] text-foreground font-medium mt-0.5 bg-background/50 px-1 rounded">
                      {player.name.split(' ').pop()}
                    </span>
                    <span className="text-[8px] text-yellow-400 font-bold">{player.rating}</span>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-[10px] text-muted-foreground/70 text-center mt-3">
              Tap on a player for detailed stats
            </p>
          </TabsContent>

          {/* STATS TAB */}
          <TabsContent value="stats" className="mt-4 space-y-4">
            {match.stats.map((stat, index) => {
              const total = stat.home + stat.away
              const homePercent = (stat.home / total) * 100
              
              return (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-white">{stat.home}</span>
                    <span className="text-muted-foreground">{stat.label}</span>
                    <span className="font-bold text-white">{stat.away}</span>
                  </div>
                  <div className="flex gap-1 h-2">
                    <div 
                      className="bg-[#C1070A] rounded-l"
                      style={{ width: `${homePercent}%` }}
                    />
                    <div 
                      className="bg-white/30 rounded-r"
                      style={{ width: `${100 - homePercent}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </TabsContent>
        </Tabs>
      </div>

      <BottomNav />
    </div>
  )
}

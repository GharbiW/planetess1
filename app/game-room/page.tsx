"use client"

import { useState } from "react"
import { PageHeader } from "@/components/page-header"
import { BottomNav } from "@/components/bottom-nav"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/lib/language-context"
import { useRouter } from "next/navigation"
import {
  Gamepad2,
  Users,
  Brain,
  User,
  Image,
  Users2,
  Target,
  Trophy,
  Zap,
  Play,
  Clock
} from "lucide-react"

export default function GameRoomPage() {
  const { t } = useLanguage()
  const router = useRouter()
  const [selectedMode, setSelectedMode] = useState<"single" | "live1v1" | null>(null)

  if (selectedMode === "single") {
    router.push("/game-room/single")
    return null
  }

  if (selectedMode === "live1v1") {
    router.push("/game-room/live")
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/30 pb-24">
      <PageHeader title="Game Room" subtitle="Jouez et défiez vos amis" />

      <div className="p-4 space-y-6">
        {/* Hero Section */}
        <Card className="border-0 shadow-xl bg-gradient-to-br from-primary/10 via-primary/5 to-background">
          <CardContent className="p-6 text-center">
            <div className="flex items-center justify-center mb-4">
              <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-primary shadow-2xl shadow-primary/25">
                <Gamepad2 className="h-10 w-10 text-white" />
              </div>
            </div>
            <h1 className="text-2xl font-bold mb-2">Game Room</h1>
            <p className="text-muted-foreground">
              Testez vos connaissances et défiez vos amis dans 6 jeux différents
            </p>
          </CardContent>
        </Card>

        {/* Mode Selection */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold px-2">Choisissez un mode</h2>
          
          {/* Single Player Mode */}
          <Card 
            className="border-0 shadow-md hover:shadow-lg transition-all cursor-pointer group"
            onClick={() => router.push("/game-room/single")}
          >
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 group-hover:bg-blue-500/20 transition-colors">
                  <User className="h-7 w-7 text-blue-500" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-lg font-bold">Mode Solo</h3>
                    <Badge variant="secondary">Pratique</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">
                    Jouez aux 6 jeux à votre rythme. Améliorez vos scores et débloquez de nouveaux défis.
                  </p>
                  <Button 
                    className="w-full rounded-xl"
                    onClick={(e) => {
                      e.stopPropagation()
                      router.push("/game-room/single")
                    }}
                  >
                    <Play className="h-4 w-4 mr-2" />
                    Commencer
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Live 1v1 Mode */}
          <Card 
            className="border-0 shadow-md hover:shadow-lg transition-all cursor-pointer group bg-gradient-to-br from-orange-500/5 to-red-500/5"
            onClick={() => router.push("/game-room/live")}
          >
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500/10 group-hover:bg-orange-500/20 transition-colors">
                  <Users className="h-7 w-7 text-orange-500" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-lg font-bold">Live 1v1</h3>
                    <Badge variant="default" className="bg-orange-500">
                      <Zap className="h-3 w-3 mr-1" />
                      En direct
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">
                    Affrontez un autre joueur en temps réel. Jouez aux 6 jeux à tour de rôle et voyez qui remporte la victoire!
                  </p>
                  <Button 
                    variant="outline"
                    className="w-full rounded-xl border-orange-500/50 hover:bg-orange-500/10"
                    onClick={(e) => {
                      e.stopPropagation()
                      router.push("/game-room/live")
                    }}
                  >
                    <Users className="h-4 w-4 mr-2" />
                    Trouver un adversaire
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Game Types Preview */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold px-2">Les 6 jeux disponibles</h2>
          
          <div className="grid grid-cols-2 gap-3">
            {[
              { type: "quiz", icon: Brain, name: "Quiz", color: "bg-purple-500" },
              { type: "whoPlayer", icon: User, name: "Qui est-ce?", color: "bg-blue-500" },
              { type: "goalDraw", icon: Target, name: "Dessine le but", color: "bg-green-500" },
              { type: "puzzle", icon: Image, name: "Puzzle", color: "bg-pink-500" },
              { type: "lineup", icon: Users2, name: "Composition", color: "bg-amber-500" },
              { type: "goalScore", icon: Trophy, name: "Marque des buts", color: "bg-red-500" }
            ].map((game) => {
              const Icon = game.icon
              return (
                <Card key={game.type} className="border-0 shadow-sm hover:shadow-md transition-all">
                  <CardContent className="p-4 text-center">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${game.color} mx-auto mb-2`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <p className="text-sm font-semibold">{game.name}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Stats Preview */}
        <Card className="border-0 shadow-md bg-gradient-to-r from-primary/5 to-amber-500/5">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Vos meilleurs scores</p>
                <p className="text-2xl font-bold">À venir</p>
              </div>
              <Trophy className="h-8 w-8 text-amber-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <BottomNav />
    </div>
  )
}


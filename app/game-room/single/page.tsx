"use client"

import { useState, useEffect } from "react"
import { PageHeader } from "@/components/page-header"
import { BottomNav } from "@/components/bottom-nav"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/lib/language-context"
import { useRouter } from "next/navigation"
import { gameSessionRepo } from "@/lib/repo/gameSession"
import {
  Brain,
  User,
  Target,
  Image,
  Users2,
  Trophy,
  ArrowRight,
  Star,
  Clock,
  TrendingUp
} from "lucide-react"
import type { GameType } from "@/types"

interface GameInfo {
  type: GameType
  name: string
  description: string
  icon: typeof Brain
  color: string
  difficulty: "easy" | "medium" | "hard"
  maxPoints: number
}

const GAMES: GameInfo[] = [
  {
    type: "quiz",
    name: "Quiz",
    description: "Questions sur l'histoire du club, les joueurs et les matchs",
    icon: Brain,
    color: "bg-purple-500",
    difficulty: "medium",
    maxPoints: 100
  },
  {
    type: "whoPlayer",
    name: "Qui est-ce?",
    description: "Identifiez les joueurs à partir d'images et d'indices",
    icon: User,
    color: "bg-blue-500",
    difficulty: "medium",
    maxPoints: 100
  },
  {
    type: "goalDraw",
    name: "Dessine le but",
    description: "Reconstituez les trajectoires des buts légendaires",
    icon: Target,
    color: "bg-green-500",
    difficulty: "hard",
    maxPoints: 100
  },
  {
    type: "puzzle",
    name: "Puzzle",
    description: "Reconstituez les photos de profil des joueurs",
    icon: Image,
    color: "bg-pink-500",
    difficulty: "medium",
    maxPoints: 100
  },
  {
    type: "lineup",
    name: "Composition",
    description: "Reconstituez les compositions d'équipe des matchs historiques",
    icon: Users2,
    color: "bg-amber-500",
    difficulty: "hard",
    maxPoints: 220
  },
  {
    type: "goalScore",
    name: "Marque des buts",
    description: "Jeu d'arcade pour marquer le maximum de buts",
    icon: Trophy,
    color: "bg-red-500",
    difficulty: "medium",
    maxPoints: 300
  }
]

export default function SinglePlayerGameSelectionPage() {
  const { t } = useLanguage()
  const router = useRouter()
  const [bestScores, setBestScores] = useState<Record<GameType, number>>({
    quiz: 0,
    whoPlayer: 0,
    goalDraw: 0,
    puzzle: 0,
    lineup: 0,
    goalScore: 0
  })

  useEffect(() => {
    // Load best scores
    const userId = "current-user"
    try {
      // Try to get from profile repo if available
      const { profileRepo } = require("@/lib/repo/profile")
      const currentId = profileRepo.getCurrentUserId()
      if (currentId) {
        // Use actual user ID if available
      }
    } catch {
      // Fallback to default
    }
    
    const scores: Record<GameType, number> = {
      quiz: gameSessionRepo.getBestScore("quiz", userId),
      whoPlayer: gameSessionRepo.getBestScore("whoPlayer", userId),
      goalDraw: gameSessionRepo.getBestScore("goalDraw", userId),
      puzzle: gameSessionRepo.getBestScore("puzzle", userId),
      lineup: gameSessionRepo.getBestScore("lineup", userId),
      goalScore: gameSessionRepo.getBestScore("goalScore", userId)
    }
    setBestScores(scores)
  }, [])

  const handleGameSelect = (gameType: GameType) => {
    router.push(`/game-room/single/${gameType}`)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/30 pb-24">
      <PageHeader title="Mode Solo" subtitle="Choisissez un jeu" backHref="/game-room" />

      <div className="p-4 space-y-4">
        <div className="grid gap-4">
          {GAMES.map((game) => {
            const Icon = game.icon
            const bestScore = bestScores[game.type]
            
            return (
              <Card
                key={game.type}
                className="border-0 shadow-md hover:shadow-lg transition-all cursor-pointer group"
                onClick={() => handleGameSelect(game.type)}
              >
                <CardContent className="p-5">
                  <div className="flex items-start gap-4">
                    <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${game.color} shadow-md group-hover:scale-110 transition-transform`}>
                      <Icon className="h-7 w-7 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-lg font-bold group-hover:text-primary transition-colors">
                          {game.name}
                        </h3>
                        <Badge variant="secondary" className="text-xs">
                          {game.difficulty === "easy" ? "Facile" : game.difficulty === "medium" ? "Moyen" : "Difficile"}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        {game.description}
                      </p>
                      <div className="flex items-center gap-4">
                        {bestScore > 0 ? (
                          <div className="flex items-center gap-1 text-sm">
                            <Trophy className="h-4 w-4 text-amber-500" />
                            <span className="font-semibold">Meilleur: {bestScore} pts</span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <Clock className="h-4 w-4" />
                            <span>Pas encore joué</span>
                          </div>
                        )}
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Star className="h-4 w-4" />
                          <span>Max: {game.maxPoints} pts</span>
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Stats Card */}
        <Card className="border-0 shadow-md bg-gradient-to-r from-primary/5 to-amber-500/5">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total des points</p>
                <p className="text-2xl font-bold">
                  {Object.values(bestScores).reduce((sum, score) => sum + score, 0)}
                </p>
              </div>
              <TrendingUp className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
      </div>

      <BottomNav />
    </div>
  )
}


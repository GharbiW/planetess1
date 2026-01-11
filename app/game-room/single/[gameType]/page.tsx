"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { PageHeader } from "@/components/page-header"
import { BottomNav } from "@/components/bottom-nav"
import { Button } from "@/components/ui/button"
import { gameSessionRepo } from "@/lib/repo/gameSession"
import { QuizGame } from "@/components/games/quiz/quiz-game"
import { WhoPlayerGame } from "@/components/games/who-player/who-player-game"
import type { GameType, GameScore } from "@/types"

export default function SingleGamePage() {
  const params = useParams()
  const router = useRouter()
  const gameType = params.gameType as GameType
  const [sessionId, setSessionId] = useState<string | null>(null)

  useEffect(() => {
    // Create session
    const session = gameSessionRepo.createSession("single", gameType)
    setSessionId(session.id)
  }, [gameType])

  const handleGameComplete = (score: GameScore) => {
    if (!sessionId) return

    // Update session score
    gameSessionRepo.updateScore(sessionId, score)
    
    // Complete session
    gameSessionRepo.completeSession(sessionId)

    // Navigate back to game selection after a delay
    setTimeout(() => {
      router.push("/game-room/single")
    }, 3000)
  }

  const handleBack = () => {
    if (sessionId) {
      // Abandon session
      gameSessionRepo.completeSession(sessionId)
    }
    router.push("/game-room/single")
  }

  const getGameTitle = (type: GameType): string => {
    const titles: Record<GameType, string> = {
      quiz: "Quiz",
      whoPlayer: "Qui est-ce?",
      goalDraw: "Dessine le but",
      puzzle: "Puzzle",
      lineup: "Composition",
      goalScore: "Marque des buts"
    }
    return titles[type] || "Jeu"
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/30 pb-24">
      <PageHeader 
        title={getGameTitle(gameType)} 
        backHref="/game-room/single"
        showBack={true}
      />

      <div className="p-4">
        {gameType === "quiz" && (
          <QuizGame onComplete={handleGameComplete} />
        )}
        
        {gameType === "whoPlayer" && (
          <WhoPlayerGame onComplete={handleGameComplete} />
        )}
        
        {!["quiz", "whoPlayer"].includes(gameType) && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Jeu en cours de développement</p>
            <Button 
              className="mt-4 rounded-xl"
              onClick={handleBack}
            >
              Retour
            </Button>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  )
}


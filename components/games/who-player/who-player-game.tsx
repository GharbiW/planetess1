"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { CheckCircle2, XCircle, Eye, EyeOff, User } from "lucide-react"
import Image from "next/image"
import type { WhoPlayerGame as WhoPlayerGameType, GameScore } from "@/types"
import { gameRoomRepo } from "@/lib/repo/gameRoom"
import { dataRepo } from "@/lib/repo/data"
import type { PlayerStats } from "@/types"

interface WhoPlayerGameProps {
  onComplete: (score: GameScore) => void
  difficulty?: "easy" | "medium" | "hard"
}

export function WhoPlayerGame({ onComplete, difficulty }: WhoPlayerGameProps) {
  const [game, setGame] = useState<WhoPlayerGameType | null>(null)
  const [hintsUsed, setHintsUsed] = useState<number[]>([])
  const [selectedPlayerId, setSelectedPlayerId] = useState<string | null>(null)
  const [completed, setCompleted] = useState(false)
  const [score, setScore] = useState(0)
  const [startTime] = useState(Date.now())
  const [players, setPlayers] = useState<PlayerStats[]>([])

  useEffect(() => {
    // Load random game
    const whoPlayerGame = gameRoomRepo.getRandomWhoPlayer(difficulty)
    if (whoPlayerGame) {
      setGame(whoPlayerGame)
    }

    // Load players for selection
    const allPlayers = dataRepo.getPlayerStats()
    setPlayers(allPlayers.slice(0, 8)) // Show 8 players to choose from
  }, [difficulty])

  const handleHint = (hintIndex: number) => {
    if (!game || hintsUsed.includes(hintIndex) || completed) return
    setHintsUsed([...hintsUsed, hintIndex])
  }

  const handlePlayerSelect = (playerId: string) => {
    if (!game || completed) return

    setSelectedPlayerId(playerId)
    setCompleted(true)

    const isCorrect = playerId === game.playerId
    const timeSpent = (Date.now() - startTime) / 1000

    // Calculate score: 100 - (hintsUsed * 25)
    const calculatedScore = isCorrect
      ? Math.max(25, 100 - (hintsUsed.length * 25))
      : 0

    setScore(calculatedScore)

    const gameScore: GameScore = {
      gameType: "whoPlayer",
      points: calculatedScore,
      timeSpent: timeSpent,
      details: {
        gameId: game.id,
        correct: isCorrect,
        hintsUsed: hintsUsed.length,
        selectedPlayerId: playerId
      }
    }

    setTimeout(() => {
      onComplete(gameScore)
    }, 2000)
  }

  if (!game) {
    return (
      <Card className="border-0 shadow-md">
        <CardContent className="p-8 text-center">
          <p className="text-muted-foreground">Chargement du jeu...</p>
        </CardContent>
      </Card>
    )
  }

  const selectedHint = hintsUsed.length > 0 ? game.hints[hintsUsed[hintsUsed.length - 1]] : null
  const isCorrect = selectedPlayerId === game.playerId

  return (
    <div className="space-y-4">
      {/* Header */}
      <Card className="border-0 shadow-md">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Qui est ce joueur?</span>
            <Badge variant="secondary">
              Score: {completed ? score : 100 - (hintsUsed.length * 25)} pts
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {/* Image - blurred if no hints used */}
          <div className="relative mb-6 rounded-xl overflow-hidden bg-secondary/50 aspect-square flex items-center justify-center">
            {hintsUsed.length === 0 ? (
              <div className="text-center p-8">
                <EyeOff className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-50" />
                <p className="text-muted-foreground">Image masquée</p>
                <p className="text-xs text-muted-foreground mt-2">Utilisez les indices pour révéler l'image</p>
              </div>
            ) : (
              <Image
                src={game.imageUrl}
                alt="Joueur"
                width={300}
                height={300}
                className={`object-cover w-full h-full ${
                  hintsUsed.length === 1 ? "blur-md" : hintsUsed.length === 2 ? "blur-sm" : ""
                }`}
              />
            )}
          </div>

          {/* Hints */}
          <div className="space-y-2 mb-4">
            <p className="text-sm font-semibold mb-2">Indices disponibles:</p>
            {game.hints.map((hint, index) => {
              const isUsed = hintsUsed.includes(index)
              const isNext = !completed && hintsUsed.length === index

              return (
                <Button
                  key={index}
                  variant={isUsed ? "default" : "outline"}
                  disabled={isUsed || completed}
                  onClick={() => handleHint(index)}
                  className={`w-full justify-start ${
                    isUsed ? "bg-primary" : isNext ? "border-primary" : ""
                  }`}
                >
                  <Eye className={`h-4 w-4 mr-2 ${isUsed ? "" : "opacity-50"}`} />
                  <span className={isUsed ? "" : "opacity-70"}>
                    {hint.type === "position" && "Position"}
                    {hint.type === "stats" && "Statistiques"}
                    {hint.type === "number" && "Numéro"}
                    {hint.type === "name" && "Nom complet"}
                  </span>
                  {isUsed && (
                    <Badge variant="secondary" className="ml-auto">
                      -{hint.pointsDeduction} pts
                    </Badge>
                  )}
                </Button>
              )
            })}
          </div>

          {/* Current Hint Content */}
          {selectedHint && !completed && (
            <Card className="border-primary/50 bg-primary/5">
              <CardContent className="p-4">
                <p className="text-sm font-semibold mb-1">Indice révélé:</p>
                <p className="text-sm">{selectedHint.content}</p>
              </CardContent>
            </Card>
          )}

          {/* Player Selection */}
          {hintsUsed.length > 0 && !completed && (
            <div className="mt-6">
              <p className="text-sm font-semibold mb-3">Sélectionnez le joueur:</p>
              <div className="grid grid-cols-2 gap-3">
                {players.map((player) => (
                  <Button
                    key={player.id}
                    variant={selectedPlayerId === player.id ? "default" : "outline"}
                    onClick={() => handlePlayerSelect(player.id)}
                    className="h-auto p-3 flex-col"
                  >
                    <Avatar className="h-12 w-12 mb-2">
                      <AvatarFallback>{player.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span className="text-xs font-semibold">{player.name}</span>
                  </Button>
                ))}
              </div>
            </div>
          )}

          {/* Result */}
          {completed && (
            <div
              className={`mt-4 p-4 rounded-xl ${
                isCorrect
                  ? "bg-emerald-100 text-emerald-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                {isCorrect ? (
                  <>
                    <CheckCircle2 className="h-5 w-5" />
                    <p className="font-semibold">Correct! +{score} points</p>
                  </>
                ) : (
                  <>
                    <XCircle className="h-5 w-5" />
                    <p className="font-semibold">Incorrect. C'était {game.playerName}</p>
                  </>
                )}
              </div>
              <p className="text-sm">
                {hintsUsed.length > 0
                  ? `Vous avez utilisé ${hintsUsed.length} indice(s)`
                  : "Bravo! Vous avez deviné sans indice!"}
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}


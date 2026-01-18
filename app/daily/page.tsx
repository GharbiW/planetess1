"use client"

import { Calendar, Trophy, Flame, CheckCircle2, Circle } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { AppShell } from "@/components/fan/app-shell"
import { challengeRepo } from "@/lib/repo/challenges"
import { fanProfileRepo } from "@/lib/repo/fanProfile"
import { useEffect, useState } from "react"
import type { Challenge, QuizChallenge } from "@/types"
import { useToast } from "@/hooks/use-toast"

export default function DailyPage() {
  const [challenge, setChallenge] = useState<(Challenge & { isCompleted: boolean }) | null>(null)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [weekProgress, setWeekProgress] = useState({ completed: 0, total: 7, streak: 0 })
  const { toast } = useToast()

  useEffect(() => {
    loadChallenge()
    setWeekProgress(challengeRepo.getWeeklyProgress())
  }, [])

  const loadChallenge = () => {
    const todayChallenge = challengeRepo.getTodayChallenge()
    setChallenge(todayChallenge)
    setShowResult(todayChallenge.isCompleted)
  }

  const handleSubmit = () => {
    if (!challenge || selectedAnswer === null) return

    if (challenge.type === 'quiz') {
      const quizChallenge = challenge as QuizChallenge
      const isCorrect = selectedAnswer === quizChallenge.correctAnswer

      if (isCorrect) {
        challengeRepo.completeChallenge(challenge.id, challenge.points)
        
        toast({
          title: "Bravo! 🎉",
          description: `Vous avez gagné ${challenge.points} points!`,
        })

        // Update local state
        setChallenge({ ...challenge, isCompleted: true })
        setWeekProgress(challengeRepo.getWeeklyProgress())
        
        // Trigger points update
        window.dispatchEvent(new Event('pointsUpdated'))
      } else {
        toast({
          title: "Mauvaise réponse",
          description: "Réessayez demain!",
          variant: "destructive"
        })
      }

      setShowResult(true)
    }
  }

  const getDifficultyColor = (difficulty: string) => {
    const colors = {
      easy: "bg-green-500",
      medium: "bg-amber-500",
      hard: "bg-red-500"
    }
    return colors[difficulty as keyof typeof colors] || "bg-gray-500"
  }

  return (
    <AppShell>
      <div className="min-h-screen bg-gradient-to-b from-background to-secondary/30 pb-24">
        {/* Header */}
        <div className="p-6 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary shadow-xl shadow-primary/25">
            <Calendar className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold mb-2">Défi Quotidien</h1>
          <p className="text-muted-foreground">
            Complétez le défi du jour pour gagner des points
          </p>
        </div>

        {/* Week Progress */}
        <div className="px-4 mb-6">
          <Card className="p-5 border-0 shadow-lg">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Flame className="h-5 w-5 text-orange-500" />
                <span className="font-semibold">Série de {weekProgress.streak} jours</span>
              </div>
              <Badge variant="secondary">{weekProgress.completed}/{weekProgress.total} cette semaine</Badge>
            </div>
            
            <Progress value={(weekProgress.completed / weekProgress.total) * 100} className="h-2" />
            
            <div className="flex justify-between mt-3">
              {Array.from({ length: 7 }).map((_, i) => (
                <div key={i} className="flex flex-col items-center gap-1">
                  {i < weekProgress.completed ? (
                    <CheckCircle2 className="h-6 w-6 text-primary" />
                  ) : (
                    <Circle className="h-6 w-6 text-muted-foreground" />
                  )}
                  <span className="text-xs text-muted-foreground">
                    {['L', 'M', 'M', 'J', 'V', 'S', 'D'][i]}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Challenge */}
        {challenge && (
          <div className="px-4 space-y-4">
            <Card className="p-6 border-0 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <Badge className={`${getDifficultyColor(challenge.difficulty)} text-foreground border-0`}>
                  {challenge.difficulty === 'easy' && 'Facile'}
                  {challenge.difficulty === 'medium' && 'Moyen'}
                  {challenge.difficulty === 'hard' && 'Difficile'}
                </Badge>
                <div className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-amber-500" />
                  <span className="font-bold">{challenge.points} pts</span>
                </div>
              </div>

              {challenge.type === 'quiz' && (
                <>
                  <h2 className="text-lg font-bold mb-4">{(challenge as QuizChallenge).question}</h2>
                  
                  <div className="space-y-2">
                    {(challenge as QuizChallenge).options.map((option, index) => (
                      <button
                        key={index}
                        onClick={() => !showResult && setSelectedAnswer(index)}
                        disabled={showResult || challenge.isCompleted}
                        className={`w-full p-4 rounded-xl text-left transition-all ${
                          selectedAnswer === index
                            ? showResult
                              ? index === (challenge as QuizChallenge).correctAnswer
                                ? 'bg-green-500 text-white'
                                : 'bg-red-500 text-white'
                              : 'bg-primary text-white'
                            : showResult && index === (challenge as QuizChallenge).correctAnswer
                            ? 'bg-green-500/20 border-2 border-green-500'
                            : 'bg-secondary hover:bg-secondary/80'
                        } ${(showResult || challenge.isCompleted) ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>

                  {showResult && (
                    <div className="mt-4 p-4 rounded-xl bg-primary/10">
                      <p className="text-sm font-medium mb-2">Explication:</p>
                      <p className="text-sm">{(challenge as QuizChallenge).explanation}</p>
                    </div>
                  )}

                  {!showResult && !challenge.isCompleted && (
                    <Button
                      onClick={handleSubmit}
                      disabled={selectedAnswer === null}
                      className="w-full mt-4 rounded-xl"
                      size="lg"
                    >
                      Valider ma réponse
                    </Button>
                  )}

                  {challenge.isCompleted && (
                    <div className="mt-4 p-4 rounded-xl bg-green-500/10 border-2 border-green-500/50 text-center">
                      <CheckCircle2 className="h-8 w-8 text-green-500 mx-auto mb-2" />
                      <p className="font-semibold text-green-700 dark:text-green-400">
                        Défi complété! Revenez demain pour un nouveau défi.
                      </p>
                    </div>
                  )}
                </>
              )}
            </Card>
          </div>
        )}
      </div>
    </AppShell>
  )
}


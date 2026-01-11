"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, XCircle, Clock, Brain } from "lucide-react"
import type { QuizChallenge, GameScore } from "@/types"
import { gameRoomRepo } from "@/lib/repo/gameRoom"

interface QuizGameProps {
  onComplete: (score: GameScore) => void
  difficulty?: "easy" | "medium" | "hard"
  timeLimit?: number
}

export function QuizGame({ onComplete, difficulty, timeLimit = 60 }: QuizGameProps) {
  const [question, setQuestion] = useState<QuizChallenge | null>(null)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const [timeRemaining, setTimeRemaining] = useState(timeLimit)
  const [startTime, setStartTime] = useState<number | null>(null)
  const [score, setScore] = useState(0)

  useEffect(() => {
    // Load random question
    const quiz = gameRoomRepo.getRandomQuiz(difficulty)
    setQuestion(quiz)
    setStartTime(Date.now())
  }, [difficulty])

  useEffect(() => {
    if (!submitted && timeRemaining > 0 && startTime !== null) {
      const interval = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            handleTimeout()
            return 0
          }
          return prev - 1
        })
      }, 1000)

      return () => clearInterval(interval)
    }
  }, [submitted, timeRemaining, startTime])

  const handleTimeout = () => {
    if (!submitted && question) {
      handleSubmit(selectedAnswer || -1)
    }
  }

  const handleSubmit = (answerIndex: number) => {
    if (!question || submitted) return

    setSubmitted(true)
    const isCorrect = answerIndex === question.correctAnswer
    const timeSpent = startTime ? (Date.now() - startTime) / 1000 : timeLimit
    
    // Calculate score: 100 points - (time spent / time limit * 50)
    // Faster = more points, but always give some points if correct
    const calculatedScore = isCorrect
      ? Math.max(50, 100 - Math.floor((timeSpent / timeLimit) * 50))
      : 0

    setScore(calculatedScore)

    const gameScore: GameScore = {
      gameType: "quiz",
      points: calculatedScore,
      timeSpent: timeSpent,
      details: {
        questionId: question.id,
        correct: isCorrect,
        selectedAnswer: answerIndex
      }
    }

    // Delay to show result
    setTimeout(() => {
      onComplete(gameScore)
    }, 2000)
  }

  const handleAnswerClick = (index: number) => {
    if (!submitted && selectedAnswer === null) {
      setSelectedAnswer(index)
      handleSubmit(index)
    }
  }

  if (!question) {
    return (
      <Card className="border-0 shadow-md">
        <CardContent className="p-8 text-center">
          <p className="text-muted-foreground">Chargement de la question...</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {/* Timer */}
      <div className="flex items-center justify-between">
        <Badge variant={timeRemaining <= 10 ? "destructive" : "secondary"} className="text-sm">
          <Clock className="h-3 w-3 mr-1" />
          {timeRemaining}s
        </Badge>
        <Badge variant="outline" className="text-sm">
          <Brain className="h-3 w-3 mr-1" />
          Quiz
        </Badge>
      </div>

      {/* Question */}
      <Card className="border-0 shadow-md">
        <CardContent className="p-6">
          <p className="font-bold text-lg mb-6">{question.question}</p>
          
          <div className="space-y-3">
            {question.options.map((option, index) => {
              const isSelected = selectedAnswer === index
              const isCorrect = index === question.correctAnswer
              
              return (
                <button
                  key={index}
                  onClick={() => handleAnswerClick(index)}
                  disabled={submitted}
                  className={`w-full text-start p-4 rounded-xl border-2 transition-all ${
                    submitted
                      ? isCorrect
                        ? "border-emerald-500 bg-emerald-50"
                        : isSelected
                          ? "border-red-500 bg-red-50"
                          : "border-border"
                      : isSelected
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50 hover:bg-primary/5"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={submitted && isCorrect ? "font-semibold" : ""}>
                      {option}
                    </span>
                    {submitted &&
                      (isCorrect ? (
                        <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" />
                      ) : isSelected ? (
                        <XCircle className="h-5 w-5 text-red-500 shrink-0" />
                      ) : null)}
                  </div>
                </button>
              )
            })}
          </div>

          {/* Result */}
          {submitted && (
            <div
              className={`mt-4 p-4 rounded-xl ${
                score > 0
                  ? "bg-emerald-100 text-emerald-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                {score > 0 ? (
                  <>
                    <CheckCircle2 className="h-5 w-5" />
                    <p className="font-semibold">Correct! +{score} points</p>
                  </>
                ) : (
                  <>
                    <XCircle className="h-5 w-5" />
                    <p className="font-semibold">Incorrect</p>
                  </>
                )}
              </div>
              {question.explanation && (
                <p className="text-sm">{question.explanation}</p>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}


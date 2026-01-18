"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import {
  ArrowLeft,
  Brain,
  Check,
  X,
  Trophy,
  Clock,
  ChevronRight,
  Star,
  Zap,
  Image,
  User,
  Puzzle
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"

const quizQuestions = [
  {
    id: 1,
    question: "En quelle année l'Étoile du Sahel a-t-elle remporté sa première Ligue des Champions Africaine?",
    options: ["2005", "2007", "2010", "2012"],
    correct: 1,
    category: "Histoire"
  },
  {
    id: 2,
    question: "Quel est le surnom de l'Étoile du Sahel?",
    options: ["Les Rouges", "L'Étoile", "Les Étoilés", "Les Sahéliens"],
    correct: 1,
    category: "Culture"
  },
  {
    id: 3,
    question: "Puzzle: Dans quelle ville est situé le Stade Olympique de Sousse? Indice: Ville côtière au centre de la Tunisie.",
    options: ["Tunis", "Sfax", "Sousse", "Monastir"],
    correct: 2,
    category: "Puzzle",
    type: "puzzle"
  },
  {
    id: 4,
    question: "Combien de fois l'ESS a-t-elle remporté la Coupe de Tunisie?",
    options: ["8 fois", "9 fois", "10 fois", "11 fois"],
    correct: 2,
    category: "Palmarès"
  },
  {
    id: 5,
    question: "Identification: Quel joueur légendaire, surnommé 'Le Sorcier', a marqué 256 buts pour l'ESS?",
    options: ["Tarak Dhiab", "André Lambert", "Cristo", "Ammar Souayah"],
    correct: 1,
    category: "Identification Joueur",
    type: "identify_player"
  },
  {
    id: 6,
    question: "En quelle année l'ESS a-t-elle été fondée?",
    options: ["1920", "1925", "1957", "1964"],
    correct: 1,
    category: "Histoire"
  },
  {
    id: 7,
    question: "Quelle couleur principale représente l'ESS?",
    options: ["Bleu", "Rouge", "Vert", "Jaune"],
    correct: 1,
    category: "Culture"
  },
  {
    id: 8,
    question: "Identification Match: De quel match légendaire cette photo provient-elle? (Finale CAF Champions League 2007)",
    options: ["ESS vs Al Ahly 2007", "ESS vs CSS 2003", "ESS vs Enyimba 2004", "ESS vs Wydad 2017"],
    correct: 0,
    category: "Identification Match",
    type: "identify_match",
    imageHint: "Match de finale continentale"
  },
  {
    id: 9,
    question: "Puzzle: Quel numéro de maillot portait Tarak Dhiab pendant la plupart de sa carrière à l'ESS? Indice: Un nombre premier entre 1 et 20.",
    options: ["7", "10", "11", "13"],
    correct: 1,
    category: "Puzzle",
    type: "puzzle"
  },
  {
    id: 10,
    question: "Identification: Quel joueur actuel de l'ESS est le meilleur buteur de la saison 2024-2025?",
    options: ["Moussa Senghor", "Fedi Ben Choug", "Salaheddine Ghedamsi", "Nassim Hnid"],
    correct: 0,
    category: "Identification Joueur",
    type: "identify_player"
  },
  {
    id: 11,
    question: "Combien de championnats de Tunisie l'ESS a-t-elle remportés?",
    options: ["8", "10", "11", "12"],
    correct: 2,
    category: "Palmarès"
  },
  {
    id: 12,
    question: "Puzzle: Quel est le surnom du Stade Olympique de Sousse? Indice: Il commence par la même lettre que 'Sousse'.",
    options: ["Le Temple", "Le Sanctuaire", "La Forteresse", "Le Phare"],
    correct: 2,
    category: "Puzzle",
    type: "puzzle"
  },
]

export default function QuizPage() {
  const router = useRouter()
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [isAnswered, setIsAnswered] = useState(false)
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(15)
  const [gameOver, setGameOver] = useState(false)
  const [streak, setStreak] = useState(0)

  const question = quizQuestions[currentQuestion]
  const progress = ((currentQuestion + 1) / quizQuestions.length) * 100

  useEffect(() => {
    if (!isAnswered && !gameOver && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
      return () => clearTimeout(timer)
    } else if (timeLeft === 0 && !isAnswered) {
      handleAnswer(-1) // Time's up
    }
  }, [timeLeft, isAnswered, gameOver])

  const handleAnswer = (index: number) => {
    if (isAnswered) return
    
    setSelectedAnswer(index)
    setIsAnswered(true)
    
    if (index === question.correct) {
      const timeBonus = Math.floor(timeLeft * 10)
      const streakBonus = streak * 50
      setScore(score + 100 + timeBonus + streakBonus)
      setStreak(streak + 1)
    } else {
      setStreak(0)
    }
  }

  const nextQuestion = () => {
    if (currentQuestion + 1 < quizQuestions.length) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer(null)
      setIsAnswered(false)
      setTimeLeft(15)
    } else {
      setGameOver(true)
    }
  }

  const restartQuiz = () => {
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setIsAnswered(false)
    setScore(0)
    setTimeLeft(15)
    setGameOver(false)
    setStreak(0)
  }

  if (gameOver) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-full max-w-sm text-center"
        >
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="w-20 h-20 rounded-full bg-gradient-to-br from-yellow-400 to-amber-500 flex items-center justify-center mx-auto mb-6"
          >
            <Trophy className="h-10 w-10 text-white" />
          </motion.div>
          
          <h1 className="text-2xl font-bold text-foreground mb-2">Quiz Terminé!</h1>
          <p className="text-foreground/60 mb-6">Vous avez terminé le quiz ESS</p>
          
          <div className="premium-card rounded-2xl p-6 mb-6">
            <p className="text-4xl font-bold text-[#C1070A] mb-2">{score}</p>
            <p className="text-sm text-muted-foreground">Points gagnés</p>
            
            <div className="flex items-center justify-center gap-6 mt-4 pt-4 border-t border-border">
              <div className="text-center">
                <p className="text-lg font-bold text-foreground">{quizQuestions.filter((_, i) => i < currentQuestion + 1).length}</p>
                <p className="text-[10px] text-muted-foreground">Questions</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-green-400">{Math.round((score / ((currentQuestion + 1) * 100)) * 100)}%</p>
                <p className="text-[10px] text-muted-foreground">Précision</p>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <Button 
              onClick={restartQuiz}
              className="flex-1 h-12 rounded-xl bg-[#C1070A]"
            >
              Rejouer
            </Button>
            <Button 
              onClick={() => router.push("/game-room")}
              variant="outline"
              className="flex-1 h-12 rounded-xl bg-muted border-border text-foreground"
            >
              Retour
            </Button>
          </div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/90 backdrop-blur-xl border-b border-border p-4">
        <div className="flex items-center justify-between mb-3">
          <button 
            onClick={() => router.push("/game-room")}
            className="flex items-center justify-center w-10 h-10 rounded-xl bg-muted text-foreground"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#C1070A]/20">
              <Star className="h-4 w-4 text-[#C1070A]" />
              <span className="text-sm font-bold text-foreground">{score}</span>
            </div>
            {streak > 1 && (
              <div className="flex items-center gap-1 px-2 py-1.5 rounded-lg bg-orange-500/20">
                <Zap className="h-4 w-4 text-orange-400" />
                <span className="text-xs font-bold text-orange-400">x{streak}</span>
              </div>
            )}
          </div>
        </div>
        
        {/* Progress */}
        <div className="flex items-center gap-3">
          <span className="text-xs text-muted-foreground">{currentQuestion + 1}/{quizQuestions.length}</span>
          <Progress value={progress} className="flex-1 h-2" />
        </div>
      </header>

      <div className="p-4">
        {/* Timer */}
        <div className="flex items-center justify-center mb-6">
          <div className={`flex items-center gap-2 px-4 py-2 rounded-full ${
            timeLeft <= 5 ? "bg-red-500/20 text-red-400" : "bg-muted text-foreground"
          }`}>
            <Clock className={`h-5 w-5 ${timeLeft <= 5 ? "animate-pulse" : ""}`} />
            <span className="text-xl font-bold">{timeLeft}s</span>
          </div>
        </div>

        {/* Category */}
        <div className="flex justify-center mb-4">
          <span className="px-3 py-1 rounded-full bg-[#C1070A]/20 text-[#C1070A] text-xs font-medium">
            {question.category}
          </span>
        </div>

        {/* Question */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <h2 className="text-lg font-bold text-foreground text-center mb-6 leading-relaxed">
              {question.question}
            </h2>

            {/* Options */}
            <div className="space-y-3">
              {question.options.map((option, index) => {
                const isSelected = selectedAnswer === index
                const isCorrect = index === question.correct
                const showResult = isAnswered
                
                let bgColor = "bg-muted border-border"
                if (showResult) {
                  if (isCorrect) bgColor = "bg-green-500/20 border-green-500"
                  else if (isSelected && !isCorrect) bgColor = "bg-red-500/20 border-red-500"
                }
                
                return (
                  <motion.button
                    key={index}
                    whileTap={!isAnswered ? { scale: 0.98 } : {}}
                    onClick={() => handleAnswer(index)}
                    disabled={isAnswered}
                    className={`w-full p-4 rounded-xl border text-left flex items-center justify-between transition-all ${bgColor}`}
                  >
                    <span className="text-sm text-foreground font-medium">{option}</span>
                    {showResult && isCorrect && <Check className="h-5 w-5 text-green-400" />}
                    {showResult && isSelected && !isCorrect && <X className="h-5 w-5 text-red-400" />}
                  </motion.button>
                )
              })}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Next Button */}
        {isAnswered && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6"
          >
            <Button 
              onClick={nextQuestion}
              className="w-full h-14 rounded-xl bg-[#C1070A] text-base font-semibold"
            >
              {currentQuestion + 1 < quizQuestions.length ? (
                <>
                  Question Suivante
                  <ChevronRight className="h-5 w-5 ml-2" />
                </>
              ) : (
                <>
                  Voir les Résultats
                  <Trophy className="h-5 w-5 ml-2" />
                </>
              )}
            </Button>
          </motion.div>
        )}
      </div>
    </div>
  )
}


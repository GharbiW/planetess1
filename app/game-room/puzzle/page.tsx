"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import {
  ArrowLeft,
  RotateCcw,
  Trophy,
  Clock,
  Puzzle,
  Check
} from "lucide-react"
import { Button } from "@/components/ui/button"

const puzzleImages = [
  { id: 1, name: "Stade Olympique", src: "https://i.postimg.cc/VkLw6Jm2/background1.jpg" },
  { id: 2, name: "Victoire CAF", src: "https://i.postimg.cc/W1bV3dTB/background2.jpg" },
  { id: 3, name: "Match Day", src: "https://i.postimg.cc/fRTsLVM4/background3.jpg" },
]

export default function PuzzlePage() {
  const router = useRouter()
  const [currentPuzzle, setCurrentPuzzle] = useState(0)
  const [tiles, setTiles] = useState<number[]>([])
  const [moves, setMoves] = useState(0)
  const [time, setTime] = useState(0)
  const [isComplete, setIsComplete] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)

  const gridSize = 3 // 3x3 puzzle
  const puzzle = puzzleImages[currentPuzzle]

  // Initialize puzzle
  useEffect(() => {
    shuffleTiles()
  }, [currentPuzzle])

  // Timer
  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isPlaying && !isComplete) {
      interval = setInterval(() => setTime(t => t + 1), 1000)
    }
    return () => clearInterval(interval)
  }, [isPlaying, isComplete])

  const shuffleTiles = () => {
    const arr = Array.from({ length: gridSize * gridSize }, (_, i) => i)
    // Shuffle array (Fisher-Yates)
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[arr[i], arr[j]] = [arr[j], arr[i]]
    }
    setTiles(arr)
    setMoves(0)
    setTime(0)
    setIsComplete(false)
    setIsPlaying(true)
  }

  const handleTileClick = (index: number) => {
    if (isComplete) return

    const emptyIndex = tiles.indexOf(0)
    const row = Math.floor(index / gridSize)
    const col = index % gridSize
    const emptyRow = Math.floor(emptyIndex / gridSize)
    const emptyCol = emptyIndex % gridSize

    // Check if adjacent to empty
    const isAdjacent = 
      (Math.abs(row - emptyRow) === 1 && col === emptyCol) ||
      (Math.abs(col - emptyCol) === 1 && row === emptyRow)

    if (isAdjacent) {
      const newTiles = [...tiles]
      ;[newTiles[index], newTiles[emptyIndex]] = [newTiles[emptyIndex], newTiles[index]]
      setTiles(newTiles)
      setMoves(moves + 1)

      // Check if solved
      const isSolved = newTiles.every((tile, i) => tile === i)
      if (isSolved) {
        setIsComplete(true)
        setIsPlaying(false)
      }
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  if (isComplete) {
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
            className="w-20 h-20 rounded-full bg-green-500 flex items-center justify-center mx-auto mb-6"
          >
            <Check className="h-10 w-10 text-white" />
          </motion.div>
          
          <h1 className="text-2xl font-bold text-foreground mb-2">Puzzle Résolu!</h1>
          <p className="text-foreground/60 mb-6">{puzzle.name}</p>
          
          <div className="premium-card rounded-2xl p-6 mb-6">
            <div className="flex items-center justify-center gap-8">
              <div className="text-center">
                <p className="text-2xl font-bold text-white">{moves}</p>
                <p className="text-xs text-muted-foreground">Mouvements</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-[#C1070A]">{formatTime(time)}</p>
                <p className="text-xs text-muted-foreground">Temps</p>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <Button 
              onClick={() => {
                setCurrentPuzzle((currentPuzzle + 1) % puzzleImages.length)
              }}
              className="flex-1 h-12 rounded-xl bg-[#C1070A]"
            >
              Puzzle Suivant
            </Button>
            <Button 
              onClick={() => router.push("/game-room")}
              variant="outline"
              className="flex-1 h-12 rounded-xl bg-muted border-border text-white"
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
        <div className="flex items-center justify-between">
          <button 
            onClick={() => router.push("/game-room")}
            className="flex items-center justify-center w-10 h-10 rounded-xl bg-muted text-white"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          
          <div className="text-center">
            <h1 className="text-base font-bold text-white">Puzzle ESS</h1>
            <p className="text-[10px] text-muted-foreground">{puzzle.name}</p>
          </div>
          
          <button 
            onClick={shuffleTiles}
            className="flex items-center justify-center w-10 h-10 rounded-xl bg-muted text-white"
          >
            <RotateCcw className="h-5 w-5" />
          </button>
        </div>
      </header>

      <div className="p-4">
        {/* Stats */}
        <div className="flex items-center justify-center gap-6 mb-6">
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-muted">
            <Puzzle className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-bold text-white">{moves}</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-muted">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-bold text-white">{formatTime(time)}</span>
          </div>
        </div>

        {/* Reference Image */}
        <div className="mb-4">
          <p className="text-xs text-muted-foreground text-center mb-2">Image à reconstituer:</p>
          <div className="w-24 h-16 mx-auto rounded-lg overflow-hidden">
            <img src={puzzle.src} alt={puzzle.name} className="w-full h-full object-cover" />
          </div>
        </div>

        {/* Puzzle Grid */}
        <div 
          className="aspect-square max-w-[320px] mx-auto rounded-2xl overflow-hidden bg-card p-1"
          style={{ 
            display: 'grid',
            gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
            gap: '4px'
          }}
        >
          {tiles.map((tile, index) => (
            <motion.button
              key={index}
              onClick={() => handleTileClick(index)}
              whileTap={{ scale: 0.95 }}
              className={`aspect-square rounded-lg overflow-hidden ${
                tile === 0 ? 'bg-transparent' : 'bg-muted'
              }`}
              style={{
                backgroundImage: tile !== 0 ? `url(${puzzle.src})` : 'none',
                backgroundSize: `${gridSize * 100}%`,
                backgroundPosition: `${(tile % gridSize) * (100 / (gridSize - 1))}% ${Math.floor(tile / gridSize) * (100 / (gridSize - 1))}%`,
              }}
            />
          ))}
        </div>

        {/* Instructions */}
        <p className="text-center text-xs text-muted-foreground/70 mt-6">
          Cliquez sur une pièce adjacente à l'espace vide pour la déplacer
        </p>
      </div>
    </div>
  )
}


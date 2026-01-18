"use client"

import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import {
  Gamepad2,
  Brain,
  Trophy,
  Play,
  ChevronRight,
  Crown,
  Medal,
  X,
  Waves,
  ArrowLeft,
  CircleDot,
  Dribbble,
  Target,
  Volleyball
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { PageHeader } from "@/components/page-header"
import { BottomNav } from "@/components/bottom-nav"
import { staggerContainer, staggerItem } from "@/lib/animations"

// Component for script-based games
function MayaGolfGame({ scriptUrl }: { scriptUrl: string }) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    // Clear container
    containerRef.current.innerHTML = ''
    
    // Create wrapper div (htmlgames expects this structure)
    const wrapper = document.createElement('div')
    
    // Create script element with the URL
    const script = document.createElement('script')
    script.src = scriptUrl
    script.async = true
    script.type = 'text/javascript'
    
    // Append script to wrapper
    wrapper.appendChild(script)
    
    // Append wrapper to container
    containerRef.current.appendChild(wrapper)
    
    // Force script execution by cloning and re-inserting
    // This ensures the script runs even when dynamically inserted
    const newScript = script.cloneNode(true) as HTMLScriptElement
    script.remove()
    wrapper.appendChild(newScript)

    // Cleanup
    return () => {
      if (containerRef.current) {
        containerRef.current.innerHTML = ''
      }
    }
  }, [scriptUrl])

  return <div ref={containerRef} className="w-full h-full" />
}

// Games list with embeds
const games = [
  { 
    id: "quiz", 
    title: "Quiz ESS", 
    description: "Questions hybrides: puzzles, identification de joueurs et matchs", 
    icon: Brain, 
    plays: "15K",
    color: "from-[#C1070A] to-[#951013]",
    type: "internal",
    href: "/game-room/quiz"
  },
  { 
    id: "bohasurf", 
    title: "BohaSurf", 
    description: "Jeu de surf dans le stade", 
    icon: Waves, 
    plays: "8K",
    color: "from-[#C1070A] to-[#951013]",
    type: "video",
    embedUrl: "https://streamable.com/e/up4won"
  },
  { 
    id: "mayagolf", 
    title: "Maya Golf 2", 
    description: "Jeu de golf amusant", 
    icon: Gamepad2, 
    plays: "12K",
    color: "from-[#C1070A] to-[#951013]",
    type: "script",
    scriptUrl: "https://cdn.htmlgames.com/embed.js?game=MayaGolf2&bgcolor=white"
  },
  { 
    id: "volleyball", 
    title: "Volleyball", 
    description: "Jeu de volleyball passionnant", 
    icon: Volleyball, 
    plays: "9K",
    color: "from-[#C1070A] to-[#951013]",
    type: "youtube",
    youtubeId: "QXY6etFABsY"
  },
  { 
    id: "tennis", 
    title: "Tennis", 
    description: "Match de tennis rapide", 
    icon: CircleDot, 
    plays: "7K",
    color: "from-[#C1070A] to-[#951013]",
    type: "youtube",
    youtubeId: "MAISh7ZXwHE"
  },
  { 
    id: "penalty", 
    title: "Penalty Shooter", 
    description: "Tirez des penalties comme un pro", 
    icon: Target, 
    plays: "18K",
    color: "from-[#C1070A] to-[#951013]",
    type: "youtube",
    youtubeId: "iDkJJ4n7dWQ"
  },
  { 
    id: "basketball", 
    title: "Basketball", 
    description: "Marquez des paniers", 
    icon: Dribbble, 
    plays: "11K",
    color: "from-[#C1070A] to-[#951013]",
    type: "youtube",
    youtubeId: "D0IojBUPO5w"
  },
]

const leaderboard = [
  { rank: 1, name: "Lotfi B.", points: 12450 },
  { rank: 2, name: "Sami T.", points: 11230 },
  { rank: 3, name: "Karim B.", points: 10890 },
]

export default function GameRoomPage() {
  const router = useRouter()
  const [activeGame, setActiveGame] = useState<typeof games[0] | null>(null)

  const handlePlayGame = (game: typeof games[0]) => {
    if (game.type === "internal" && game.href) {
      router.push(game.href)
    } else {
      setActiveGame(game)
    }
  }

  const closeGame = () => {
    setActiveGame(null)
  }

  // Full screen game player
  if (activeGame) {
    return (
      <div className="fixed inset-0 bg-background flex flex-col z-50">
        {/* Game Header */}
        <header className="flex-shrink-0 bg-background/90 backdrop-blur-xl border-b border-border">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
              <button 
                onClick={closeGame}
                className="flex items-center justify-center w-10 h-10 rounded-xl bg-muted text-foreground"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <div>
                <h1 className="text-base font-bold text-foreground">{activeGame.title}</h1>
                <p className="text-[10px] text-muted-foreground">{activeGame.description}</p>
              </div>
            </div>
            <button 
              onClick={closeGame}
              className="p-2 rounded-xl bg-muted text-foreground/60"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </header>

        {/* Game Container - Phone screen size */}
        <div className="flex-1 w-full max-w-[430px] mx-auto relative overflow-hidden bg-black flex items-center justify-center">
          {activeGame.type === "script" && activeGame.scriptUrl ? (
            <div className="w-full h-full bg-white">
              <MayaGolfGame scriptUrl={activeGame.scriptUrl} />
            </div>
          ) : activeGame.type === "youtube" && activeGame.youtubeId ? (
            <div className="youtube-container">
              <iframe
                allowFullScreen
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                frameBorder="0"
                className="youtube-iframe"
                src={`https://www.youtube-nocookie.com/embed/${activeGame.youtubeId}?autoplay=1&mute=0&modestbranding=1&rel=0&showinfo=0&iv_load_policy=3&fs=0&controls=1&disablekb=1&playsinline=1&loop=1&playlist=${activeGame.youtubeId}&cc_load_policy=0&origin=${typeof window !== 'undefined' ? window.location.origin : ''}`}
                loading="eager"
              />
            </div>
          ) : activeGame.embedUrl ? (
            <iframe
              seamless="seamless"
              allowtransparency="true"
              allowFullScreen
              frameBorder="0"
              className="absolute inset-0 w-full h-full border-0"
              src={activeGame.embedUrl}
              loading="eager"
            />
          ) : null}
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      <PageHeader title="Game Room" showBack />

      <motion.div 
        className="p-4 space-y-6"
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
        {/* Hero */}
        <motion.div variants={staggerItem}>
          <div className="premium-card rounded-2xl p-5 text-center bg-gradient-to-br from-[#C1070A]/20 to-transparent border border-[#C1070A]/20">
            <div className="flex h-14 w-14 mx-auto items-center justify-center rounded-2xl bg-[#C1070A] mb-3 game-icon-container">
              <Gamepad2 className="h-7 w-7" />
            </div>
            <h2 className="text-lg font-bold text-foreground mb-1">Game Room</h2>
            <p className="text-xs text-muted-foreground">
              Jouez et gagnez des points!
            </p>
          </div>
        </motion.div>

        {/* Games Grid */}
        <motion.div variants={staggerItem}>
          <h2 className="text-base font-bold text-foreground mb-3">Jeux Disponibles</h2>
          <div className="grid grid-cols-2 gap-3">
            {games.map((game) => {
              const Icon = game.icon
              return (
                <motion.button
                  key={game.id}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handlePlayGame(game)}
                  className="premium-card rounded-2xl p-4 text-left relative overflow-hidden"
                >
                  {/* Gradient Background */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-[#C1070A] opacity-10 blur-2xl" />
                  
                  <div className="relative">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#C1070A] mb-3 game-icon-container">
                      <Icon className="h-6 w-6" />
                    </div>
                    <p className="text-sm font-semibold text-foreground">{game.title}</p>
                    <p className="text-[10px] text-muted-foreground mt-1 line-clamp-1">{game.description}</p>
                    
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-1 text-[10px] text-muted-foreground/70">
                        <Play className="h-3 w-3" />
                        <span>{game.plays}</span>
                      </div>
                      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#C1070A] game-icon-container">
                        <Play className="h-3.5 w-3.5 fill-current" />
                      </div>
                    </div>
                  </div>
                </motion.button>
              )
            })}
          </div>
        </motion.div>

        {/* Leaderboard */}
        <motion.div variants={staggerItem}>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-bold text-foreground">Classement</h2>
            <button className="flex items-center gap-1 text-xs text-muted-foreground">
              <span>Voir tout</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
          <div className="space-y-2">
            {leaderboard.map((player) => (
              <div
                key={player.rank}
                className={`premium-card rounded-xl p-3 flex items-center gap-3 ${
                  player.rank === 1 ? "ring-1 ring-[#C1070A]/30" : ""
                }`}
              >
                <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                  player.rank === 1 ? "bg-[#C1070A]" :
                  player.rank === 2 ? "bg-[#951013]" :
                  "bg-[#C1070A]/60"
                }`}>
                  {player.rank === 1 ? <Crown className="h-4 w-4 text-white" /> :
                   <Medal className="h-4 w-4 text-white" />}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-foreground">{player.name}</p>
                </div>
                <p className="text-sm font-bold text-[#C1070A]">{player.points.toLocaleString()}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>

      <BottomNav />
    </div>
  )
}

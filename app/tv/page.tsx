"use client"

import { useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Eye,
  MessageCircle,
  Clock,
  Calendar,
  Trophy,
  Star,
  ChevronRight,
  ChevronLeft,
  ExternalLink
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { BottomNav } from "@/components/bottom-nav"
import { PageHeader } from "@/components/page-header"
import { useLanguage } from "@/lib/language-context"
import { staggerContainer, staggerItem, cardPress } from "@/lib/animations"

// Helper to get YouTube thumbnail
const getYouTubeThumbnail = (videoId: string) => `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`

// Live match data
const liveMatch = {
  homeTeam: "ESS",
  awayTeam: "CSS",
  homeScore: 3,
  awayScore: 1,
  minute: "78'",
  competition: "Ligue 1 Professionnelle",
  venue: "Stade Olympique de Sousse",
  viewers: 15432,
  videoId: "7yR77po7i48", // Current live stream
}

// Highlights videos
const highlights = [
  { id: "7yR77po7i48", title: "ESS vs CSS - Match Highlights", duration: "10:45", views: "125K" },
  { id: "PEOKm0LoVWs", title: "Best Goals Compilation 2025", duration: "8:20", views: "89K" },
  { id: "EpbEhNlSZNE", title: "Top 10 Saves of the Season", duration: "12:30", views: "67K" },
  { id: "2VUugiXG-Jo", title: "Derby Victory Highlights", duration: "15:00", views: "234K" },
  { id: "Mt6WSopEY0w", title: "Season Best Moments", duration: "18:45", views: "156K" },
  { id: "sFcQnxjAHww", title: "Champions League Memories", duration: "22:10", views: "312K" },
]

// Match replays by season
const matchesBySeason: Record<string, Array<{ id: string; title: string; opponent: string; score: string; date: string; competition: string }>> = {
  "2025-2026": [
    { id: "vsbB4qQybiE", title: "ESS vs CSS", opponent: "CS Sfaxien", score: "3-1", date: "Jan 2026", competition: "Ligue 1" },
    { id: "NvOWxCBtbAU", title: "ESS vs EST", opponent: "Espérance ST", score: "2-2", date: "Dec 2025", competition: "Ligue 1" },
    { id: "f9UfEhLFCgM", title: "ESS vs CA", opponent: "Club Africain", score: "2-0", date: "Nov 2025", competition: "Ligue 1" },
    { id: "TQrnoopAK7I", title: "ESS vs USM", opponent: "US Monastir", score: "3-0", date: "Oct 2025", competition: "Ligue 1" },
    { id: "AzXQRaxh6-Y", title: "ESS vs ST", opponent: "Stade Tunisien", score: "4-1", date: "Sep 2025", competition: "Ligue 1" },
    { id: "-XizSgJY9u8", title: "ESS vs ASS", opponent: "AS Soliman", score: "2-1", date: "Aug 2025", competition: "Coupe de Tunisie" },
  ],
  "2017": [
    { id: "ILbZNqwEg6s", title: "ESS vs Al Ahly - CAF Final", opponent: "Al Ahly", score: "1-0", date: "Nov 2017", competition: "CAF Champions League" },
  ],
  "2007": [
    { id: "7WAOvg4WAh0", title: "ESS CAF Victory 2007", opponent: "Al Ahly", score: "3-1", date: "Nov 2007", competition: "CAF Champions League" },
  ],
  "2004": [
    { id: "5iKGsWVhfLk", title: "ESS vs Enyimba", opponent: "Enyimba", score: "2-0", date: "Dec 2004", competition: "CAF Champions League" },
  ],
}

// Shows
const shows = [
  { id: "dcSEcAkidlM", title: "L'Étoile Magazine - Episode 45", duration: "45:00", date: "Today", type: "show" },
  { id: "1wuUczV6WVo", title: "Match Analysis Show", duration: "35:00", date: "Yesterday", type: "show" },
]

// Interviews
const interviews = [
  { id: "_Hy8a5WKiZI", title: "Interview with Coach", duration: "15:30", date: "2 days ago", guest: "Head Coach" },
  { id: "fSuDN6WV6xE", title: "Player Interview - Khenissi", duration: "12:00", date: "3 days ago", guest: "Y. Khenissi" },
]

const seasons = ["2025-2026", "2017", "2007", "2004"]

export default function TVPage() {
  const { t, direction } = useLanguage()
  const ChevronIcon = direction === "rtl" ? ChevronLeft : ChevronRight
  
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(true)
  const [selectedSeason, setSelectedSeason] = useState("2025-2026")
  const [showsSubTab, setShowsSubTab] = useState<"shows" | "interviews">("shows")
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null)

  const filteredMatches = matchesBySeason[selectedSeason] || []

  const openVideo = (videoId: string) => {
    setSelectedVideo(videoId)
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      <PageHeader title="L'ÉTOILE TV" showBack />

      {/* Video Player Modal */}
      {selectedVideo && (
        <div className="fixed inset-0 z-50 bg-background/95 flex items-center justify-center p-4">
          <div className="w-full max-w-[430px]">
            <div className="relative aspect-video rounded-xl overflow-hidden bg-background">
              <iframe
                src={`https://www.youtube.com/embed/${selectedVideo}?autoplay=1&rel=0`}
                title="Video Player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
            <Button 
              onClick={() => setSelectedVideo(null)}
              className="w-full mt-4 rounded-xl bg-muted hover:bg-muted/80 text-foreground"
            >
              Close
            </Button>
          </div>
        </div>
      )}

      <Tabs defaultValue="live" className="w-full">
        <div className="px-4 pb-4">
          <TabsList className="grid w-full grid-cols-4 rounded-xl bg-muted p-1 h-11">
            <TabsTrigger 
              value="live" 
              className="rounded-lg text-xs data-[state=active]:bg-[#C1070A] data-[state=active]:text-white"
            >
              Live
            </TabsTrigger>
            <TabsTrigger 
              value="matchs" 
              className="rounded-lg text-xs data-[state=active]:bg-[#C1070A] data-[state=active]:text-white"
            >
              {t("matches")}
            </TabsTrigger>
            <TabsTrigger 
              value="emissions" 
              className="rounded-lg text-xs data-[state=active]:bg-[#C1070A] data-[state=active]:text-white"
            >
              Shows
            </TabsTrigger>
            <TabsTrigger 
              value="highlights" 
              className="rounded-lg text-xs data-[state=active]:bg-[#C1070A] data-[state=active]:text-white"
            >
              Highlights
            </TabsTrigger>
          </TabsList>
        </div>

        {/* LIVE TAB */}
        <TabsContent value="live" className="mt-0 space-y-4">
          {/* Video Player */}
          <div 
            className="relative aspect-video bg-background cursor-pointer"
            onClick={() => openVideo(liveMatch.videoId)}
          >
            <img
              src={getYouTubeThumbnail(liveMatch.videoId)}
              alt="Live"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-background/30" />
            
            {/* Live Badge */}
            <div className="absolute top-4 left-4 flex items-center gap-2">
              <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-[#C1070A]">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                <span className="text-[10px] font-bold text-white uppercase">Live</span>
              </div>
              <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-background/50">
                <Eye className="h-3 w-3 text-foreground" />
                <span className="text-[10px] text-foreground">{liveMatch.viewers.toLocaleString()}</span>
              </div>
            </div>

            {/* Play Button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#C1070A] shadow-lg shadow-[#C1070A]/30">
                <Play className="h-8 w-8 text-white fill-white ml-1" />
              </div>
            </div>

            {/* YouTube Badge */}
            <div className="absolute bottom-4 right-4 flex items-center gap-1.5 px-2 py-1 rounded-md bg-red-600">
              <span className="text-[10px] font-bold text-white">YouTube</span>
            </div>
          </div>

          {/* Match Context Card */}
          <div className="px-4">
            <div className="premium-card rounded-xl p-4">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] text-muted-foreground uppercase">{liveMatch.competition}</span>
                <span className="text-[10px] text-[#C1070A] font-bold">{liveMatch.minute}</span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex flex-col items-center gap-2 flex-1">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#C1070A]">
                    <Star className="h-7 w-7 text-white fill-white" />
                  </div>
                  <span className="text-xs font-semibold text-foreground">{liveMatch.homeTeam}</span>
                </div>

                <div className="flex flex-col items-center gap-1 px-6">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl font-bold text-foreground">{liveMatch.homeScore}</span>
                    <span className="text-xl text-muted-foreground">-</span>
                    <span className="text-3xl font-bold text-foreground">{liveMatch.awayScore}</span>
                  </div>
                </div>

                <div className="flex flex-col items-center gap-2 flex-1">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-muted">
                    <span className="text-lg font-bold text-foreground">{liveMatch.awayTeam}</span>
                  </div>
                  <span className="text-xs font-semibold text-foreground">{liveMatch.awayTeam}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Live Chat */}
          <div className="px-4">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="w-full rounded-xl bg-muted border-border text-foreground h-12">
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Open Live Chat
                </Button>
              </SheetTrigger>
              <SheetContent side="bottom" className="h-[70vh] bg-card border-t border-border rounded-t-3xl">
                <SheetHeader>
                  <SheetTitle className="text-foreground flex items-center gap-2">
                    <MessageCircle className="h-5 w-5" />
                    Live Chat
                    <span className="ml-auto text-xs text-muted-foreground">1,234 online</span>
                  </SheetTitle>
                </SheetHeader>
                <div className="flex-1 overflow-y-auto py-4 space-y-4">
                  <div className="flex items-start gap-2">
                    <Avatar className="h-6 w-6">
                      <AvatarFallback>M</AvatarFallback>
                    </Avatar>
                    <div>
                      <span className="text-xs font-medium text-foreground">Mohamed</span>
                      <p className="text-xs text-foreground/70">What a goal! 🔥</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Avatar className="h-6 w-6">
                      <AvatarFallback>A</AvatarFallback>
                    </Avatar>
                    <div>
                      <span className="text-xs font-medium text-foreground">Ahmed</span>
                      <p className="text-xs text-foreground/70">We're looking great today!</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 pt-4 border-t border-border">
                  <Input 
                    placeholder="Type a message..." 
                    className="flex-1 bg-muted border-0 text-foreground" 
                  />
                  <Button className="bg-[#C1070A] hover:bg-[#951013]">Send</Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </TabsContent>

        {/* MATCHES TAB */}
        <TabsContent value="matchs" className="px-4 space-y-4">
          {/* Season Selector */}
          <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-2">
            {seasons.map((season) => (
              <button
                key={season}
                onClick={() => setSelectedSeason(season)}
                className={`px-4 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
                  selectedSeason === season
                    ? "bg-[#C1070A] text-white"
                    : "bg-muted text-foreground/60 hover:bg-muted"
                }`}
              >
                {season}
              </button>
            ))}
          </div>

          {/* Season Badge */}
          {selectedSeason !== "2025-2026" && (
            <div className="premium-card rounded-xl p-3 flex items-center gap-3">
              <Trophy className="h-5 w-5 text-yellow-500" />
              <div>
                <p className="text-xs font-semibold text-foreground">Historic Matches</p>
                <p className="text-[10px] text-muted-foreground">Relive our legendary moments</p>
              </div>
            </div>
          )}

          {/* Match Cards */}
          <motion.div 
            className="space-y-3"
            variants={staggerContainer}
            initial="initial"
            animate="animate"
          >
            {filteredMatches.map((match) => (
              <motion.div key={match.id} variants={staggerItem}>
                <motion.div
                  variants={cardPress}
                  whileTap="tap"
                  onClick={() => openVideo(match.id)}
                  className="premium-card rounded-xl overflow-hidden cursor-pointer"
                >
                  <div className="flex">
                    <div className="relative w-36 aspect-video">
                      <img
                        src={getYouTubeThumbnail(match.id)}
                        alt={match.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-background/40 flex items-center justify-center">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#C1070A]/80">
                          <Play className="h-5 w-5 text-white fill-white ml-0.5" />
                        </div>
                      </div>
                    </div>
                    <div className="flex-1 p-3">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] text-muted-foreground uppercase">{match.competition}</span>
                      </div>
                      <p className="text-sm font-semibold text-foreground mb-1">ESS vs {match.opponent}</p>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-[#C1070A]">{match.score}</span>
                        <span className="text-[10px] text-muted-foreground/70">{match.date}</span>
                      </div>
                    </div>
                    <div className="p-3 flex items-center">
                      <ExternalLink className="h-4 w-4 text-muted-foreground" />
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </TabsContent>

        {/* SHOWS TAB */}
        <TabsContent value="emissions" className="px-4 space-y-4">
          {/* Sub-tabs for Shows/Interviews */}
          <div className="flex gap-1 rounded-xl bg-muted p-1">
            <button
              onClick={() => setShowsSubTab("shows")}
              className={`flex-1 rounded-lg py-2 text-xs font-medium transition-all ${
                showsSubTab === "shows" 
                  ? "bg-[#C1070A] text-white" 
                  : "text-muted-foreground hover:text-foreground/70"
              }`}
            >
              Shows
            </button>
            <button
              onClick={() => setShowsSubTab("interviews")}
              className={`flex-1 rounded-lg py-2 text-xs font-medium transition-all ${
                showsSubTab === "interviews" 
                  ? "bg-[#C1070A] text-white" 
                  : "text-muted-foreground hover:text-foreground/70"
              }`}
            >
              Interviews
            </button>
          </div>

          {showsSubTab === "shows" ? (
            <motion.div 
              className="space-y-3"
              variants={staggerContainer}
              initial="initial"
              animate="animate"
            >
              {shows.map((show) => (
                <motion.div key={show.id} variants={staggerItem}>
                  <motion.div
                    variants={cardPress}
                    whileTap="tap"
                    onClick={() => openVideo(show.id)}
                    className="premium-card rounded-xl overflow-hidden cursor-pointer"
                  >
                    <div className="flex">
                      <div className="relative w-36 aspect-video">
                        <img
                          src={getYouTubeThumbnail(show.id)}
                          alt={show.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-background/40 flex items-center justify-center">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#C1070A]/80">
                            <Play className="h-5 w-5 text-white fill-white ml-0.5" />
                          </div>
                        </div>
                        <div className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-background/70 text-[9px] text-white">
                          {show.duration}
                        </div>
                      </div>
                      <div className="flex-1 p-3">
                        <p className="text-sm font-semibold text-foreground mb-1 line-clamp-2">{show.title}</p>
                        <div className="flex items-center gap-2 text-[10px] text-muted-foreground/70">
                          <Clock className="h-3 w-3" />
                          <span>{show.date}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div 
              className="space-y-3"
              variants={staggerContainer}
              initial="initial"
              animate="animate"
            >
              {interviews.map((interview) => (
                <motion.div key={interview.id} variants={staggerItem}>
                  <motion.div
                    variants={cardPress}
                    whileTap="tap"
                    onClick={() => openVideo(interview.id)}
                    className="premium-card rounded-xl overflow-hidden cursor-pointer"
                  >
                    <div className="flex">
                      <div className="relative w-36 aspect-video">
                        <img
                          src={getYouTubeThumbnail(interview.id)}
                          alt={interview.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-background/40 flex items-center justify-center">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#C1070A]/80">
                            <Play className="h-5 w-5 text-white fill-white ml-0.5" />
                          </div>
                        </div>
                        <div className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-background/70 text-[9px] text-white">
                          {interview.duration}
                        </div>
                      </div>
                      <div className="flex-1 p-3">
                        <p className="text-sm font-semibold text-foreground mb-1 line-clamp-2">{interview.title}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 text-[10px] text-muted-foreground/70">
                            <Clock className="h-3 w-3" />
                            <span>{interview.date}</span>
                          </div>
                          <span className="text-[10px] text-[#C1070A] font-medium">{interview.guest}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </TabsContent>

        {/* HIGHLIGHTS TAB */}
        <TabsContent value="highlights" className="px-4 space-y-4">
          <motion.div 
            className="grid grid-cols-2 gap-3"
            variants={staggerContainer}
            initial="initial"
            animate="animate"
          >
            {highlights.map((video) => (
              <motion.div key={video.id} variants={staggerItem}>
                <motion.div
                  variants={cardPress}
                  whileTap="tap"
                  onClick={() => openVideo(video.id)}
                  className="premium-card rounded-xl overflow-hidden cursor-pointer"
                >
                  <div className="relative aspect-video">
                    <img
                      src={getYouTubeThumbnail(video.id)}
                      alt={video.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-background/40 flex items-center justify-center">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#C1070A]/80">
                        <Play className="h-6 w-6 text-foreground fill-white ml-0.5" />
                      </div>
                    </div>
                    <div className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-background/70 text-[9px] text-white">
                      {video.duration}
                    </div>
                  </div>
                  <div className="p-3">
                    <p className="text-xs font-semibold text-foreground mb-1 line-clamp-2">{video.title}</p>
                    <div className="flex items-center gap-1 text-[10px] text-muted-foreground/70">
                      <Eye className="h-3 w-3" />
                      <span>{video.views} views</span>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </TabsContent>
      </Tabs>

      <BottomNav />
    </div>
  )
}

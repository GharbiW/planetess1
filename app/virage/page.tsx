"use client"

import { useState, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Music2,
  Play,
  Pause,
  Heart,
  Share2,
  ChevronRight,
  ChevronLeft,
  Users,
  Flame,
  Volume2,
  Clock,
  Star,
  Mic2
} from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { BottomNav } from "@/components/bottom-nav"
import { useLanguage } from "@/lib/language-context"

// Supporter Groups
const supporterGroups = [
  {
    id: "brigade-rouge",
    name: "Brigade Rouge",
    shortName: "BR.01",
    founded: "2001",
    members: "5000+",
    style: "Barra Brava",
    description: "Le groupe le plus ancien et emblématique du virage",
    color: "#C1070A",
  },
  {
    id: "fanatics",
    name: "Fanatics",
    shortName: "F.03",
    founded: "2003",
    members: "3000+",
    style: "Ultras",
    description: "L'énergie pure du virage sud",
    color: "#C1070A",
  },
  {
    id: "saheliano",
    name: "Saheliano",
    shortName: "S.07",
    founded: "2007",
    members: "2500+",
    style: "Ultras",
    description: "La nouvelle génération du supportérisme",
    color: "#C1070A",
  },
]

// Songs/Chants data
const chants = {
  "brigade-rouge": [
    { id: "1", title: "Étoile Mon Amour", duration: "3:24", plays: "45K", featured: true },
    { id: "2", title: "Sousse Capitale", duration: "2:58", plays: "38K", featured: false },
    { id: "3", title: "Rouge Sang", duration: "4:12", plays: "32K", featured: false },
    { id: "4", title: "Allez L'Étoile", duration: "2:45", plays: "28K", featured: false },
    { id: "5", title: "Jusqu'à La Mort", duration: "3:33", plays: "25K", featured: false },
  ],
  "fanatics": [
    { id: "1", title: "Fanatics Anthem", duration: "3:45", plays: "35K", featured: true },
    { id: "2", title: "Virage Sud", duration: "2:30", plays: "29K", featured: false },
    { id: "3", title: "Notre Fierté", duration: "3:15", plays: "24K", featured: false },
    { id: "4", title: "Ensemble", duration: "2:55", plays: "21K", featured: false },
  ],
  "saheliano": [
    { id: "1", title: "Saheliano 07", duration: "3:10", plays: "28K", featured: true },
    { id: "2", title: "Generation ESS", duration: "3:40", plays: "22K", featured: false },
    { id: "3", title: "Sempre Fideli", duration: "2:48", plays: "19K", featured: false },
    { id: "4", title: "L'Amour Rouge", duration: "3:22", plays: "17K", featured: false },
  ],
}

export default function ViragePage() {
  const { direction } = useLanguage()
  const ChevronIcon = direction === "rtl" ? ChevronLeft : ChevronRight
  
  const [selectedGroup, setSelectedGroup] = useState<string | null>(null)
  const [playingTrack, setPlayingTrack] = useState<string | null>(null)
  const [likedTracks, setLikedTracks] = useState<Set<string>>(new Set())

  const togglePlay = (trackId: string) => {
    if (playingTrack === trackId) {
      setPlayingTrack(null)
    } else {
      setPlayingTrack(trackId)
    }
  }

  const toggleLike = (trackId: string) => {
    setLikedTracks(prev => {
      const newSet = new Set(prev)
      if (newSet.has(trackId)) {
        newSet.delete(trackId)
      } else {
        newSet.add(trackId)
      }
      return newSet
    })
  }

  const currentGroupChants = selectedGroup ? chants[selectedGroup as keyof typeof chants] : []
  const currentGroup = supporterGroups.find(g => g.id === selectedGroup)

  return (
    <div className="min-h-screen bg-background pb-24">
      <PageHeader title="Virage" showBack />

      <div className="p-4 space-y-6">
        
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-2xl virage-hero p-6"
        >
          <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
            <Music2 className="w-full h-full" />
          </div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#C1070A] virage-icon">
                <Mic2 className="h-7 w-7" />
              </div>
              <div>
                <h1 className="text-2xl font-black virage-hero-title">VIRAGE</h1>
                <p className="text-sm virage-hero-subtitle">Chants & Ultras ESS</p>
              </div>
            </div>
            
            <p className="text-sm virage-hero-text mb-4">
              Découvrez les chants légendaires des groupes de supporters de l'Étoile du Sahel
            </p>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 virage-stat-icon" />
                <span className="text-sm virage-stat-text">10,000+ Ultras</span>
              </div>
              <div className="flex items-center gap-2">
                <Music2 className="h-4 w-4 virage-stat-icon" />
                <span className="text-sm virage-stat-text">50+ Chants</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Groups Selection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h2 className="text-lg font-bold virage-section-title mb-4">Groupes Ultras</h2>
          
          <div className="space-y-3">
            {supporterGroups.map((group, idx) => (
              <motion.button
                key={group.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + idx * 0.05 }}
                onClick={() => setSelectedGroup(selectedGroup === group.id ? null : group.id)}
                className={`w-full p-4 rounded-2xl text-left transition-all virage-group-card ${
                  selectedGroup === group.id ? "virage-group-active" : ""
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    {/* Group Badge */}
                    <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${
                      selectedGroup === group.id ? "bg-white/20" : "bg-[#C1070A]"
                    } virage-group-badge`}>
                      <span className="text-xs font-black text-center leading-tight">
                        {group.shortName.split(".")[0]}<br/>
                        <span className="text-[10px] opacity-80">{group.shortName.split(".")[1]}</span>
                      </span>
                    </div>
                    
                    <div>
                      <h3 className={`text-base font-bold ${
                        selectedGroup === group.id ? "text-white" : "virage-card-title"
                      }`}>
                        {group.name}
                      </h3>
                      <div className="flex items-center gap-3 mt-1">
                        <span className={`text-xs ${
                          selectedGroup === group.id ? "text-white/70" : "virage-card-subtitle"
                        }`}>
                          Depuis {group.founded}
                        </span>
                        <span className={`text-xs ${
                          selectedGroup === group.id ? "text-white/70" : "virage-card-subtitle"
                        }`}>
                          •
                        </span>
                        <span className={`text-xs ${
                          selectedGroup === group.id ? "text-white/70" : "virage-card-subtitle"
                        }`}>
                          {group.members} membres
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <motion.div
                    animate={{ rotate: selectedGroup === group.id ? 90 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronIcon className={`h-5 w-5 ${
                      selectedGroup === group.id ? "text-white" : "virage-card-subtitle"
                    }`} />
                  </motion.div>
                </div>

                {/* Group Tag */}
                <div className="mt-3 flex items-center gap-2">
                  <span className={`px-2 py-1 rounded-md text-[10px] font-semibold ${
                    selectedGroup === group.id 
                      ? "bg-white/20 text-white" 
                      : "bg-[#C1070A]/10 text-[#C1070A]"
                  }`}>
                    {group.style}
                  </span>
                  <span className={`text-xs ${
                    selectedGroup === group.id ? "text-white/60" : "virage-card-subtitle"
                  }`}>
                    {group.description}
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Chants List */}
        <AnimatePresence mode="wait">
          {selectedGroup && currentGroup && (
            <motion.div
              key={selectedGroup}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold virage-section-title">
                  Chants {currentGroup.name}
                </h2>
                <span className="text-xs virage-card-subtitle">
                  {currentGroupChants.length} chants
                </span>
              </div>

              <div className="space-y-2">
                {currentGroupChants.map((chant, idx) => (
                  <motion.div
                    key={chant.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="virage-track-card rounded-xl p-4"
                  >
                    <div className="flex items-center gap-4">
                      {/* Play Button */}
                      <button
                        onClick={() => togglePlay(`${selectedGroup}-${chant.id}`)}
                        className={`flex h-12 w-12 items-center justify-center rounded-xl transition-all ${
                          playingTrack === `${selectedGroup}-${chant.id}`
                            ? "bg-[#C1070A] virage-icon"
                            : "virage-play-btn"
                        }`}
                      >
                        {playingTrack === `${selectedGroup}-${chant.id}` ? (
                          <Pause className="h-5 w-5" />
                        ) : (
                          <Play className="h-5 w-5 ml-0.5" />
                        )}
                      </button>

                      {/* Track Info */}
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-semibold virage-card-title">{chant.title}</h4>
                          {chant.featured && (
                            <Star className="h-3.5 w-3.5 text-yellow-500 fill-yellow-500" />
                          )}
                        </div>
                        <div className="flex items-center gap-3 mt-1">
                          <span className="flex items-center gap-1 text-xs virage-card-subtitle">
                            <Clock className="h-3 w-3" />
                            {chant.duration}
                          </span>
                          <span className="flex items-center gap-1 text-xs virage-card-subtitle">
                            <Volume2 className="h-3 w-3" />
                            {chant.plays}
                          </span>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => toggleLike(`${selectedGroup}-${chant.id}`)}
                          className={`p-2 rounded-lg transition-all ${
                            likedTracks.has(`${selectedGroup}-${chant.id}`)
                              ? "text-[#C1070A]"
                              : "virage-action-btn"
                          }`}
                        >
                          <Heart className={`h-5 w-5 ${
                            likedTracks.has(`${selectedGroup}-${chant.id}`) ? "fill-current" : ""
                          }`} />
                        </button>
                        <button className="p-2 rounded-lg virage-action-btn">
                          <Share2 className="h-5 w-5" />
                        </button>
                      </div>
                    </div>

                    {/* Playing Animation */}
                    {playingTrack === `${selectedGroup}-${chant.id}` && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="mt-3 flex items-center gap-1"
                      >
                        <div className="flex items-end gap-0.5 h-4">
                          {[...Array(20)].map((_, i) => (
                            <motion.div
                              key={i}
                              animate={{
                                height: [4, 16, 8, 14, 6, 12, 4],
                              }}
                              transition={{
                                repeat: Infinity,
                                duration: 0.8,
                                delay: i * 0.05,
                              }}
                              className="w-1 bg-[#C1070A] rounded-full"
                            />
                          ))}
                        </div>
                        <span className="text-xs text-[#C1070A] font-medium ml-2">En lecture...</span>
                      </motion.div>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* All Groups Info */}
        {!selectedGroup && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="virage-info-card rounded-2xl p-5"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#C1070A] virage-icon">
                <Flame className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-sm font-bold virage-card-title">L'Esprit du Virage</h3>
                <p className="text-xs virage-card-subtitle">Depuis 2001</p>
              </div>
            </div>
            
            <p className="text-sm virage-info-text leading-relaxed">
              Le virage de l'Étoile du Sahel est reconnu comme l'un des plus passionnés d'Afrique. 
              Trois groupes majeurs animent chaque match avec leurs tifos spectaculaires et leurs chants légendaires.
            </p>
            
            <div className="grid grid-cols-3 gap-3 mt-4">
              {supporterGroups.map((group) => (
                <div key={group.id} className="text-center virage-mini-stat p-3 rounded-xl">
                  <p className="text-lg font-bold text-[#C1070A]">{group.shortName}</p>
                  <p className="text-[10px] virage-card-subtitle">{group.founded}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}

      </div>

      <BottomNav />
    </div>
  )
}

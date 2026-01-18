"use client"

import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { 
  MapPin, 
  Car, 
  Bus, 
  Users, 
  Clock, 
  ChevronDown, 
  Check, 
  Star,
  Plus,
  Navigation,
  Send,
  Loader2,
  CheckCircle,
  ArrowRight,
  X
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { PageHeader } from "@/components/page-header"
import { BottomNav } from "@/components/bottom-nav"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { goStadiumRepo } from "@/lib/repo/goStadium"
import type { Match } from "@/types"
import { staggerContainer, staggerItem, cardPress } from "@/lib/animations"

interface CarpoolOffer {
  id: string
  driver: string
  avatar: string
  from: string
  to: string
  seats: number
  seatsAvailable: number
  time: string
  date: string
  verified: boolean
}

const initialCarpoolOffers: CarpoolOffer[] = [
  { 
    id: "1", 
    driver: "Lotfi B.", 
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
    from: "Tunis Centre", 
    to: "Stade Olympique",
    seats: 4, 
    seatsAvailable: 3,
    time: "17:00", 
    date: "15 Jan",
    verified: true
  },
  { 
    id: "2", 
    driver: "Karim T.", 
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100",
    from: "Sfax", 
    to: "Stade Olympique",
    seats: 3, 
    seatsAvailable: 2,
    time: "16:30", 
    date: "15 Jan",
    verified: true
  },
  { 
    id: "3", 
    driver: "Salim M.", 
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100",
    from: "Monastir", 
    to: "Stade Olympique",
    seats: 4, 
    seatsAvailable: 4,
    time: "18:00", 
    date: "15 Jan",
    verified: false
  },
]

const transitRoutes = [
  { id: "1", type: "Bus", line: "Ligne 52", from: "Centre Ville", duration: "25 min" },
  { id: "2", type: "Metro", line: "Ligne Sahel", from: "Gare Sousse", duration: "15 min" },
]

export default function GoStadiumPage() {
  const router = useRouter()
  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null)
  const [matches, setMatches] = useState<Match[]>([])
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [carpoolOffers, setCarpoolOffers] = useState(initialCarpoolOffers)
  
  // Propose trip states
  const [showOfferForm, setShowOfferForm] = useState(false)
  const [newOffer, setNewOffer] = useState({ from: "", time: "", seats: "4" })
  const [isPublishing, setIsPublishing] = useState(false)
  const [publishSuccess, setPublishSuccess] = useState(false)
  
  // Request states
  const [requestingId, setRequestingId] = useState<string | null>(null)
  const [pendingRequests, setPendingRequests] = useState<string[]>([])
  const [acceptedRequests, setAcceptedRequests] = useState<string[]>([])

  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const upcoming = goStadiumRepo.getUpcomingMatches()
    setMatches(upcoming)
    if (upcoming.length > 0 && !selectedMatch) {
      setSelectedMatch(upcoming[0])
    }
  }, [])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false)
      }
    }
    if (isDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [isDropdownOpen])

  const handleMatchSelect = (match: Match) => {
    setSelectedMatch(match)
    setIsDropdownOpen(false)
  }

  const handleSendRequest = async (offerId: string) => {
    setRequestingId(offerId)
    // Simulate sending request
    await new Promise(resolve => setTimeout(resolve, 1500))
    setPendingRequests([...pendingRequests, offerId])
    setRequestingId(null)
    
    // Simulate driver accepting after 3 seconds
    setTimeout(() => {
      setPendingRequests(prev => prev.filter(id => id !== offerId))
      setAcceptedRequests(prev => [...prev, offerId])
      setCarpoolOffers(prev => prev.map(o => 
        o.id === offerId ? { ...o, seatsAvailable: o.seatsAvailable - 1 } : o
      ))
    }, 3000)
  }

  const handlePublishTrip = async () => {
    if (!newOffer.from || !newOffer.time) return
    
    setIsPublishing(true)
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    const offer: CarpoolOffer = {
      id: `new-${Date.now()}`,
      driver: "Vous",
      avatar: "https://i.postimg.cc/MZgcQXw3/471807938-10162805171908969-1165344105477722477-n-1.jpg",
      from: newOffer.from,
      to: "Stade Olympique",
      seats: parseInt(newOffer.seats),
      seatsAvailable: parseInt(newOffer.seats),
      time: newOffer.time,
      date: selectedMatch?.date || "15 Jan",
      verified: true
    }
    
    setCarpoolOffers([offer, ...carpoolOffers])
    setIsPublishing(false)
    setPublishSuccess(true)
    
    setTimeout(() => {
      setPublishSuccess(false)
      setShowOfferForm(false)
      setNewOffer({ from: "", time: "", seats: "4" })
    }, 1500)
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      <PageHeader title="Déplaci" showBack />

      <div className="p-4 space-y-4">
        {/* Match Selector */}
        <div ref={dropdownRef} className="relative">
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="w-full premium-card rounded-2xl p-3 flex items-center gap-3"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C1070A]">
              <Star className="h-5 w-5 text-foreground fill-white" />
            </div>
            <div className="flex-1 text-left">
              {selectedMatch ? (
                <>
                  <p className="text-sm font-semibold text-foreground">ESS vs {selectedMatch.opponent}</p>
                  <p className="text-[10px] text-muted-foreground">{selectedMatch.date} • {selectedMatch.time}</p>
                </>
              ) : (
                <p className="text-sm text-muted-foreground">Sélectionner un match</p>
              )}
            </div>
            <ChevronDown className={`h-4 w-4 text-muted-foreground transition-transform ${isDropdownOpen ? "rotate-180" : ""}`} />
          </button>

          {isDropdownOpen && (
            <div className="absolute top-full left-0 right-0 mt-2 z-50 premium-card rounded-2xl overflow-hidden">
              {matches.map((match) => (
                <button
                  key={match.id}
                  onClick={() => handleMatchSelect(match)}
                  className={`w-full p-3 flex items-center justify-between ${
                    selectedMatch?.id === match.id ? "bg-muted" : ""
                  }`}
                >
                  <div className="text-left">
                    <p className="text-sm text-foreground">ESS vs {match.opponent}</p>
                    <p className="text-[10px] text-muted-foreground">{match.date} • {match.time}</p>
                  </div>
                  {selectedMatch?.id === match.id && <Check className="h-4 w-4 text-[#C1070A]" />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Tabs */}
        <Tabs defaultValue="carpool">
          <TabsList className="grid w-full grid-cols-2 rounded-2xl bg-muted p-1 h-12">
            <TabsTrigger 
              value="carpool" 
              className="rounded-xl text-sm data-[state=active]:bg-[#C1070A] data-[state=active]:text-white flex items-center gap-2"
            >
              <Car className="h-4 w-4" />
              Covoiturage
            </TabsTrigger>
            <TabsTrigger 
              value="transit" 
              className="rounded-xl text-sm data-[state=active]:bg-[#C1070A] data-[state=active]:text-white flex items-center gap-2"
            >
              <Bus className="h-4 w-4" />
              Transport
            </TabsTrigger>
          </TabsList>

          <TabsContent value="carpool" className="mt-4 space-y-4">
            {/* Propose Trip Form - Mobile Fullscreen */}
            <AnimatePresence>
              {showOfferForm ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  className="premium-card rounded-2xl p-4"
                >
                  {publishSuccess ? (
                    <div className="py-8 flex flex-col items-center">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-16 h-16 rounded-full bg-green-500 flex items-center justify-center mb-4"
                      >
                        <Check className="h-8 w-8 text-white" />
                      </motion.div>
                      <p className="text-lg font-semibold text-foreground">Trajet publié!</p>
                      <p className="text-sm text-muted-foreground">Les supporters peuvent maintenant réserver</p>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-base font-semibold text-foreground">Proposer un trajet</h3>
                        <button onClick={() => setShowOfferForm(false)} className="p-2 text-muted-foreground">
                          <X className="h-5 w-5" />
                        </button>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <label className="text-xs text-muted-foreground mb-2 block">Départ de</label>
                          <Input
                            value={newOffer.from}
                            onChange={(e) => setNewOffer({ ...newOffer, from: e.target.value })}
                            placeholder="Ex: Tunis, Sfax, Monastir..."
                            className="h-12 rounded-xl bg-muted border-border text-foreground text-base"
                          />
                        </div>

                        <div>
                          <label className="text-xs text-muted-foreground mb-2 block">Destination</label>
                          <div className="h-12 rounded-xl bg-muted border border-border px-4 flex items-center gap-2">
                            <MapPin className="h-4 w-4 text-[#C1070A]" />
                            <span className="text-foreground">Stade Olympique de Sousse</span>
                          </div>
                        </div>

                        <div>
                          <label className="text-xs text-muted-foreground mb-2 block">Heure de départ</label>
                          <Input
                            type="time"
                            value={newOffer.time}
                            onChange={(e) => setNewOffer({ ...newOffer, time: e.target.value })}
                            className="h-12 rounded-xl bg-muted border-border text-foreground text-base"
                          />
                        </div>

                        <div>
                          <label className="text-xs text-muted-foreground mb-2 block">Places disponibles</label>
                          <div className="grid grid-cols-4 gap-2">
                            {["1", "2", "3", "4"].map((n) => (
                              <button
                                key={n}
                                onClick={() => setNewOffer({ ...newOffer, seats: n })}
                                className={`h-12 rounded-xl text-base font-semibold transition-all ${
                                  newOffer.seats === n
                                    ? "bg-[#C1070A] text-white"
                                    : "bg-muted text-foreground/60"
                                }`}
                              >
                                {n}
                              </button>
                            ))}
                          </div>
                        </div>

                        <Button 
                          onClick={handlePublishTrip}
                          disabled={!newOffer.from || !newOffer.time || isPublishing}
                          className="w-full h-14 rounded-2xl bg-[#C1070A] text-white text-base font-semibold mt-2"
                        >
                          {isPublishing ? (
                            <>
                              <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                              Publication...
                            </>
                          ) : (
                            <>
                              Publier le trajet
                              <ArrowRight className="h-5 w-5 ml-2" />
                            </>
                          )}
                        </Button>
                      </div>
                    </>
                  )}
                </motion.div>
              ) : (
                <Button 
                  onClick={() => setShowOfferForm(true)}
                  className="w-full rounded-2xl bg-[#C1070A] hover:bg-[#951013] h-14 text-base"
                >
                  <Plus className="h-5 w-5 mr-2" />
                  Proposer un trajet
                </Button>
              )}
            </AnimatePresence>

            {/* Carpool Offers */}
            <motion.div 
              className="space-y-3"
              variants={staggerContainer}
              initial="initial"
              animate="animate"
            >
              {carpoolOffers.map((offer) => {
                const isPending = pendingRequests.includes(offer.id)
                const isAccepted = acceptedRequests.includes(offer.id)
                const isRequesting = requestingId === offer.id
                const isYourOffer = offer.driver === "Vous"
                
                return (
                  <motion.div key={offer.id} variants={staggerItem}>
                    <div className={`premium-card rounded-2xl p-4 ${isYourOffer ? "ring-1 ring-[#C1070A]" : ""}`}>
                      {/* Header */}
                      <div className="flex items-center gap-3 mb-3">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={offer.avatar} />
                          <AvatarFallback>{offer.driver[0]}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center gap-1">
                            <span className="text-sm font-semibold text-foreground">{offer.driver}</span>
                            {offer.verified && <CheckCircle className="h-3.5 w-3.5 text-[#C1070A] fill-[#C1070A]" />}
                            {isYourOffer && <span className="ml-1 px-1.5 py-0.5 rounded text-[8px] bg-[#C1070A] text-white font-bold">VOUS</span>}
                          </div>
                          <p className="text-[10px] text-muted-foreground">{offer.date} • Départ {offer.time}</p>
                        </div>
                        <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-muted">
                          <Users className="h-3 w-3 text-muted-foreground" />
                          <span className="text-xs text-foreground">{offer.seatsAvailable}/{offer.seats}</span>
                        </div>
                      </div>

                      {/* Route */}
                      <div className="flex items-center gap-3 mb-4">
                        <div className="flex flex-col items-center">
                          <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                          <div className="w-0.5 h-5 bg-white/20" />
                          <div className="w-2.5 h-2.5 rounded-full bg-[#C1070A]" />
                        </div>
                        <div>
                          <p className="text-sm text-foreground">{offer.from}</p>
                          <p className="text-xs text-muted-foreground/70 mt-2">{offer.to}</p>
                        </div>
                      </div>

                      {/* Action */}
                      {isYourOffer ? (
                        <div className="text-center py-2 text-xs text-muted-foreground/70">Votre trajet</div>
                      ) : isAccepted ? (
                        <div className="flex items-center justify-center gap-2 py-3 rounded-xl bg-green-500/10 text-green-400">
                          <CheckCircle className="h-5 w-5" />
                          <span className="text-sm font-medium">Demande acceptée!</span>
                        </div>
                      ) : isPending ? (
                        <div className="flex items-center justify-center gap-2 py-3 rounded-xl bg-yellow-500/10 text-yellow-400">
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span className="text-sm">En attente de confirmation...</span>
                        </div>
                      ) : offer.seatsAvailable === 0 ? (
                        <Button disabled className="w-full h-12 rounded-xl bg-muted text-muted-foreground/70">
                          Complet
                        </Button>
                      ) : (
                        <Button 
                          onClick={() => handleSendRequest(offer.id)}
                          disabled={isRequesting}
                          className="w-full h-12 rounded-xl bg-[#C1070A] hover:bg-[#951013] text-base"
                        >
                          {isRequesting ? (
                            <>
                              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                              Envoi...
                            </>
                          ) : (
                            <>
                              <Send className="h-4 w-4 mr-2" />
                              Envoyer une demande
                            </>
                          )}
                        </Button>
                      )}
                    </div>
                  </motion.div>
                )
              })}
            </motion.div>
          </TabsContent>

          <TabsContent value="transit" className="mt-4 space-y-3">
            {transitRoutes.map((route) => (
              <div key={route.id} className="premium-card rounded-2xl p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className={`h-10 w-10 rounded-xl flex items-center justify-center ${
                    route.type === "Metro" ? "bg-blue-500/20" : "bg-green-500/20"
                  }`}>
                    <Bus className={`h-5 w-5 ${route.type === "Metro" ? "text-blue-400" : "text-green-400"}`} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-foreground">{route.line}</p>
                    <p className="text-[10px] text-muted-foreground">{route.type}</p>
                  </div>
                  <div className="flex items-center gap-1 text-foreground/60">
                    <Clock className="h-3 w-3" />
                    <span className="text-xs">{route.duration}</span>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="flex flex-col items-center">
                    <div className="w-2 h-2 rounded-full bg-green-500" />
                    <div className="w-0.5 h-4 bg-white/20" />
                    <div className="w-2 h-2 rounded-full bg-[#C1070A]" />
                  </div>
                  <div className="text-xs">
                    <p className="text-foreground">{route.from}</p>
                    <p className="text-muted-foreground/70 mt-2">Stade Olympique</p>
                  </div>
                </div>

                <Button 
                  variant="outline" 
                  className="w-full mt-4 h-10 rounded-xl bg-muted border-border text-foreground text-sm"
                >
                  <Navigation className="h-4 w-4 mr-2" />
                  Voir l'itinéraire
                </Button>
              </div>
            ))}
          </TabsContent>
        </Tabs>

        {/* Stadium Card */}
        <div className="premium-card rounded-2xl p-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-[#C1070A]/20 flex items-center justify-center">
              <MapPin className="h-5 w-5 text-[#C1070A]" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-foreground">Stade Olympique de Sousse</p>
              <p className="text-[10px] text-muted-foreground">Route de la Corniche, 4000</p>
            </div>
            <Button size="sm" className="rounded-lg bg-muted text-foreground h-8 text-xs">
              <Navigation className="h-3 w-3 mr-1" />
              Maps
            </Button>
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  )
}

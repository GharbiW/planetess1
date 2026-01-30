"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { 
  Gavel, 
  Clock, 
  Users, 
  TrendingUp, 
  ChevronRight,
  Star,
  Trophy,
  Flame,
  Check,
  X,
  History,
  User
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { PageHeader } from "@/components/page-header"
import { BottomNav } from "@/components/bottom-nav"
import { useLanguage } from "@/lib/language-context"
import { staggerContainer, staggerItem, cardPress } from "@/lib/animations"

// T-shirt kits data from profile customization
const kits = [
  { id: "kit-1", name: "Centenary Edition", year: "2025", image: "https://i.ibb.co/gFB2xSM3/Kit.png", price: 200000, rarity: "legendary" },
  { id: "kit-2", name: "Home Classic", year: "2024", image: "https://i.ibb.co/SXXKhmLb/Kit-2.png", price: 180000, rarity: "epic" },
  { id: "kit-3", name: "Black Edition", year: "2023", image: "https://i.ibb.co/kVmnxbKk/Kit-3.png", price: 160000, rarity: "epic" },
  { id: "kit-4", name: "LG White", year: "2015", image: "https://i.ibb.co/jvN2MNsW/Kit-4.png", price: 150000, rarity: "rare" },
  { id: "kit-5", name: "LG Red Away", year: "2014", image: "https://i.ibb.co/dspfGgdm/Kit-5.png", price: 150000, rarity: "rare" },
  { id: "kit-6", name: "Said Sponsor", year: "2012", image: "https://i.ibb.co/rR6XwYbj/Kit-6.png", price: 140000, rarity: "rare" },
  { id: "kit-7", name: "Retro Orange", year: "2010", image: "https://i.ibb.co/NdxZV4GV/Kit-7.png", price: 130000, rarity: "common" },
  { id: "kit-8", name: "Pôga Classic", year: "2008", image: "https://i.ibb.co/NgRXmjqf/Kit-8.png", price: 140000, rarity: "rare" },
]

// Convert kits to auction items format
const auctionItems = kits.map((kit, index) => {
  // Convert price from coins to DNT (divide by 1000 for auction prices)
  const basePrice = Math.floor(kit.price / 1000)
  const startingPrice = Math.floor(basePrice * 0.6) // 60% of base price as starting
  const currentBid = Math.floor(startingPrice * (1.3 + index * 0.1)) // Varying current bids
  const minIncrement = Math.floor(startingPrice * 0.1) // 10% increment
  
  // Determine if hot based on rarity and index
  const isHot = kit.rarity === "legendary" || kit.rarity === "epic" || index < 2
  
  // Generate bid history
  const bidHistory = [
    { user: index % 2 === 0 ? "Ahmed_ESS" : "NejmFan", amount: currentBid, time: "Il y a 5 min" },
    { user: index % 2 === 0 ? "NejmFan" : "SousseFan92", amount: Math.floor(currentBid * 0.9), time: "Il y a 12 min" },
    { user: "RedStar_TN", amount: Math.floor(currentBid * 0.8), time: "Il y a 25 min" },
  ]
  
  // Vary end times
  const hoursFromNow = [2, 5, 3, 8, 1.5, 6, 4, 12][index] || 5
  
  return {
    id: kit.id,
    name: kit.name,
    description: `Maillot collector ${kit.name} édition ${kit.year}. ${kit.rarity === "legendary" ? "Pièce de collection rare et authentique." : kit.rarity === "epic" ? "Design iconique et exclusif." : "Maillot vintage en excellent état."}`,
    image: kit.image,
    startingPrice,
    currentBid,
    minIncrement,
    bidCount: 3 + index * 2,
    endTime: new Date(Date.now() + hoursFromNow * 60 * 60 * 1000),
    condition: kit.rarity === "legendary" ? "Neuf avec étiquettes" : kit.rarity === "epic" ? "Excellent" : "Très bon",
    size: ["M", "L", "XL", "L", "M", "XL", "L", "M"][index] || "L",
    year: kit.year,
    isHot,
    bidHistory,
  }
})

function formatTimeRemaining(endTime: Date): string {
  const now = new Date()
  const diff = endTime.getTime() - now.getTime()
  
  if (diff <= 0) return "Terminé"
  
  const hours = Math.floor(diff / (1000 * 60 * 60))
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
  const seconds = Math.floor((diff % (1000 * 60)) / 1000)
  
  if (hours > 0) {
    return `${hours}h ${minutes}m ${seconds}s`
  }
  return `${minutes}m ${seconds}s`
}

function getTimeUrgency(endTime: Date): "urgent" | "warning" | "normal" {
  const diff = endTime.getTime() - Date.now()
  if (diff <= 60 * 60 * 1000) return "urgent" // Less than 1 hour
  if (diff <= 3 * 60 * 60 * 1000) return "warning" // Less than 3 hours
  return "normal"
}

export default function AuctionsPage() {
  const { t, direction } = useLanguage()
  const [selectedAuction, setSelectedAuction] = useState<typeof auctionItems[0] | null>(null)
  const [bidAmount, setBidAmount] = useState(0)
  const [showBidSuccess, setShowBidSuccess] = useState(false)
  const [timeRemaining, setTimeRemaining] = useState<Record<string, string>>({})
  const [auctions, setAuctions] = useState(auctionItems)

  // Update countdown timers
  useEffect(() => {
    const timer = setInterval(() => {
      const times: Record<string, string> = {}
      auctions.forEach(auction => {
        times[auction.id] = formatTimeRemaining(auction.endTime)
      })
      setTimeRemaining(times)
    }, 1000)
    return () => clearInterval(timer)
  }, [auctions])

  const openBidSheet = (auction: typeof auctionItems[0]) => {
    setSelectedAuction(auction)
    setBidAmount(auction.currentBid + auction.minIncrement)
  }

  const placeBid = () => {
    if (!selectedAuction || bidAmount <= selectedAuction.currentBid) return
    
    // Update auction with new bid
    setAuctions(prev => prev.map(a => {
      if (a.id === selectedAuction.id) {
        return {
          ...a,
          currentBid: bidAmount,
          bidCount: a.bidCount + 1,
          bidHistory: [
            { user: "Vous", amount: bidAmount, time: "À l'instant" },
            ...a.bidHistory
          ]
        }
      }
      return a
    }))
    
    setShowBidSuccess(true)
    setTimeout(() => {
      setShowBidSuccess(false)
      setSelectedAuction(null)
    }, 2000)
  }

  const increaseBid = (amount: number) => {
    if (selectedAuction) {
      setBidAmount(prev => prev + amount)
    }
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      <PageHeader title="Enchères" showBack />

      <div className="p-4 space-y-4">
        {/* Stats Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="premium-card rounded-2xl p-4 bg-gradient-to-r from-[#C1070A]/20 to-transparent border border-[#C1070A]/30"
        >
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#C1070A]">
              <Gavel className="h-7 w-7 !text-white" />
            </div>
            <div className="flex-1">
              <h2 className="text-lg font-bold text-foreground">Enchères ESS</h2>
              <p className="text-xs text-muted-foreground">Maillots vintage & pièces de collection</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-[#C1070A]">{auctions.length}</p>
              <p className="text-[10px] text-muted-foreground">actives</p>
            </div>
          </div>
        </motion.div>

        {/* Hot Auctions */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Flame className="h-4 w-4 text-orange-500" />
            <h3 className="text-sm font-bold text-foreground">Enchères Populaires</h3>
          </div>
          <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2">
            {auctions.filter(a => a.isHot).map((auction) => {
              const urgency = getTimeUrgency(auction.endTime)
              return (
                <motion.div
                  key={auction.id}
                  variants={cardPress}
                  whileTap="tap"
                  onClick={() => openBidSheet(auction)}
                  className="flex-shrink-0 w-[280px] premium-card rounded-xl overflow-hidden cursor-pointer"
                >
                  <div className="relative h-36 bg-gradient-to-b from-white/5 to-black">
                    <img
                      src={auction.image}
                      alt={auction.name}
                      className="w-full h-full object-contain p-3"
                    />
                    <div className="absolute top-2 left-2 flex items-center gap-1.5 px-2 py-1 rounded-lg bg-orange-500">
                      <Flame className="h-3 w-3 text-white" />
                      <span className="text-[10px] font-bold text-white">HOT</span>
                    </div>
                    <div className={`absolute top-2 right-2 flex items-center gap-1 px-2 py-1 rounded-lg ${
                      urgency === "urgent" ? "bg-[#C1070A]" :
                      urgency === "warning" ? "bg-orange-500" : "bg-muted"
                    }`}>
                      <Clock className="h-3 w-3 !text-white" />
                      <span className="text-[10px] font-bold !text-white">
                        {timeRemaining[auction.id] || formatTimeRemaining(auction.endTime)}
                      </span>
                    </div>
                  </div>
                  <div className="p-3">
                    <p className="text-xs font-semibold text-foreground line-clamp-1">{auction.name}</p>
                    <div className="flex items-center justify-between mt-2">
                      <div>
                        <p className="text-[10px] text-muted-foreground">Enchère actuelle</p>
                        <p className="text-lg font-bold text-[#C1070A]">{auction.currentBid} DNT</p>
                      </div>
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Users className="h-3 w-3" />
                        <span className="text-[10px]">{auction.bidCount} enchères</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* All Auctions */}
        <div>
          <h3 className="text-sm font-bold text-foreground mb-3">Toutes les Enchères</h3>
          <motion.div
            className="space-y-3"
            variants={staggerContainer}
            initial="initial"
            animate="animate"
          >
            {auctions.map((auction) => {
              const urgency = getTimeUrgency(auction.endTime)
              return (
                <motion.div key={auction.id} variants={staggerItem}>
                  <Sheet>
                    <SheetTrigger asChild>
                      <motion.div
                        variants={cardPress}
                        whileTap="tap"
                        onClick={() => openBidSheet(auction)}
                        className="premium-card rounded-xl overflow-hidden cursor-pointer"
                      >
                        <div className="flex gap-4 p-3">
                          {/* Image */}
                          <div className="relative w-24 h-24 rounded-lg bg-gradient-to-b from-white/5 to-black overflow-hidden flex-shrink-0">
                            <img
                              src={auction.image}
                              alt={auction.name}
                              className="w-full h-full object-contain p-2"
                            />
                            {auction.isHot && (
                              <div className="absolute top-1 left-1 w-5 h-5 rounded-full bg-orange-500 flex items-center justify-center">
                                <Flame className="h-3 w-3 text-white" />
                              </div>
                            )}
                          </div>
                          
                          {/* Info */}
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-foreground line-clamp-2">{auction.name}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="text-[10px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground">{auction.size}</span>
                              <span className="text-[10px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground">{auction.year}</span>
                              <span className="text-[10px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground">{auction.condition}</span>
                            </div>
                            
                            <div className="flex items-center justify-between mt-2">
                              <div>
                                <p className="text-[10px] text-muted-foreground">Enchère actuelle</p>
                                <p className="text-base font-bold text-[#C1070A]">{auction.currentBid} DNT</p>
                              </div>
                              <div className={`flex items-center gap-1 px-2 py-1 rounded-lg ${
                                urgency === "urgent" ? "bg-[#C1070A]/20 text-[#C1070A]" :
                                urgency === "warning" ? "bg-orange-500/20 text-orange-500" : "bg-muted text-muted-foreground"
                              }`}>
                                <Clock className="h-3 w-3" />
                                <span className="text-[10px] font-semibold">
                                  {timeRemaining[auction.id] || formatTimeRemaining(auction.endTime)}
                                </span>
                              </div>
                            </div>
                          </div>
                          
                          <ChevronRight className="h-5 w-5 text-muted-foreground self-center" />
                        </div>
                      </motion.div>
                    </SheetTrigger>
                    
                    {/* Bid Sheet - Mobile Optimized */}
                    <SheetContent side="bottom" className="!inset-x-auto !left-1/2 !-translate-x-1/2 w-full max-w-[430px] max-h-[75vh] bg-card border-t border-border rounded-t-3xl p-0" title={auction.name}>
                      <div className="flex flex-col h-full max-h-[75vh]">
                        {/* Compact Header with Image */}
                        <div className="flex gap-3 p-4 border-b border-border">
                          <div className="relative w-20 h-20 rounded-xl bg-gradient-to-b from-white/10 to-background overflow-hidden flex-shrink-0">
                            <img
                              src={auction.image}
                              alt={auction.name}
                              className="w-full h-full object-contain p-2"
                            />
                            {auction.isHot && (
                              <div className="absolute top-1 left-1 w-5 h-5 rounded-full bg-orange-500 flex items-center justify-center">
                                <Flame className="h-3 w-3 text-white" />
                              </div>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h2 className="text-sm font-bold text-foreground line-clamp-2">{auction.name}</h2>
                            <div className="flex items-center gap-1.5 mt-1.5 flex-wrap">
                              <span className="text-[10px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground">{auction.size}</span>
                              <span className="text-[10px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground">{auction.year}</span>
                            </div>
                            <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg mt-2 ${
                              urgency === "urgent" ? "bg-[#C1070A]" :
                              urgency === "warning" ? "bg-orange-500" : "bg-muted"
                            }`}>
                              <Clock className="h-3 w-3 !text-white" />
                              <span className="text-[10px] font-bold !text-white">
                                {timeRemaining[auction.id] || formatTimeRemaining(auction.endTime)}
                              </span>
                            </div>
                          </div>
                        </div>
                        
                        {/* Content - Scrollable */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-3">
                          {/* Current Bid - Compact */}
                          <div className="flex items-center justify-between p-3 rounded-xl bg-gradient-to-r from-[#C1070A]/20 to-transparent border border-[#C1070A]/30">
                            <div>
                              <p className="text-[10px] text-muted-foreground">Enchère actuelle</p>
                              <p className="text-xl font-bold text-[#C1070A]">{auction.currentBid} DNT</p>
                            </div>
                            <div className="flex items-center gap-2 text-muted-foreground">
                              <Users className="h-3.5 w-3.5" />
                              <span className="text-xs">{auction.bidCount} enchères</span>
                            </div>
                          </div>
                          
                          {/* Place Bid - Compact */}
                          <div className="space-y-2">
                            <p className="text-xs font-semibold text-foreground">Votre enchère</p>
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => setBidAmount(prev => Math.max(auction.currentBid + auction.minIncrement, prev - auction.minIncrement))}
                                className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center text-foreground text-lg font-bold"
                              >
                                -
                              </button>
                              <div className="flex-1 h-12 rounded-xl bg-muted flex items-center justify-center">
                                <span className="text-xl font-bold text-foreground">{bidAmount} DNT</span>
                              </div>
                              <button
                                onClick={() => increaseBid(auction.minIncrement)}
                                className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center text-foreground text-lg font-bold"
                              >
                                +
                              </button>
                            </div>
                            <div className="flex gap-1.5">
                              {[10, 25, 50, 100].map((amount) => (
                                <button
                                  key={amount}
                                  onClick={() => increaseBid(amount)}
                                  className="flex-1 py-1.5 rounded-lg bg-muted text-xs font-medium text-foreground active:bg-muted/80"
                                >
                                  +{amount}
                                </button>
                              ))}
                            </div>
                          </div>
                          
                          {/* Bid History - Compact */}
                          <div>
                            <div className="flex items-center gap-2 mb-2">
                              <History className="h-3.5 w-3.5 text-muted-foreground" />
                              <p className="text-xs font-semibold text-foreground">Dernières enchères</p>
                            </div>
                            <div className="space-y-1.5">
                              {auction.bidHistory.slice(0, 3).map((bid, index) => (
                                <div
                                  key={index}
                                  className={`flex items-center justify-between p-2 rounded-lg ${
                                    index === 0 ? "bg-[#C1070A]/10 border border-[#C1070A]/30" : "bg-muted"
                                  }`}
                                >
                                  <div className="flex items-center gap-2">
                                    <div className="w-6 h-6 rounded-full bg-background flex items-center justify-center">
                                      <User className="h-3 w-3 text-muted-foreground" />
                                    </div>
                                    <div>
                                      <p className={`text-xs font-medium ${bid.user === "Vous" ? "text-[#C1070A]" : "text-foreground"}`}>
                                        {bid.user}
                                        {index === 0 && <span className="ml-1.5 text-[8px] px-1 py-0.5 rounded bg-[#C1070A] !text-white">Leader</span>}
                                      </p>
                                    </div>
                                  </div>
                                  <p className="text-xs font-bold text-foreground">{bid.amount} DNT</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                        
                        {/* Footer - Fixed */}
                        <div className="p-3 border-t border-border bg-background/80">
                          <Button
                            onClick={placeBid}
                            disabled={bidAmount <= auction.currentBid}
                            className="w-full h-12 rounded-xl bg-gradient-to-r from-[#C1070A] to-[#951013] !text-white text-sm font-semibold disabled:opacity-50"
                          >
                            <Gavel className="h-4 w-4 mr-2 !text-white" />
                            <span className="!text-white">Enchérir {bidAmount} DNT</span>
                          </Button>
                        </div>
                      </div>
                    </SheetContent>
                  </Sheet>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </div>

      {/* Bid Success Toast */}
      <AnimatePresence>
        {showBidSuccess && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-24 left-4 right-4 z-50"
          >
            <div className="bg-green-500 text-white rounded-2xl p-4 flex items-center gap-3 shadow-lg shadow-green-500/30">
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                <Check className="h-6 w-6" />
              </div>
              <div className="flex-1">
                <p className="font-bold text-base">Enchère placée!</p>
                <p className="text-sm text-white/80">Vous êtes maintenant en tête avec {bidAmount} DNT</p>
              </div>
              <Trophy className="h-8 w-8 text-yellow-300" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <BottomNav />
    </div>
  )
}

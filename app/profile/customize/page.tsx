"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import {
  ArrowLeft,
  Check,
  Coins,
  Lock,
  Sparkles,
  ChevronRight,
  ShoppingBag
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// T-shirt kits data with all 8 kits
const kits = [
  { id: "kit-1", name: "Centenary Edition", year: "2025", image: "https://i.ibb.co/gFB2xSM3/Kit.png", price: 200000, owned: true, equipped: true, rarity: "legendary" },
  { id: "kit-2", name: "Home Classic", year: "2024", image: "https://i.ibb.co/SXXKhmLb/Kit-2.png", price: 180000, owned: true, rarity: "epic" },
  { id: "kit-3", name: "Black Edition", year: "2023", image: "https://i.ibb.co/kVmnxbKk/Kit-3.png", price: 160000, owned: false, rarity: "epic" },
  { id: "kit-4", name: "LG White", year: "2015", image: "https://i.ibb.co/jvN2MNsW/Kit-4.png", price: 150000, owned: false, rarity: "rare" },
  { id: "kit-5", name: "LG Red Away", year: "2014", image: "https://i.ibb.co/dspfGgdm/Kit-5.png", price: 150000, owned: true, rarity: "rare" },
  { id: "kit-6", name: "Said Sponsor", year: "2012", image: "https://i.ibb.co/rR6XwYbj/Kit-6.png", price: 140000, owned: false, rarity: "rare" },
  { id: "kit-7", name: "Retro Orange", year: "2010", image: "https://i.ibb.co/NdxZV4GV/Kit-7.png", price: 130000, owned: false, rarity: "common" },
  { id: "kit-8", name: "Pôga Classic", year: "2008", image: "https://i.ibb.co/NgRXmjqf/Kit-8.png", price: 140000, owned: false, rarity: "rare" },
]

const rarityColors: Record<string, string> = {
  legendary: "from-yellow-500 to-amber-600",
  epic: "from-purple-500 to-pink-500",
  rare: "from-blue-500 to-cyan-500",
  common: "from-gray-400 to-gray-500",
}

const rarityBg: Record<string, string> = {
  legendary: "bg-yellow-500/10 border-yellow-500/30",
  epic: "bg-purple-500/10 border-purple-500/30",
  rare: "bg-blue-500/10 border-blue-500/30",
  common: "bg-gray-500/10 border-gray-500/30",
}

export default function AvatarCustomizePage() {
  const router = useRouter()
  
  const [selectedKit, setSelectedKit] = useState(kits[0])
  const [userCoins, setUserCoins] = useState(250000)
  const [ownedKits, setOwnedKits] = useState(kits.filter(k => k.owned).map(k => k.id))
  const [equippedKit, setEquippedKit] = useState("kit-1")
  const [showPurchaseSuccess, setShowPurchaseSuccess] = useState(false)

  const handleSelectKit = (kit: typeof kits[0]) => {
    setSelectedKit(kit)
  }

  const handleEquipKit = () => {
    if (ownedKits.includes(selectedKit.id)) {
      setEquippedKit(selectedKit.id)
    }
  }

  const handleBuyKit = () => {
    if (userCoins >= selectedKit.price && !ownedKits.includes(selectedKit.id)) {
      setUserCoins(prev => prev - selectedKit.price)
      setOwnedKits([...ownedKits, selectedKit.id])
      setShowPurchaseSuccess(true)
      setTimeout(() => setShowPurchaseSuccess(false), 2000)
    }
  }

  const isOwned = ownedKits.includes(selectedKit.id)
  const isEquipped = equippedKit === selectedKit.id

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/90 backdrop-blur-xl border-b border-border">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => router.back()}
              className="flex items-center justify-center w-10 h-10 rounded-xl bg-muted text-white"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <div>
              <h1 className="text-lg font-bold text-white">Avatar Shop</h1>
              <p className="text-[10px] text-muted-foreground">Customize your look</p>
            </div>
          </div>
          
          {/* Coins Display */}
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-yellow-500/20 to-amber-500/10 border border-yellow-500/30">
            <div className="w-5 h-5 rounded-full bg-gradient-to-br from-yellow-400 to-amber-500 flex items-center justify-center">
              <span className="text-[8px] font-bold text-black">G</span>
            </div>
            <span className="text-sm font-bold text-white">{userCoins.toLocaleString()}</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="pb-32">
        {/* Character Preview Section */}
        <div className="relative py-8 px-4">
          {/* Background Glow */}
          <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
            <div className={`w-80 h-80 rounded-full bg-gradient-to-r ${rarityColors[selectedKit.rarity]} opacity-20 blur-3xl`} />
          </div>

          {/* Character Display */}
          <motion.div 
            key={selectedKit.id}
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="relative flex flex-col items-center"
          >
            {/* Equipped Badge */}
            {isEquipped && (
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-2 right-1/4 z-20 px-3 py-1 rounded-full bg-green-500 text-foreground text-[10px] font-bold flex items-center gap-1 shadow-lg shadow-green-500/30"
              >
                <Check className="h-3 w-3" />
                EQUIPPED
              </motion.div>
            )}

            {/* Kit Image - Large */}
            <div className="relative w-64 h-72">
              <img 
                src={selectedKit.image}
                alt={selectedKit.name}
                className="w-full h-full object-contain drop-shadow-2xl"
              />
              
              {/* Rarity Glow Effect */}
              <div className={`absolute inset-0 rounded-3xl bg-gradient-to-t ${rarityColors[selectedKit.rarity]} opacity-10`} />
            </div>

            {/* Kit Info Card */}
            <div className={`mt-4 px-6 py-3 rounded-2xl border ${rarityBg[selectedKit.rarity]} backdrop-blur-sm`}>
              <div className="text-center">
                <div className={`text-[10px] font-bold uppercase bg-gradient-to-r ${rarityColors[selectedKit.rarity]} bg-clip-text text-transparent`}>
                  {selectedKit.rarity}
                </div>
                <h2 className="text-xl font-bold text-foreground mt-1">{selectedKit.name}</h2>
                <p className="text-xs text-muted-foreground">{selectedKit.year} Edition</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Action Button */}
        <div className="px-4 mb-6">
          {isOwned ? (
            isEquipped ? (
              <Button 
                disabled 
                className="w-full h-14 rounded-2xl bg-muted text-muted-foreground/70 text-base font-semibold"
              >
                <Check className="h-5 w-5 mr-2" />
                Currently Equipped
              </Button>
            ) : (
              <Button 
                onClick={handleEquipKit}
                className="w-full h-14 rounded-2xl bg-gradient-to-r from-[#C1070A] to-[#951013] text-foreground text-base font-semibold shadow-lg shadow-[#C1070A]/30"
              >
                <Sparkles className="h-5 w-5 mr-2" />
                Equip This Kit
              </Button>
            )
          ) : (
            <Button 
              onClick={handleBuyKit}
              disabled={userCoins < selectedKit.price}
              className={`w-full h-14 rounded-2xl text-base font-semibold ${
                userCoins >= selectedKit.price 
                  ? "bg-gradient-to-r from-yellow-500 to-amber-500 text-black shadow-lg shadow-yellow-500/30" 
                  : "bg-muted text-muted-foreground/70"
              }`}
            >
              <ShoppingBag className="h-5 w-5 mr-2" />
              {userCoins >= selectedKit.price ? (
                <>Buy for <span className="ml-1 flex items-center gap-1"><span className="w-4 h-4 rounded-full bg-background/20 flex items-center justify-center text-[8px]">G</span>{selectedKit.price.toLocaleString()}</span></>
              ) : (
                <>Not enough coins</>
              )}
            </Button>
          )}
        </div>

        {/* Kits Collection */}
        <div className="px-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-white">All Kits</h3>
            <span className="text-xs text-muted-foreground/70">{ownedKits.length}/{kits.length} Owned</span>
          </div>

          {/* Kits Grid */}
          <div className="grid grid-cols-3 gap-3">
            {kits.map((kit) => {
              const owned = ownedKits.includes(kit.id)
              const equipped = equippedKit === kit.id
              const selected = selectedKit.id === kit.id
              
              return (
                <motion.button
                  key={kit.id}
                  onClick={() => handleSelectKit(kit)}
                  whileTap={{ scale: 0.95 }}
                  className={`relative rounded-2xl overflow-hidden transition-all ${
                    selected 
                      ? "ring-2 ring-[#C1070A] ring-offset-2 ring-offset-black" 
                      : "ring-1 ring-white/10"
                  }`}
                >
                  {/* Rarity Gradient Top */}
                  <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${rarityColors[kit.rarity]}`} />
                  
                  {/* Kit Image */}
                  <div className="aspect-square bg-gradient-to-b from-white/5 to-black p-2 pt-3">
                    <img 
                      src={kit.image}
                      alt={kit.name}
                      className={`w-full h-full object-contain ${!owned ? "opacity-60" : ""}`}
                    />
                  </div>

                  {/* Bottom Info */}
                  <div className="bg-card p-2">
                    <p className="text-[10px] font-medium text-foreground truncate">{kit.name}</p>
                    <div className="flex items-center justify-between mt-1">
                      {owned ? (
                        equipped ? (
                          <div className="flex items-center gap-1 text-green-400">
                            <Check className="h-3 w-3" />
                            <span className="text-[9px] font-bold">EQUIPPED</span>
                          </div>
                        ) : (
                          <span className="text-[9px] text-muted-foreground">OWNED</span>
                        )
                      ) : (
                        <div className="flex items-center gap-1">
                          <div className="w-3 h-3 rounded-full bg-gradient-to-br from-yellow-400 to-amber-500 flex items-center justify-center">
                            <span className="text-[6px] font-bold text-black">G</span>
                          </div>
                          <span className="text-[10px] text-foreground font-semibold">{(kit.price / 1000).toFixed(0)}K</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Lock Overlay */}
                  {!owned && (
                    <div className="absolute top-3 right-2">
                      <div className="w-5 h-5 rounded-full bg-background/60 flex items-center justify-center">
                        <Lock className="h-3 w-3 text-foreground/60" />
                      </div>
                    </div>
                  )}

                  {/* Selected Check */}
                  {selected && (
                    <div className="absolute top-3 left-2">
                      <div className="w-5 h-5 rounded-full bg-[#C1070A] flex items-center justify-center">
                        <Check className="h-3 w-3 text-white" />
                      </div>
                    </div>
                  )}
                </motion.button>
              )
            })}
          </div>
        </div>

        {/* Stats Section */}
        <div className="px-4 mt-8">
          <div className="premium-card rounded-2xl p-4">
            <h3 className="text-sm font-semibold text-foreground mb-3">Collection Stats</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-[#C1070A]">{ownedKits.length}</div>
                <div className="text-[10px] text-muted-foreground">Kits Owned</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-500">{kits.length}</div>
                <div className="text-[10px] text-muted-foreground">Total Kits</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-500">{Math.round((ownedKits.length / kits.length) * 100)}%</div>
                <div className="text-[10px] text-muted-foreground">Complete</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Purchase Success Toast */}
      <AnimatePresence>
        {showPurchaseSuccess && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-24 left-4 right-4 z-50"
          >
            <div className="bg-green-500 text-foreground rounded-2xl p-4 flex items-center gap-3 shadow-lg shadow-green-500/30">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                <Check className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold">Purchase Successful!</p>
                <p className="text-xs text-white/80">{selectedKit.name} added to your collection</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

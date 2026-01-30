"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import {
  Menu,
  Gamepad2,
  Landmark,
  Car,
  Bot,
  MapPin,
  User,
  Crown,
  Dribbble,
  CircleDot,
  Target,
  Music2,
  Gavel,
  HeartHandshake,
  Handshake,
  Trophy,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { useLanguage } from "@/lib/language-context"
import { staggerContainer, staggerItem } from "@/lib/animations"

type Sport = "football" | "handball" | "basketball" | "volleyball"

const sports = [
  { id: "football" as Sport, icon: Dribbble, label: "Football" },
  { id: "handball" as Sport, icon: CircleDot, label: "Handball" },
  { id: "basketball" as Sport, icon: Target, label: "Basketball" },
  { id: "volleyball" as Sport, icon: CircleDot, label: "Volleyball" },
]

const tools = [
  { href: "/club", icon: Trophy, labelKey: "club" },
  { href: "/stadium", icon: MapPin, labelKey: "stadium" },
  { href: "/go-stadium", icon: Car, labelKey: "goToStadium" },
  { href: "/game-room", icon: Gamepad2, labelKey: "gameRoom" },
  { href: "/auctions", icon: Gavel, label: "Enchères" },
  { href: "/donations", icon: HeartHandshake, label: "Donations" },
  { href: "/associations", icon: Handshake, label: "Associations" },
  { href: "/virage", icon: Music2, label: "Virage" },
  { href: "/museum", icon: Landmark, labelKey: "museum" },
  { href: "/assistant", icon: Bot, labelKey: "assistant", badge: "AI" },
  { href: "/profile", icon: User, labelKey: "profile" },
]

export function PremiumBurgerMenu() {
  const { t, direction } = useLanguage()
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [activeSport, setActiveSport] = useState<Sport>("football")

  const handleNavigation = (href: string) => {
    setOpen(false)
    // Small delay for animation
    setTimeout(() => router.push(href), 100)
  }

  return (
    <Sheet open={open} onOpenChange={setOpen} modal={false}>
      <SheetTrigger asChild>
        <Button
          size="icon"
          variant="ghost"
          className="h-11 w-11 rounded-xl text-foreground hover:text-foreground hover:bg-[#C1070A]/10 border border-[#C1070A]/20 hover:border-[#C1070A]/40 transition-all"
        >
          <Menu className="h-6 w-6 text-[#C1070A]" />
        </Button>
      </SheetTrigger>
      
      <SheetContent
        side={direction === "rtl" ? "left" : "right"}
        className="w-full sm:max-w-sm surface-card border-l border-subtle p-0 overflow-y-auto"
      >
        <div className="p-6 space-y-8">
          {/* Header */}
          <div className="flex items-center justify-between">
            <h2 className="text-headline text-white">Menu</h2>
          </div>

          {/* Sports Section */}
          <motion.div
            initial="initial"
            animate="animate"
            variants={staggerContainer}
          >
            <p className="text-micro text-muted-foreground/70 uppercase tracking-wider mb-3">
              Sports
            </p>
            <div className="flex flex-wrap gap-2">
              {sports.map((sport) => {
                const Icon = sport.icon
                const isActive = activeSport === sport.id
                return (
                  <motion.button
                    key={sport.id}
                    variants={staggerItem}
                    onClick={() => setActiveSport(sport.id)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-xl text-caption transition-all ${
                      isActive
                        ? "bg-[#C1070A] text-white"
                        : "bg-muted text-foreground/60 hover:bg-muted"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{sport.label}</span>
                  </motion.button>
                )
              })}
            </div>
          </motion.div>

          {/* Tools */}
          <motion.div
            initial="initial"
            animate="animate"
            variants={staggerContainer}
          >
            <p className="text-micro text-muted-foreground/70 uppercase tracking-wider mb-3">
              Tools
            </p>
            <div className="grid grid-cols-3 gap-2">
              {tools.map((item) => {
                const Icon = item.icon
                const label = item.label || (t(item.labelKey) || item.labelKey)
                const href = item.href.includes("club") 
                  ? `${item.href}?sport=${activeSport}` 
                  : item.href
                  
                return (
                  <motion.button
                    key={item.href}
                    variants={staggerItem}
                    onClick={() => handleNavigation(href)}
                    className="flex flex-col items-center gap-2 p-3 rounded-xl bg-muted hover:bg-muted transition-colors relative"
                  >
                    <div className="relative">
                      <Icon className="h-5 w-5 text-foreground/70" />
                    </div>
                    <span className="text-micro text-foreground/60 text-center">
                      {label}
                    </span>
                    {item.badge && (
                      <span className="absolute top-1 right-1 px-1 py-0.5 rounded text-[8px] font-bold bg-[#C1070A] text-white">
                        {item.badge}
                      </span>
                    )}
                  </motion.button>
                )
              })}
            </div>
          </motion.div>

          {/* Premium CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <button
              onClick={() => handleNavigation("/subscription")}
              className="w-full p-4 rounded-xl bg-[#C1070A] hover:bg-[#951013] transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/20">
                  <Crown className="h-5 w-5 text-white" />
                </div>
                <div className="text-left">
                  <p className="text-body font-semibold text-white">Go Premium</p>
                  <p className="text-micro text-foreground/70">Unlock all features</p>
                </div>
              </div>
            </button>
          </motion.div>
        </div>
      </SheetContent>
    </Sheet>
  )
}


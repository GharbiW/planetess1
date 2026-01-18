"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import {
  Menu,
  X,
  Home,
  Radio,
  Trophy,
  Users,
  Gamepad2,
  Landmark,
  Car,
  ShoppingBag,
  Bot,
  MapPin,
  User,
  Crown,
  Dribbble,
  CircleDot,
  Target,
  Calendar,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { useLanguage } from "@/lib/language-context"
import { staggerContainer, staggerItem, slideRight } from "@/lib/animations"

type Sport = "football" | "handball" | "basketball" | "volleyball"

const sports = [
  { id: "football" as Sport, icon: Dribbble, label: "Football" },
  { id: "handball" as Sport, icon: CircleDot, label: "Handball" },
  { id: "basketball" as Sport, icon: Target, label: "Basketball" },
  { id: "volleyball" as Sport, icon: CircleDot, label: "Volleyball" },
]

const quickAccess = [
  { href: "/club?tab=matches", icon: Calendar, label: "Matchs", shortcut: true },
]

const tools = [
  { href: "/home", icon: Home, labelKey: "home" },
  { href: "/tv", icon: Radio, labelKey: "tv", hasLive: true },
  { href: "/club", icon: Trophy, labelKey: "club" },
  { href: "/community", icon: Users, labelKey: "community" },
  { href: "/game-room", icon: Gamepad2, labelKey: "gameRoom", badge: "NEW" },
  { href: "/museum", icon: Landmark, labelKey: "museum" },
  { href: "/go-stadium", icon: Car, labelKey: "goToStadium" },
  { href: "/shop", icon: ShoppingBag, labelKey: "shop" },
  { href: "/assistant", icon: Bot, labelKey: "assistant", badge: "AI" },
  { href: "/stadium", icon: MapPin, labelKey: "stadium" },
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
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          size="icon"
          variant="ghost"
          className="h-10 w-10 rounded-xl text-foreground/70 hover:text-foreground hover:bg-muted"
        >
          <Menu className="h-5 w-5" />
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

          {/* Quick Access */}
          <motion.div
            initial="initial"
            animate="animate"
            variants={staggerContainer}
          >
            <p className="text-micro text-muted-foreground/70 uppercase tracking-wider mb-3">
              Quick Access
            </p>
            <div className="space-y-2">
              {quickAccess.map((item) => {
                const Icon = item.icon
                return (
                  <motion.button
                    key={item.href}
                    variants={staggerItem}
                    onClick={() => handleNavigation(`${item.href}&sport=${activeSport}`)}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-muted hover:bg-muted transition-colors text-left"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#C1070A]/20">
                      <Icon className="h-5 w-5 text-[#C1070A]" />
                    </div>
                    <span className="text-body text-white">{item.label}</span>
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
                      {item.hasLive && (
                        <span className="absolute -top-0.5 -right-0.5 live-dot live-dot-sm" />
                      )}
                    </div>
                    <span className="text-micro text-foreground/60 text-center">
                      {t(item.labelKey) || item.labelKey}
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


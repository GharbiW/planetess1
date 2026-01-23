"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import {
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
  ArrowLeft,
  Music2,
  Gavel,
  HeartHandshake,
  Handshake,
} from "lucide-react"
import { useLanguage } from "@/lib/language-context"

type Sport = "football" | "handball" | "basketball" | "volleyball"

const sports = [
  { id: "football" as Sport, icon: Dribbble, label: "Football" },
  { id: "handball" as Sport, icon: CircleDot, label: "Handball" },
  { id: "basketball" as Sport, icon: Target, label: "Basketball" },
  { id: "volleyball" as Sport, icon: CircleDot, label: "Volleyball" },
]

const tools = [
  { href: "/home", icon: Home, labelKey: "home" },
  { href: "/tv", icon: Radio, label: "L'étoile TV", hasLive: true },
  { href: "/club", icon: Trophy, labelKey: "club" },
  { href: "/community", icon: Users, labelKey: "community" },
  { href: "/virage", icon: Music2, label: "Virage" },
  { href: "/game-room", icon: Gamepad2, labelKey: "gameRoom", badge: "NEW" },
  { href: "/auctions", icon: Gavel, label: "Enchères", badge: "NEW" },
  { href: "/donations", icon: HeartHandshake, label: "Donations", badge: "NEW" },
  { href: "/associations", icon: Handshake, label: "Associations", badge: "NEW" },
  { href: "/museum", icon: Landmark, labelKey: "museum" },
  { href: "/go-stadium", icon: Car, labelKey: "goToStadium" },
  { href: "/shop", icon: ShoppingBag, labelKey: "shop" },
  { href: "/assistant", icon: Bot, labelKey: "assistant", badge: "AI" },
  { href: "/stadium", icon: MapPin, labelKey: "stadium" },
  { href: "/profile", icon: User, labelKey: "profile" },
]

export default function MenuPage() {
  const { t } = useLanguage()
  const router = useRouter()
  const [activeSport, setActiveSport] = useState<Sport>("football")

  const handleNavigation = (href: string) => {
    router.push(href)
  }

  return (
    <div className="min-h-screen menu-page-bg">
      <div className="p-5 space-y-6 pb-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold menu-title">Menu</h2>
          <button
            onClick={() => router.back()}
            className="p-2.5 rounded-xl menu-back-btn transition-all active:scale-95"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
        </div>

        {/* Sports Section */}
        <div>
          <p className="text-[10px] menu-section-label uppercase tracking-wider mb-3 font-semibold">
            Sports
          </p>
          <div className="flex flex-wrap gap-2">
            {sports.map((sport) => {
              const Icon = sport.icon
              const isActive = activeSport === sport.id
              return (
                <button
                  key={sport.id}
                  onClick={() => setActiveSport(sport.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all active:scale-95 ${
                    isActive
                      ? "bg-[#C1070A] text-white"
                      : "menu-chip"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{sport.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Quick Access */}
        <div>
          <p className="text-[10px] menu-section-label uppercase tracking-wider mb-3 font-semibold">
            Accès Rapide
          </p>
          <button
            onClick={() => handleNavigation(`/club?tab=matches&sport=${activeSport}`)}
            className="w-full flex items-center gap-3 px-4 py-3.5 rounded-xl menu-card text-left transition-all active:scale-[0.98]"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C1070A] menu-red-icon">
              <Calendar className="h-5 w-5" />
            </div>
            <span className="text-sm menu-card-text font-semibold">Matchs</span>
          </button>
        </div>

        {/* Tools Grid */}
        <div>
          <p className="text-[10px] menu-section-label uppercase tracking-wider mb-3 font-semibold">
            Outils
          </p>
          <div className="grid grid-cols-3 gap-2.5">
            {tools.map((item) => {
              const Icon = item.icon
              const href = item.href.includes("club") 
                ? `${item.href}?sport=${activeSport}` 
                : item.href
              const label = item.label || (t(item.labelKey) || item.labelKey)
                
              return (
                <button
                  key={item.href}
                  onClick={() => handleNavigation(href)}
                  className="flex flex-col items-center gap-2.5 p-3.5 rounded-xl menu-card relative transition-all active:scale-95"
                >
                  <div className="relative">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C1070A]">
                      <Icon className="h-5 w-5 text-white" />
                    </div>
                    {item.hasLive && (
                      <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-green-500 menu-live-dot" />
                    )}
                  </div>
                  <span className="text-[11px] menu-card-label text-center font-medium leading-tight">
                    {label}
                  </span>
                  {item.badge && (
                    <span className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded text-[8px] font-bold bg-[#C1070A] text-white">
                      {item.badge}
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* Premium CTA */}
        <button
          onClick={() => handleNavigation("/subscription")}
          className="w-full p-4 rounded-xl bg-[#C1070A] transition-all active:scale-[0.98]"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/20">
              <Crown className="h-5 w-5 text-white" />
            </div>
            <div className="text-left">
              <p className="text-sm font-bold text-white">Go Premium</p>
              <p className="text-[11px] text-white/80">Débloquez tout</p>
            </div>
          </div>
        </button>
      </div>
    </div>
  )
}

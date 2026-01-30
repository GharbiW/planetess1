"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { 
  Star, 
  Play, 
  Clock, 
  MapPin, 
  Calendar,
  Radio,
  Trophy,
  Users,
  Landmark,
  Gamepad2,
  Car,
  ChevronRight,
  ChevronLeft,
  ThumbsUp,
  MessageCircle,
  ShoppingBag,
  TrendingUp,
  Brain,
  Puzzle,
  Waves,
  Eye,
  Video,
  Mic,
  Film,
  Gavel,
  Music2
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { BottomNav } from "@/components/bottom-nav"
import { useLanguage } from "@/lib/language-context"
import { ThemeToggle } from "@/components/theme-toggle"
import { PremiumBurgerMenu } from "@/components/premium/burger-menu"
import { LanguageSelector } from "@/components/language-selector"
import { 
  staggerContainer, 
  staggerItem, 
  slideUp,
  cardPress 
} from "@/lib/animations"

export default function HomePage() {
  const { t, direction } = useLanguage()
  const ChevronIcon = direction === "rtl" ? ChevronLeft : ChevronRight
  
  const [countdown, setCountdown] = useState({ hours: 2, minutes: 15, seconds: 0 })

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 }
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 }
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 }
        }
        return prev
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const quickAccessItems = [
    { icon: Gamepad2, label: "Game Room", href: "/game-room" },
    { icon: Gavel, label: "Enchères", href: "/auctions" },
    { icon: Music2, label: "Virage", href: "/virage" },
    { icon: Car, label: "Déplaci", href: "/go-stadium" },
    { icon: MapPin, label: "Stade", href: "/stadium" },
    { icon: Landmark, label: "Musée Virtuel", href: "/museum" },
  ]

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <div className="relative h-11 w-11 rounded-2xl overflow-hidden bg-white">
              <Image 
                src="https://upload.wikimedia.org/wikipedia/fr/thumb/5/52/Blason_%C3%A9toile_du_sahel.svg/1280px-Blason_%C3%A9toile_du_sahel.svg.png"
                alt="Étoile du Sahel Logo"
                fill
                className="object-contain p-1.5"
              />
            </div>
            <div>
              <h1 className="text-base font-bold text-foreground">{t("etoileDuSahel")}</h1>
              <p className="text-[10px] text-muted-foreground">{t("officialApp")}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <LanguageSelector />
            <ThemeToggle />
            <PremiumBurgerMenu />
          </div>
        </div>
      </header>

      <motion.div 
        className="space-y-6 p-4"
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
        {/* Next Match Hero */}
        <motion.div variants={staggerItem}>
          <Link href="/match/next">
            <motion.div
              variants={cardPress}
              whileTap="tap"
              className="premium-card rounded-2xl p-5 relative overflow-hidden"
            >
              {/* Live Badge */}
              <div className="absolute top-4 right-4">
                <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-[#C1070A]/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C1070A] animate-pulse-live" />
                  <span className="text-[10px] font-bold text-[#C1070A] uppercase tracking-wider">
                    {t("nextMatch")}
                  </span>
                </div>
              </div>

              {/* Teams */}
              <div className="flex items-center justify-between mt-6">
                {/* Home Team */}
                <div className="flex flex-col items-center gap-3 flex-1">
                  <div className="relative h-16 w-16 rounded-2xl overflow-hidden bg-white">
                    <Image 
                      src="https://upload.wikimedia.org/wikipedia/fr/thumb/5/52/Blason_%C3%A9toile_du_sahel.svg/1280px-Blason_%C3%A9toile_du_sahel.svg.png"
                      alt="ESS Logo"
                      fill
                      className="object-contain p-2"
                    />
                  </div>
                  <span className="text-xs font-semibold text-foreground text-center max-w-[80px]">
                    {t("etoileDuSahel")}
                  </span>
                </div>

                {/* VS / Countdown */}
                <div className="flex flex-col items-center gap-2 px-4">
                  <div className="px-4 py-2 rounded-xl bg-muted">
                    <span className="text-2xl font-bold text-foreground">VS</span>
                  </div>
                  <div className="flex items-center gap-1 text-[#C1070A]">
                    <Clock className="h-3 w-3" />
                    <span className="text-xs font-semibold">
                      {String(countdown.hours).padStart(2, '0')}:
                      {String(countdown.minutes).padStart(2, '0')}:
                      {String(countdown.seconds).padStart(2, '0')}
                    </span>
                  </div>
                </div>

                {/* Away Team */}
                <div className="flex flex-col items-center gap-3 flex-1">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-muted">
                    <span className="text-2xl font-bold text-foreground">CA</span>
                  </div>
                  <span className="text-xs font-semibold text-foreground text-center max-w-[80px]">
                    Club Africain
                  </span>
                </div>
              </div>

              {/* Match Info */}
              <div className="flex items-center justify-center gap-4 mt-5 text-[10px] text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  <span>15 Jan 2026</span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  <span>20:00</span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  <span>Stade Olympique</span>
                </div>
              </div>

              {/* CTA */}
              <Button className="w-full mt-5 rounded-xl bg-[#C1070A] hover:bg-[#951013] text-white h-11">
                <Play className="h-4 w-4 mr-2 fill-current" />
                {t("watchNow")}
              </Button>
            </motion.div>
          </Link>
        </motion.div>

        {/* Quick Access Grid */}
        <motion.div variants={staggerItem}>
          <div className="grid grid-cols-3 gap-3">
            {quickAccessItems.map((item, index) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.href}
                  variants={staggerItem}
                  custom={index}
                >
                  <Link href={item.href}>
                    <motion.div
                      variants={cardPress}
                      whileTap="tap"
                      className="premium-card rounded-xl p-4 flex flex-col items-center justify-center gap-2 h-24 relative"
                    >
                      <div className="relative">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                          <Icon className="h-5 w-5 text-white/80" />
                        </div>
                        {item.hasLive && (
                          <span className="absolute -top-1 -right-1 w-1.5 h-1.5 rounded-full bg-[#C1070A] animate-pulse-live" />
                        )}
                        {item.badge && (
                          <span className="absolute -top-1 -right-1 px-1 py-0.5 rounded text-[7px] font-bold bg-[#C1070A] text-white">
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-foreground/70 text-center font-medium">
                        {item.label}
                      </span>
                    </motion.div>
                  </Link>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* TV Section Preview */}
        <motion.div variants={staggerItem}>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#C1070A]/20">
                <Radio className="h-4 w-4 text-[#C1070A]" />
              </div>
              <h2 className="text-lg font-bold text-foreground">L'ÉTOILE TV</h2>
            </div>
            <Link href="/tv" className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors">
              <span>{t("viewAll")}</span>
              <ChevronIcon className="h-4 w-4" />
            </Link>
          </div>

          {/* Live Stream Hero */}
          <Link href="/tv">
            <motion.div
              variants={cardPress}
              whileTap="tap"
              className="relative aspect-video rounded-xl overflow-hidden bg-muted mb-4"
            >
              <img
                src="https://img.youtube.com/vi/7yR77po7i48/hqdefault.jpg"
                alt="Live Match"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
              
              {/* Live Badge */}
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#C1070A] shadow-lg">
                  <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                  <span className="text-[11px] font-bold text-white uppercase tracking-wider">
                    LIVE
                  </span>
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-background/80 backdrop-blur-sm">
                  <Eye className="h-3.5 w-3.5 text-foreground" />
                  <span className="text-[11px] font-semibold text-foreground">15.4K</span>
                </div>
              </div>

              {/* Match Info */}
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Trophy className="h-4 w-4 text-yellow-400" />
                    <span className="text-[10px] text-foreground/70 uppercase">Ligue 1</span>
                  </div>
                  <span className="text-xs font-bold text-foreground">78'</span>
                </div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <span className="text-base font-bold text-white">ESS</span>
                    <span className="text-2xl font-bold text-white">3</span>
                    <span className="text-lg text-foreground/60">-</span>
                    <span className="text-2xl font-bold text-white">1</span>
                    <span className="text-base font-bold text-white">CSS</span>
                  </div>
                </div>
                <p className="text-xs text-foreground/70">Stade Olympique de Sousse</p>
              </div>

              {/* Play Button Overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="flex h-16 w-16 items-center justify-center rounded-full bg-[#C1070A] shadow-xl shadow-[#C1070A]/50"
                >
                  <Play className="h-8 w-8 text-white fill-white ml-1" />
                </motion.div>
              </div>
            </motion.div>
          </Link>

          {/* TV Categories Grid */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            {/* Highlights */}
            <Link href="/tv?tab=highlights">
              <motion.div
                variants={cardPress}
                whileTap="tap"
                className="premium-card rounded-xl p-4 relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#C1070A]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#C1070A]/20">
                      <Film className="h-5 w-5 text-[#C1070A]" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-bold text-foreground">Highlights</h4>
                      <p className="text-[10px] text-muted-foreground">6 videos</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                    <Eye className="h-3 w-3" />
                    <span>234K views</span>
                  </div>
                </div>
              </motion.div>
            </Link>

            {/* Shows & Interviews */}
            <Link href="/tv?tab=shows">
              <motion.div
                variants={cardPress}
                whileTap="tap"
                className="premium-card rounded-xl p-4 relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#C1070A]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#C1070A]/20">
                      <Mic className="h-5 w-5 text-[#C1070A]" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-bold text-foreground">Shows</h4>
                      <p className="text-[10px] text-muted-foreground">4 episodes</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    <span>Latest: Today</span>
                  </div>
                </div>
              </motion.div>
            </Link>
          </div>

          {/* Video Carousel */}
          <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2">
            {/* Highlight Video 1 */}
            <Link href="/tv?tab=highlights" className="flex-shrink-0 w-[200px]">
              <motion.div
                variants={cardPress}
                whileTap="tap"
                className="relative aspect-video rounded-xl overflow-hidden bg-muted"
              >
                <img
                  src="https://img.youtube.com/vi/PEOKm0LoVWs/hqdefault.jpg"
                  alt="Best Goals"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-2 left-2 right-2">
                  <p className="text-xs font-semibold text-white mb-1 line-clamp-1">Best Goals 2025</p>
                  <div className="flex items-center gap-2 text-[10px] text-foreground/70">
                    <Clock className="h-3 w-3" />
                    <span>8:20</span>
                    <span>•</span>
                    <Eye className="h-3 w-3" />
                    <span>89K</span>
                  </div>
                </div>
                <div className="absolute top-2 right-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-black/50 backdrop-blur-sm">
                    <Play className="h-4 w-4 text-white fill-white" />
                  </div>
                </div>
              </motion.div>
            </Link>

            {/* Highlight Video 2 */}
            <Link href="/tv?tab=highlights" className="flex-shrink-0 w-[200px]">
              <motion.div
                variants={cardPress}
                whileTap="tap"
                className="relative aspect-video rounded-xl overflow-hidden bg-muted"
              >
                <img
                  src="https://img.youtube.com/vi/2VUugiXG-Jo/hqdefault.jpg"
                  alt="Derby Victory"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-2 left-2 right-2">
                  <p className="text-xs font-semibold text-white mb-1 line-clamp-1">Derby Victory</p>
                  <div className="flex items-center gap-2 text-[10px] text-foreground/70">
                    <Clock className="h-3 w-3" />
                    <span>15:00</span>
                    <span>•</span>
                    <Eye className="h-3 w-3" />
                    <span>234K</span>
                  </div>
                </div>
                <div className="absolute top-2 right-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-black/50 backdrop-blur-sm">
                    <Play className="h-4 w-4 text-white fill-white" />
                  </div>
                </div>
              </motion.div>
            </Link>

            {/* Show Video */}
            <Link href="/tv?tab=shows" className="flex-shrink-0 w-[200px]">
              <motion.div
                variants={cardPress}
                whileTap="tap"
                className="relative aspect-video rounded-xl overflow-hidden bg-muted"
              >
                <img
                  src="https://img.youtube.com/vi/dcSEcAkidlM/hqdefault.jpg"
                  alt="L'Étoile Magazine"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute top-2 left-2">
                  <div className="px-2 py-0.5 rounded bg-[#C1070A]">
                    <span className="text-[9px] font-bold text-white uppercase">Show</span>
                  </div>
                </div>
                <div className="absolute bottom-2 left-2 right-2">
                  <p className="text-xs font-semibold text-white mb-1 line-clamp-1">L'Étoile Magazine</p>
                  <div className="flex items-center gap-2 text-[10px] text-foreground/70">
                    <Clock className="h-3 w-3" />
                    <span>45:00</span>
                    <span>•</span>
                    <span>Today</span>
                  </div>
                </div>
                <div className="absolute top-2 right-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-black/50 backdrop-blur-sm">
                    <Play className="h-4 w-4 text-white fill-white" />
                  </div>
                </div>
              </motion.div>
            </Link>
          </div>
        </motion.div>

        {/* Community Highlights */}
        <motion.div variants={staggerItem}>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-bold text-foreground">{t("fanCommunity")}</h2>
            <Link href="/community" className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors">
              <span>{t("viewAll")}</span>
              <ChevronIcon className="h-4 w-4" />
            </Link>
          </div>

          <motion.div
            variants={cardPress}
            whileTap="tap"
            className="premium-card rounded-xl p-4"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center overflow-hidden">
                <img 
                  src="https://i.postimg.cc/MZgcQXw3/471807938-10162805171908969-1165344105477722477-n-1.jpg"
                  alt="Lotfi"
                  className="w-8 h-8 object-cover rounded-full"
                />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-foreground">Lotfi Baccouche</p>
                <p className="text-[10px] text-muted-foreground">2h ago</p>
              </div>
            </div>
            
            <div className="relative mb-3 rounded-lg overflow-hidden h-32">
              <img 
                src="https://i.postimg.cc/nhcxzXpP/background4.jpg" 
                alt="Post" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <p className="absolute bottom-2 left-2 right-2 text-xs text-foreground font-medium">
                Can't wait for tonight's match! The team is in great form
              </p>
            </div>
            
            <div className="flex items-center gap-4 text-muted-foreground">
              <button className="flex items-center gap-1.5 text-[10px] hover:text-foreground transition-colors">
                <ThumbsUp className="h-4 w-4" />
                <span>234</span>
              </button>
              <button className="flex items-center gap-1.5 text-[10px] hover:text-foreground transition-colors">
                <MessageCircle className="h-4 w-4" />
                <span>45</span>
              </button>
            </div>
          </motion.div>

          {/* Fans Online Card */}
          <Link href="/community">
            <motion.div
              variants={cardPress}
              whileTap="tap"
              className="premium-card rounded-xl p-4 mt-3"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-muted">
                  <Users className="h-6 w-6 text-[#C1070A]" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-foreground">15,234 {t("fansOnline")}</p>
                  <p className="text-[10px] text-muted-foreground">Join the discussion</p>
                </div>
                <ChevronIcon className="h-5 w-5 text-muted-foreground" />
              </div>
            </motion.div>
          </Link>
        </motion.div>

        {/* League Standings */}
        <motion.div variants={staggerItem}>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-bold text-foreground">Classement</h2>
            <Link href="/club" className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors">
              <span>{t("viewAll")}</span>
              <ChevronIcon className="h-4 w-4" />
            </Link>
          </div>
          <Link href="/club">
            <motion.div
              variants={cardPress}
              whileTap="tap"
              className="premium-card rounded-xl p-4"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#C1070A]">
                    <TrendingUp className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="text-[10px] text-muted-foreground uppercase">Position</p>
                    <p className="text-2xl font-bold text-foreground">#2</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-muted-foreground uppercase">Points</p>
                  <p className="text-2xl font-bold text-foreground">45</p>
                </div>
                <div className="flex gap-1">
                  <span className="w-6 h-6 rounded flex items-center justify-center text-[10px] font-bold bg-green-500/20 text-green-400">W</span>
                  <span className="w-6 h-6 rounded flex items-center justify-center text-[10px] font-bold bg-green-500/20 text-green-400">W</span>
                  <span className="w-6 h-6 rounded flex items-center justify-center text-[10px] font-bold bg-muted text-foreground/60">D</span>
                  <span className="w-6 h-6 rounded flex items-center justify-center text-[10px] font-bold bg-green-500/20 text-green-400">W</span>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span>15 matches played</span>
                <span>•</span>
                <span>+2 from last week</span>
              </div>
            </motion.div>
          </Link>
        </motion.div>

        {/* Latest News */}
        <motion.div variants={staggerItem}>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-bold text-foreground">{t("news") || "News"}</h2>
            <Link href="/club?tab=news" className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors">
              <span>{t("viewAll")}</span>
              <ChevronIcon className="h-4 w-4" />
            </Link>
          </div>
          <div className="space-y-3">
            {[
              { id: "1", title: "ESS secures crucial victory against CSS", excerpt: "A dominant performance saw the team claim all three points", image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80", date: "2h ago" },
              { id: "2", title: "New signing arrives: Cedrik Gbo joins", excerpt: "The talented midfielder has signed with the club", image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&q=80", date: "5h ago" },
            ].map((news) => (
              <Link key={news.id} href={`/club/news/${news.id}`}>
                <motion.div
                  variants={cardPress}
                  whileTap="tap"
                  className="premium-card rounded-xl overflow-hidden"
                >
                  <div className="flex gap-3">
                    <div className="relative w-24 h-24 flex-shrink-0">
                      <img src={news.image} alt={news.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 p-3">
                      <h3 className="text-sm font-semibold text-foreground mb-1 line-clamp-2">{news.title}</h3>
                      <p className="text-[10px] text-muted-foreground mb-2 line-clamp-1">{news.excerpt}</p>
                      <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        <span>{news.date}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </motion.div>

        {/* Featured Products */}
        <motion.div variants={staggerItem}>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-bold text-foreground">Boutique</h2>
            <Link href="/shop" className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors">
              <span>{t("viewAll")}</span>
              <ChevronIcon className="h-4 w-4" />
            </Link>
          </div>
          <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2">
            {[
              { id: "1", name: "Maillot Home 2024/25", price: 129, image: "https://i.postimg.cc/zvcw4dSG/1.png", badge: "NEW" },
              { id: "2", name: "Training Kit ESS", price: 89, image: "https://i.postimg.cc/pXmJKHRD/2.png" },
              { id: "3", name: "Veste Anthem ESS", price: 159, image: "https://i.postimg.cc/MKnm1SqV/3.png", badge: "PROMO" },
            ].map((product) => (
              <Link key={product.id} href="/shop" className="flex-shrink-0 w-[160px]">
                <motion.div
                  variants={cardPress}
                  whileTap="tap"
                  className="premium-card rounded-xl overflow-hidden"
                >
                  <div className="relative aspect-square bg-muted">
                    <img src={product.image} alt={product.name} className="w-full h-full object-contain p-2" />
                    {product.badge && (
                      <div className="absolute top-2 right-2 px-1.5 py-0.5 rounded text-[8px] font-bold bg-[#C1070A] text-white">
                        {product.badge}
                      </div>
                    )}
                  </div>
                  <div className="p-3">
                    <h4 className="text-xs font-semibold text-foreground mb-1 line-clamp-2">{product.name}</h4>
                    <p className="text-sm font-bold text-[#C1070A]">{product.price} DNT</p>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </motion.div>

        {/* Featured Games */}
        <motion.div variants={staggerItem}>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-bold text-foreground">Jeux</h2>
            <Link href="/game-room" className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors">
              <span>{t("viewAll")}</span>
              <ChevronIcon className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { id: "quiz", title: "Quiz ESS", icon: Brain, plays: "15K", href: "/game-room/quiz" },
              { id: "bohasurf", title: "BohaSurf", icon: Waves, plays: "8K", href: "/game-room" },
            ].map((game) => {
              const Icon = game.icon
              return (
                <Link key={game.id} href={game.href}>
                  <motion.div
                    variants={cardPress}
                    whileTap="tap"
                    className="premium-card rounded-xl p-4 relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-[#C1070A] opacity-10" />
                    <div className="relative">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#C1070A]">
                          <Icon className="h-5 w-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-sm font-bold text-foreground">{game.title}</h4>
                          <p className="text-[10px] text-muted-foreground">{game.plays} plays</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              )
            })}
          </div>
        </motion.div>

        {/* Today's Moment */}
        <motion.div variants={staggerItem}>
          <Link href="/museum">
            <motion.div
              variants={cardPress}
              whileTap="tap"
              className="premium-card rounded-xl p-5 relative overflow-hidden"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#C1070A]/20">
                  <Trophy className="h-7 w-7 text-[#C1070A]" />
                </div>
                <div className="flex-1">
                  <p className="text-[10px] text-muted-foreground uppercase tracking-wider mb-1">Today's Moment</p>
                  <h3 className="text-base font-bold text-foreground mb-1">{t("clubHistory")}</h3>
                  <p className="text-xs text-muted-foreground">
                    Discover our legendary achievements since 1925
                  </p>
                </div>
                <ChevronIcon className="h-5 w-5 text-white/30 shrink-0" />
              </div>
            </motion.div>
          </Link>
        </motion.div>
      </motion.div>

      <BottomNav />
    </div>
  )
}

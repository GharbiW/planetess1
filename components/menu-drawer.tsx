"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, Radio, Calendar, Video, Users, Trophy, ShoppingBag, Crown, Bot, MapPin, User, Zap, UsersRound, Dribbble, CircleDot, Target, Home, Landmark, Car, Vote, Gamepad2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { useLanguage } from "@/lib/language-context"

type SportSection = "football" | "handball" | "basketball" | "volleyball"

export function MenuDrawer() {
  const { t, direction } = useLanguage()
  const [activeSport, setActiveSport] = useState<SportSection>("football")
  const [open, setOpen] = useState(false)

  const sportSections = [
    { id: "football" as SportSection, icon: Dribbble, labelKey: "football", color: "bg-primary" },
    { id: "handball" as SportSection, icon: CircleDot, labelKey: "handball", color: "bg-orange-500" },
    { id: "basketball" as SportSection, icon: Target, labelKey: "basketball", color: "bg-amber-500" },
    { id: "volleyball" as SportSection, icon: CircleDot, labelKey: "volleyball", color: "bg-blue-500" },
  ]

  const allPages = [
    { href: "/home", icon: Home, labelKey: "home", color: "bg-blue-500" },
    { href: "/tv", icon: Radio, labelKey: "live", color: "bg-red-500", isLive: true },
    { href: "/challenges", icon: Zap, labelKey: "dailyChallenges", color: "bg-amber-500", badge: "NEW" },
    { href: "/game-room", icon: Gamepad2, labelKey: "gameRoom", color: "bg-indigo-500", badge: "NEW" },
    { href: "/museum", icon: Landmark, labelKey: "museum", color: "bg-orange-500" },
    { href: `/squad?sport=${activeSport}`, icon: UsersRound, labelKey: "squad", color: "bg-emerald-500" },
    { href: `/matches-center?sport=${activeSport}`, icon: Calendar, labelKey: "matches", color: "bg-violet-500" },
    { href: "/go-stadium", icon: Car, labelKey: "goToStadium", color: "bg-teal-500", badge: "NEW" },
    { href: "/mercato", icon: Vote, labelKey: "mercatoVote", color: "bg-purple-500", badge: "NEW" },
    { href: "/community", icon: Users, labelKey: "fanCommunity", color: "bg-cyan-500" },
    { href: "/club", icon: Trophy, labelKey: "clubHistory", color: "bg-yellow-500" },
    { href: "/shop", icon: ShoppingBag, labelKey: "shopTickets", color: "bg-green-500" },
    { href: "/assistant", icon: Bot, labelKey: "aiAssistant", color: "bg-purple-500", badge: "AI" },
    { href: "/stadium", icon: MapPin, labelKey: "stadiumMode", color: "bg-indigo-500" },
    { href: "/profile", icon: User, labelKey: "profile", color: "bg-slate-500" },
  ]

  return (
    <Sheet open={open} onOpenChange={setOpen} modal={true}>
      <SheetTrigger asChild>
        <Button 
          size="icon" 
          variant="ghost" 
          className="h-10 w-10 rounded-xl hover:bg-primary/10"
        >
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent 
        side={direction === "rtl" ? "left" : "right"} 
        className="w-full sm:max-w-md overflow-y-auto p-0 z-[100]"
        onPointerDownOutside={(e) => {
          // Close when clicking outside
          setOpen(false)
        }}
        onEscapeKeyDown={() => setOpen(false)}
      >
        <SheetHeader className="p-4 pb-0">
          <SheetTitle className="text-xl font-bold">{t("menu")}</SheetTitle>
        </SheetHeader>

        <div className="p-4 space-y-6">
          {/* Sport Section Selector */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
              {t("sportsSection")}
            </p>
            <div className="flex gap-2 flex-wrap">
              {sportSections.map((sport) => {
                const Icon = sport.icon
                const isActive = activeSport === sport.id
                return (
                  <button
                    key={sport.id}
                    onClick={() => setActiveSport(sport.id)}
                    className={`flex items-center gap-2 rounded-xl px-3 py-2 transition-all duration-300 ${
                      isActive
                        ? `${sport.color} text-white shadow-md`
                        : "bg-secondary/80 text-foreground hover:bg-secondary"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="text-sm font-semibold">{t(sport.labelKey)}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* All Pages */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
              {t("allTools")}
            </p>
            <div className="grid grid-cols-2 gap-3">
              {allPages.map((page) => {
                const Icon = page.icon
                return (
                  <Link 
                    key={page.href} 
                    href={page.href} 
                    onClick={() => {
                      setOpen(false)
                    }}
                    className="block"
                  >
                    <Card className="interactive-card relative h-28 overflow-hidden border-0 p-3 shadow-sm hover:shadow-lg hover:scale-[1.02] transition-all duration-300 cursor-pointer group">
                      <div className={`absolute -end-6 -top-6 h-20 w-20 rounded-full ${page.color} opacity-10 group-hover:opacity-20 transition-opacity`} />
                      <div className="relative h-full flex flex-col justify-between">
                        <div className="flex items-start justify-between">
                          <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${page.color} shadow-md group-hover:shadow-lg group-hover:scale-110 transition-all duration-300`}>
                            <Icon className="h-5 w-5 text-white" />
                          </div>
                          {page.badge && (
                            <Badge variant="secondary" className="text-[9px] px-1.5 py-0 rounded-md h-5 animate-pulse">
                              {page.badge}
                            </Badge>
                          )}
                          {page.isLive && (
                            <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse-live" />
                          )}
                        </div>
                        <h3 className="font-semibold text-xs leading-tight group-hover:text-primary transition-colors">{t(page.labelKey)}</h3>
                      </div>
                    </Card>
                  </Link>
                )
              })}
            </div>
          </div>

          {/* Premium CTA */}
          <div className="pb-4">
            <Link href="/subscription" onClick={() => setOpen(false)}>
              <Card className="interactive-card relative overflow-hidden border-0 premium-gradient p-4 text-white shadow-xl hover:scale-[1.02] transition-transform cursor-pointer">
                <div className="absolute -end-8 -top-8 h-32 w-32 rounded-full bg-white/10" />
                <div className="relative">
                  <div className="flex items-center gap-2 mb-2">
                    <Crown className="h-5 w-5" />
                    <Badge className="bg-white/20 text-white border-0 text-xs">{t("premium")}</Badge>
                  </div>
                  <h3 className="text-base font-bold mb-1">{t("unlockEverything")}</h3>
                  <p className="text-xs opacity-90 mb-3">{t("getExclusiveAccess")}</p>
                  <Button className="w-full rounded-xl bg-white text-primary hover:bg-white/90 shadow-lg font-semibold text-sm h-9" onClick={(e) => e.stopPropagation()}>
                    {t("subscribe")}
                  </Button>
                </div>
              </Card>
            </Link>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}


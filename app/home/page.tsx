"use client"

import { ChevronLeft, ChevronRight, Play, TrendingUp, Users, Star, Clock, MapPin, Video, MessageCircle, ThumbsUp, Trophy, Calendar, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { BottomNav } from "@/components/bottom-nav"
import { useLanguage } from "@/lib/language-context"
import { LanguageSelector } from "@/components/language-selector"
import { MenuDrawer } from "@/components/menu-drawer"
import Link from "next/link"

export default function HomePage() {
  const { t, direction } = useLanguage()
  const ChevronIcon = direction === "rtl" ? ChevronLeft : ChevronRight

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-secondary/30 pb-24">
      {/* Header */}
      <header className="sticky top-0 z-50 glass border-b border-border/50">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary shadow-lg shadow-primary/25">
                <Star className="h-5 w-5 text-primary-foreground fill-primary-foreground" />
              </div>
            </div>
            <div>
              <h1 className="text-base font-bold tracking-tight">{t("etoileDuSahel")}</h1>
              <p className="text-xs text-muted-foreground">{t("officialApp")}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <LanguageSelector />
            <MenuDrawer />
          </div>
        </div>
      </header>

      <div className="space-y-6 p-4">
        {/* Next Match - Hero Section */}
        <Card className="animate-slide-up overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-300 group">
          <div className="relative bg-gradient-to-br from-primary/10 via-primary/5 to-transparent p-5">
            {/* Background Image */}
            <div className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity">
              <img 
                src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80" 
                alt="Stadium" 
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="absolute top-4 end-4 z-10">
              <Badge className="bg-primary/20 text-primary border-0 backdrop-blur-sm animate-pulse">
                {t("nextMatch")}
              </Badge>
            </div>
            
            <div className="relative mt-6 flex items-center justify-between">
              <div className="flex flex-col items-center gap-3">
                <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-primary shadow-xl shadow-primary/25 group-hover:scale-110 transition-transform duration-300 overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1566577134770-3d85bb3a9cc4?w=200&q=80" 
                    alt="Team Logo" 
                    className="w-full h-full object-cover opacity-30"
                  />
                  <Star className="absolute h-10 w-10 text-primary-foreground fill-primary-foreground z-10" />
                </div>
                <span className="text-center text-sm font-bold max-w-[80px]">{t("etoileDuSahel")}</span>
              </div>

              <div className="flex flex-col items-center gap-2">
                <div className="rounded-2xl bg-background/80 backdrop-blur-sm px-6 py-3 shadow-md group-hover:scale-105 transition-transform">
                  <span className="text-3xl font-bold">VS</span>
                </div>
                <div className="flex items-center gap-1.5 text-primary">
                  <Clock className="h-3.5 w-3.5 animate-pulse" />
                  <span className="text-xs font-semibold">2h 15m</span>
                </div>
              </div>

              <div className="flex flex-col items-center gap-3">
                <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-muted shadow-lg group-hover:scale-110 transition-transform duration-300 overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=200&q=80" 
                    alt="Opponent Logo" 
                    className="w-full h-full object-cover opacity-20"
                  />
                  <span className="absolute text-3xl font-bold text-muted-foreground z-10">CA</span>
                </div>
                <span className="text-center text-sm font-bold max-w-[80px]">Club Africain</span>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" />
                  <span>15 Jan 2026</span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4" />
                  <span>20:00</span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-1.5">
                  <MapPin className="h-4 w-4" />
                  <span>Stade Olympique</span>
                </div>
              </div>
              
              <Button className="w-full rounded-xl shadow-lg h-11 hover:scale-[1.02] active:scale-[0.98] transition-transform duration-200" size="lg">
                <Play className="h-4 w-4 me-2 fill-current" />
                {t("watchNow")}
              </Button>
            </div>
          </div>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-3 animate-slide-up stagger-1">
          <Card className="interactive-card group p-4 border-0 shadow-sm hover:shadow-md hover:scale-105 transition-all duration-300 text-center cursor-pointer">
            <div className="relative mb-2 h-12 flex items-center justify-center">
              <img 
                src="https://images.unsplash.com/photo-1551958219-acbc608c6377?w=200&q=80" 
                alt="Stats" 
                className="absolute inset-0 w-full h-full object-cover rounded-lg opacity-10 group-hover:opacity-20 transition-opacity"
              />
              <div className="relative flex items-center justify-center gap-1 text-2xl font-bold text-emerald-500">
                <TrendingUp className="h-5 w-5 group-hover:scale-110 transition-transform" />
                <span>3</span>
              </div>
            </div>
            <p className="text-[10px] text-muted-foreground uppercase tracking-wide">{t("leaguePosition")}</p>
          </Card>
          <Card className="interactive-card group p-4 border-0 shadow-sm hover:shadow-md hover:scale-105 transition-all duration-300 text-center cursor-pointer">
            <div className="relative mb-2 h-12 flex items-center justify-center">
              <img 
                src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=200&q=80" 
                alt="Games" 
                className="absolute inset-0 w-full h-full object-cover rounded-lg opacity-10 group-hover:opacity-20 transition-opacity"
              />
              <p className="relative text-2xl font-bold group-hover:scale-110 transition-transform">W-W-D</p>
            </div>
            <p className="text-[10px] text-muted-foreground uppercase tracking-wide">{t("lastGames")}</p>
          </Card>
          <Card className="interactive-card group p-4 border-0 shadow-sm hover:shadow-md hover:scale-105 transition-all duration-300 text-center cursor-pointer">
            <div className="relative mb-2 h-12 flex items-center justify-center">
              <img 
                src="https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=200&q=80" 
                alt="Goals" 
                className="absolute inset-0 w-full h-full object-cover rounded-lg opacity-10 group-hover:opacity-20 transition-opacity"
              />
              <p className="relative text-2xl font-bold text-primary group-hover:scale-110 transition-transform">24</p>
            </div>
            <p className="text-[10px] text-muted-foreground uppercase tracking-wide">{t("goalsScored")}</p>
          </Card>
        </div>

        {/* Latest News/Videos */}
        <div className="animate-slide-up stagger-2">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-base font-bold">{t("exclusiveContent")}</h3>
            <Link href="/tv">
              <Button variant="ghost" size="sm" className="text-primary h-8">
                {t("viewAll")}
                <ChevronIcon className="ms-1 h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="space-y-3">
            <Link href="/tv">
              <Card className="interactive-card overflow-hidden border-0 shadow-sm hover:shadow-lg hover:scale-[1.02] transition-all duration-300 group cursor-pointer">
                <div className="relative h-48 bg-gradient-to-br from-secondary to-muted overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80"
                    alt="Training session"
                    className="absolute inset-0 h-full w-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent group-hover:from-black/80 transition-colors" />
                  <Badge className="absolute top-3 start-3 bg-red-500 border-0 shadow-lg animate-pulse z-10">
                    <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse me-1.5" />
                    {t("liveNow")}
                  </Badge>
                  <div className="absolute bottom-3 start-3 end-3 z-10">
                    <h4 className="font-bold text-white text-sm mb-1 group-hover:underline">{t("behindTheScenes")}</h4>
                    <p className="text-xs text-white/80">Training session highlights</p>
                  </div>
                </div>
              </Card>
            </Link>

            <div className="grid grid-cols-2 gap-3">
              <Link href="/tv">
                <Card className="interactive-card overflow-hidden border-0 shadow-sm hover:shadow-lg hover:scale-105 transition-all duration-300 group cursor-pointer">
                  <div className="relative h-28 bg-gradient-to-br from-primary/20 to-primary/5 overflow-hidden">
                    <img 
                      src="https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&q=80" 
                      alt="Match Highlights" 
                      className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:opacity-40 group-hover:scale-110 transition-all duration-500"
                    />
                    <div className="absolute inset-0 flex items-center justify-center z-10">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary shadow-lg group-hover:scale-110 group-hover:shadow-xl transition-all duration-300">
                        <Video className="h-6 w-6 text-white" />
                      </div>
                    </div>
                  </div>
                  <div className="p-3">
                    <h4 className="font-semibold text-xs leading-tight group-hover:text-primary transition-colors">Match Highlights</h4>
                    <p className="text-[10px] text-muted-foreground mt-1">ESS vs ST</p>
                  </div>
                </Card>
              </Link>

              <Link href="/tv">
                <Card className="interactive-card overflow-hidden border-0 shadow-sm hover:shadow-lg hover:scale-105 transition-all duration-300 group cursor-pointer">
                  <div className="relative h-28 bg-gradient-to-br from-amber-500/20 to-amber-500/5 overflow-hidden">
                    <img 
                      src="https://images.unsplash.com/photo-1551958219-acbc608c6377?w=400&q=80" 
                      alt="Podcast" 
                      className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:opacity-40 group-hover:scale-110 transition-all duration-500"
                    />
                    <div className="absolute inset-0 flex items-center justify-center z-10">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-500 shadow-lg group-hover:scale-110 group-hover:shadow-xl transition-all duration-300">
                        <Play className="h-6 w-6 text-white fill-white" />
                      </div>
                    </div>
                  </div>
                  <div className="p-3">
                    <h4 className="font-semibold text-xs leading-tight group-hover:text-amber-600 transition-colors">{t("podcast")}</h4>
                    <p className="text-[10px] text-muted-foreground mt-1">Episode 12</p>
                  </div>
                </Card>
              </Link>
            </div>
          </div>
        </div>

        {/* Community Activity */}
        <div className="animate-slide-up stagger-3">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-base font-bold">{t("fanCommunity")}</h3>
            <Link href="/community">
              <Button variant="ghost" size="sm" className="text-primary h-8">
                {t("viewAll")}
                <ChevronIcon className="ms-1 h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="space-y-3">
            <Card className="interactive-card p-4 border-0 shadow-sm hover:shadow-md hover:scale-[1.02] transition-all duration-300 group cursor-pointer">
              <div className="flex items-center gap-3 mb-3">
                <Avatar className="h-10 w-10 ring-2 ring-primary/20 group-hover:ring-primary/40 transition-all">
                  <AvatarImage src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80" />
                  <AvatarFallback>AM</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="font-semibold text-sm group-hover:text-primary transition-colors">Ahmed Mansour</p>
                  <p className="text-xs text-muted-foreground">2h ago</p>
                </div>
              </div>
              <div className="relative mb-3 rounded-lg overflow-hidden h-32">
                <img 
                  src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600&q=80" 
                  alt="Post" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <p className="absolute bottom-2 left-2 right-2 text-sm text-white font-medium">
                  Can't wait for tonight's match! The team is in great form 🔥⭐
                </p>
              </div>
              <div className="flex items-center gap-4 text-muted-foreground">
                <button className="flex items-center gap-1.5 text-xs hover:text-primary hover:scale-110 transition-all duration-200 active:scale-95">
                  <ThumbsUp className="h-4 w-4" />
                  <span>234</span>
                </button>
                <button className="flex items-center gap-1.5 text-xs hover:text-primary hover:scale-110 transition-all duration-200 active:scale-95">
                  <MessageCircle className="h-4 w-4" />
                  <span>45</span>
                </button>
              </div>
            </Card>

            <Link href="/community">
              <Card className="interactive-card p-4 border-0 shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-sm">15,234 {t("fansOnline")}</p>
                    <p className="text-xs text-muted-foreground">Join the discussion</p>
                  </div>
                  <ChevronIcon className="h-5 w-5 text-muted-foreground" />
                </div>
              </Card>
            </Link>
          </div>
        </div>

        {/* Club Achievement */}
        <div className="animate-slide-up stagger-4">
          <Link href="/club">
            <Card className="interactive-card relative overflow-hidden border-0 p-5 shadow-lg">
              <div className="absolute -end-8 -top-8 h-32 w-32 rounded-full bg-yellow-500/10" />
              <div className="relative flex items-start gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-yellow-400 to-amber-500 shadow-lg">
                  <Trophy className="h-7 w-7 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold mb-1">{t("clubHistory")}</h3>
                  <p className="text-sm text-muted-foreground mb-2">
                    Discover our legendary achievements since 1925
                  </p>
                  <div className="flex items-center gap-2 text-primary text-sm font-semibold">
                    <span>Explore history</span>
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
              </div>
            </Card>
          </Link>
        </div>
      </div>

      <BottomNav />
    </div>
  )
}

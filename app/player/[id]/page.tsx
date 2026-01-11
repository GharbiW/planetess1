"use client"

import { useSearchParams, useParams } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BottomNav } from "@/components/bottom-nav"
import { PageHeader } from "@/components/page-header"
import { useLanguage } from "@/lib/language-context"
import { Star, Calendar, TrendingUp, Trophy, Target, Zap, Timer, FileText } from "lucide-react"
import { useState } from "react"

export default function PlayerProfilePage() {
  const { t, direction } = useLanguage()
  const params = useParams()
  const searchParams = useSearchParams()
  const sport = searchParams.get("sport") || "football"
  const [activeStatTab, setActiveStatTab] = useState<"season" | "career">("season")

  // Mock player data - in real app would fetch based on params.id
  const player = {
    id: params.id,
    name: "Yassine Khenissi",
    number: 9,
    position: "forward",
    nationality: "Tunisia",
    flag: "🇹🇳",
    age: 30,
    dateOfBirth: "March 12, 1994",
    height: "182cm",
    weight: "78kg",
    foot: "Right",
    marketValue: "€2M",
    highestValue: "€2.5M",
    contract: "June 2025",
    joinedClub: "2019",
    image: "/placeholder.svg?height=200&width=200",
    stats: {
      season: {
        appearances: 18,
        goals: 12,
        assists: 5,
        minutesPlayed: 1420,
        yellowCards: 3,
        redCards: 0,
        passAccuracy: 82,
        shotsOnTarget: 28,
        conversionRate: 43,
      },
      career: {
        appearances: 245,
        goals: 98,
        assists: 42,
        minutesPlayed: 18500,
        yellowCards: 34,
        redCards: 2,
        passAccuracy: 79,
        shotsOnTarget: 312,
        conversionRate: 31,
      },
    },
    trophies: [
      { name: "Tunisian League", year: "2023", icon: Trophy },
      { name: "Tunisian Cup", year: "2022", icon: Trophy },
      { name: "CAF Confederation Cup", year: "2021", icon: Star },
    ],
    recentForm: ["G", "G", "A", "G", "-", "G", "A"],
  }

  const statCards = [
    { label: "appearances", value: player.stats[activeStatTab].appearances, icon: Calendar, color: "text-primary" },
    { label: "goals", value: player.stats[activeStatTab].goals, icon: Target, color: "text-emerald-500" },
    { label: "assists", value: player.stats[activeStatTab].assists, icon: Zap, color: "text-amber-500" },
    {
      label: "minutesPlayed",
      value: player.stats[activeStatTab].minutesPlayed.toLocaleString(),
      icon: Timer,
      color: "text-violet-500",
    },
  ]

  const detailedStats = [
    { label: "passAccuracy", value: `${player.stats[activeStatTab].passAccuracy}%` },
    { label: "yellowCards", value: player.stats[activeStatTab].yellowCards },
    { label: "redCards", value: player.stats[activeStatTab].redCards },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/30 pb-24">
      <PageHeader title={t("playerProfile")} showBack />

      {/* Player Header */}
      <div className="relative mx-4 mt-4 animate-slide-up">
        <Card className="overflow-hidden border-0 shadow-xl">
          <div className="premium-gradient p-6 text-white">
            <div className="flex items-start gap-4">
              <div className="relative">
                <img
                  src={player.image || "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&q=80"}
                  alt={player.name}
                  className="h-24 w-24 rounded-2xl object-cover border-4 border-white/20"
                />
                <div className="absolute -bottom-2 -end-2 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-lg font-bold text-primary shadow-lg">
                  {player.number}
                </div>
              </div>
              <div className="flex-1">
                <h1 className="text-xl font-bold">{player.name}</h1>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-lg">{player.flag}</span>
                  <span className="text-sm opacity-90">{player.nationality}</span>
                </div>
                <Badge className="mt-2 bg-white/20 border-0">{t(player.position)}</Badge>
              </div>
            </div>

            {/* Market Value */}
            <div className="mt-4 flex items-center justify-between rounded-xl bg-white/10 p-3">
              <div>
                <p className="text-xs opacity-70">{t("marketValue")}</p>
                <p className="text-2xl font-bold">{player.marketValue}</p>
              </div>
              <div className="text-end">
                <p className="text-xs opacity-70">Peak: {player.highestValue}</p>
                <div className="flex items-center gap-1 text-emerald-300">
                  <TrendingUp className="h-4 w-4" />
                  <span className="text-sm font-semibold">+15%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Player Info */}
          <div className="grid grid-cols-4 divide-x divide-border border-t border-border">
            <div className="p-3 text-center">
              <p className="text-lg font-bold">{player.age}</p>
              <p className="text-[10px] text-muted-foreground uppercase">{t("age")}</p>
            </div>
            <div className="p-3 text-center">
              <p className="text-lg font-bold">{player.height}</p>
              <p className="text-[10px] text-muted-foreground uppercase">{t("height")}</p>
            </div>
            <div className="p-3 text-center">
              <p className="text-lg font-bold">{player.weight}</p>
              <p className="text-[10px] text-muted-foreground uppercase">{t("weight")}</p>
            </div>
            <div className="p-3 text-center">
              <p className="text-lg font-bold">{player.foot}</p>
              <p className="text-[10px] text-muted-foreground uppercase">Foot</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Contract Info */}
      <div className="mx-4 mt-4 animate-slide-up stagger-1">
        <Card className="flex items-center gap-4 p-4 border-0 shadow-sm">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
            <FileText className="h-6 w-6 text-primary" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-bold">{t("contractUntil")}</p>
            <p className="text-xs text-muted-foreground">{player.contract}</p>
          </div>
          <div className="text-end">
            <p className="text-xs text-muted-foreground">Joined</p>
            <p className="text-sm font-semibold">{player.joinedClub}</p>
          </div>
        </Card>
      </div>

      {/* Recent Form */}
      <div className="mx-4 mt-4 animate-slide-up stagger-2">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">{t("form")}</h3>
        <Card className="p-4 border-0 shadow-sm">
          <div className="flex justify-between">
            {player.recentForm.map((form, index) => (
              <div
                key={index}
                className={`flex h-10 w-10 items-center justify-center rounded-xl text-sm font-bold ${
                  form === "G"
                    ? "bg-emerald-100 text-emerald-600"
                    : form === "A"
                      ? "bg-amber-100 text-amber-600"
                      : "bg-secondary text-muted-foreground"
                }`}
              >
                {form}
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2 text-[10px] text-muted-foreground">
            <span>{t("goals")}</span>
            <span>{t("assists")}</span>
          </div>
        </Card>
      </div>

      {/* Statistics */}
      <div className="mx-4 mt-6 animate-slide-up stagger-3">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{t("statistics")}</h3>
          <div className="flex gap-1 rounded-xl bg-secondary p-1">
            <button
              onClick={() => setActiveStatTab("season")}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                activeStatTab === "season" ? "bg-white shadow-sm" : ""
              }`}
            >
              2024/25
            </button>
            <button
              onClick={() => setActiveStatTab("career")}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                activeStatTab === "career" ? "bg-white shadow-sm" : ""
              }`}
            >
              Career
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {statCards.map((stat) => {
            const Icon = stat.icon
            return (
              <Card key={stat.label} className="p-4 border-0 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary">
                    <Icon className={`h-5 w-5 ${stat.color}`} />
                  </div>
                  <div>
                    <p className="text-xl font-bold">{stat.value}</p>
                    <p className="text-[10px] text-muted-foreground uppercase">{t(stat.label)}</p>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>

        {/* Detailed Stats */}
        <Card className="mt-3 p-4 border-0 shadow-sm">
          <div className="space-y-3">
            {detailedStats.map((stat) => (
              <div key={stat.label} className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">{t(stat.label)}</span>
                <span className="text-sm font-bold">{stat.value}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Trophies */}
      <div className="mx-4 mt-6 animate-slide-up stagger-4">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
          {t("clubHistory")}
        </h3>
        <div className="space-y-2">
          {player.trophies.map((trophy, index) => {
            const Icon = trophy.icon
            return (
              <Card key={index} className="flex items-center gap-3 p-3 border-0 shadow-sm">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100">
                  <Icon className="h-5 w-5 text-amber-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold">{trophy.name}</p>
                </div>
                <Badge variant="secondary" className="rounded-lg">
                  {trophy.year}
                </Badge>
              </Card>
            )
          })}
        </div>
      </div>

      <BottomNav />
    </div>
  )
}

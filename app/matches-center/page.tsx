"use client"

import { useState } from "react"
import { useSearchParams } from "next/navigation"
import Image from "next/image"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BottomNav } from "@/components/bottom-nav"
import { PageHeader } from "@/components/page-header"
import { useLanguage } from "@/lib/language-context"
import { ChevronLeft, ChevronRight, Star, MapPin, Dribbble, CircleDot, Target } from "lucide-react"

type SportSection = "football" | "handball" | "basketball" | "volleyball"
type MatchTab = "upcoming" | "results" | "standings"

const sportIcons = {
  football: Dribbble,
  handball: CircleDot,
  basketball: Target,
  volleyball: CircleDot,
}

const sportColors: Record<SportSection, string> = {
  football: "bg-primary",
  handball: "bg-orange-500",
  basketball: "bg-amber-500",
  volleyball: "bg-blue-500",
}

const mockMatches = {
  football: {
    upcoming: [
      {
        id: 1,
        date: "Jan 15, 2025",
        time: "20:00",
        home: "ESS",
        away: "CA",
        competition: "Ligue 1",
        venue: "Stade Olympique de Sousse",
      },
      {
        id: 2,
        date: "Jan 22, 2025",
        time: "18:00",
        home: "EST",
        away: "ESS",
        competition: "Ligue 1",
        venue: "Stade de Radès",
      },
      {
        id: 3,
        date: "Jan 29, 2025",
        time: "20:00",
        home: "ESS",
        away: "CSS",
        competition: "Coupe de Tunisie",
        venue: "Stade Olympique de Sousse",
      },
    ],
    results: [
      {
        id: 4,
        date: "Jan 8, 2025",
        home: "ESS",
        away: "USM",
        homeScore: 2,
        awayScore: 1,
        competition: "Ligue 1",
        scorers: ["Khenissi 23'", "Elhouni 67'"],
      },
      {
        id: 5,
        date: "Jan 1, 2025",
        home: "ST",
        away: "ESS",
        homeScore: 0,
        awayScore: 3,
        competition: "Ligue 1",
        scorers: ["Khenissi 12'", "Badri 45'", "Chaouat 78'"],
      },
      {
        id: 6,
        date: "Dec 25, 2024",
        home: "ESS",
        away: "ASS",
        homeScore: 1,
        awayScore: 1,
        competition: "Ligue 1",
        scorers: ["Khenissi 55'"],
      },
    ],
    standings: [
      {
        pos: 1,
        team: "Espérance ST",
        p: 15,
        w: 11,
        d: 3,
        l: 1,
        gf: 28,
        ga: 8,
        gd: 20,
        pts: 36,
        form: ["W", "W", "D", "W", "W"],
      },
      {
        pos: 2,
        team: "Club Africain",
        p: 15,
        w: 10,
        d: 3,
        l: 2,
        gf: 25,
        ga: 10,
        gd: 15,
        pts: 33,
        form: ["W", "L", "W", "W", "D"],
      },
      {
        pos: 3,
        team: "Étoile du Sahel",
        p: 15,
        w: 9,
        d: 4,
        l: 2,
        gf: 22,
        ga: 9,
        gd: 13,
        pts: 31,
        form: ["W", "W", "D", "W", "L"],
        isESS: true,
      },
      {
        pos: 4,
        team: "CS Sfaxien",
        p: 15,
        w: 8,
        d: 4,
        l: 3,
        gf: 20,
        ga: 12,
        gd: 8,
        pts: 28,
        form: ["D", "W", "L", "W", "W"],
      },
      {
        pos: 5,
        team: "US Monastir",
        p: 15,
        w: 7,
        d: 5,
        l: 3,
        gf: 18,
        ga: 11,
        gd: 7,
        pts: 26,
        form: ["L", "D", "W", "D", "W"],
      },
    ],
  },
  handball: {
    upcoming: [
      {
        id: 1,
        date: "Jan 16, 2025",
        time: "19:00",
        home: "ESS",
        away: "EST",
        competition: "Nationale A",
        venue: "Salle Tahar Sfar",
      },
    ],
    results: [
      {
        id: 2,
        date: "Jan 9, 2025",
        home: "CA",
        away: "ESS",
        homeScore: 24,
        awayScore: 28,
        competition: "Nationale A",
        scorers: [],
      },
    ],
    standings: [
      {
        pos: 1,
        team: "Étoile du Sahel",
        p: 12,
        w: 10,
        d: 1,
        l: 1,
        gf: 320,
        ga: 260,
        gd: 60,
        pts: 21,
        form: ["W", "W", "W", "D", "W"],
        isESS: true,
      },
      {
        pos: 2,
        team: "Espérance ST",
        p: 12,
        w: 9,
        d: 1,
        l: 2,
        gf: 305,
        ga: 265,
        gd: 40,
        pts: 19,
        form: ["W", "L", "W", "W", "W"],
      },
    ],
  },
  basketball: {
    upcoming: [
      {
        id: 1,
        date: "Jan 17, 2025",
        time: "20:30",
        home: "ESS",
        away: "USM",
        competition: "Division 1",
        venue: "Salle Tahar Sfar",
      },
    ],
    results: [
      {
        id: 2,
        date: "Jan 10, 2025",
        home: "ESS",
        away: "ST",
        homeScore: 85,
        awayScore: 72,
        competition: "Division 1",
        scorers: [],
      },
    ],
    standings: [
      {
        pos: 1,
        team: "US Monastir",
        p: 10,
        w: 9,
        d: 0,
        l: 1,
        gf: 820,
        ga: 710,
        gd: 110,
        pts: 19,
        form: ["W", "W", "W", "L", "W"],
      },
      {
        pos: 2,
        team: "Étoile du Sahel",
        p: 10,
        w: 8,
        d: 0,
        l: 2,
        gf: 795,
        ga: 725,
        gd: 70,
        pts: 18,
        form: ["W", "W", "L", "W", "W"],
        isESS: true,
      },
    ],
  },
  volleyball: {
    upcoming: [
      {
        id: 1,
        date: "Jan 18, 2025",
        time: "18:00",
        home: "CSS",
        away: "ESS",
        competition: "Division 1",
        venue: "Salle CSS",
      },
    ],
    results: [
      {
        id: 2,
        date: "Jan 11, 2025",
        home: "ESS",
        away: "EST",
        homeScore: 3,
        awayScore: 1,
        competition: "Division 1",
        scorers: [],
      },
    ],
    standings: [
      {
        pos: 1,
        team: "Étoile du Sahel",
        p: 8,
        w: 7,
        d: 0,
        l: 1,
        gf: 22,
        ga: 8,
        gd: 14,
        pts: 22,
        form: ["W", "W", "W", "W", "L"],
        isESS: true,
      },
      {
        pos: 2,
        team: "CS Sfaxien",
        p: 8,
        w: 6,
        d: 0,
        l: 2,
        gf: 20,
        ga: 10,
        gd: 10,
        pts: 20,
        form: ["W", "L", "W", "W", "W"],
      },
    ],
  },
}

export default function MatchesCenterPage() {
  const { t, direction } = useLanguage()
  const searchParams = useSearchParams()
  const sportParam = searchParams.get("sport") as SportSection | null

  const [activeSport, setActiveSport] = useState<SportSection>(sportParam || "football")
  const [activeTab, setActiveTab] = useState<MatchTab>("upcoming")

  const ChevronIcon = direction === "rtl" ? ChevronLeft : ChevronRight
  const matches = mockMatches[activeSport]

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/30 pb-24">
      <PageHeader title={t("matches")} showBack />

      {/* Sport Selector */}
      <div className="mx-4 mt-4 flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {Object.entries(sportIcons).map(([sport, Icon]) => {
          const isActive = activeSport === sport
          return (
            <button
              key={sport}
              onClick={() => setActiveSport(sport as SportSection)}
              className={`flex items-center gap-2 rounded-2xl px-4 py-2.5 transition-all duration-300 whitespace-nowrap ${
                isActive
                  ? `${sportColors[sport as SportSection]} text-foreground shadow-lg`
                  : "bg-secondary/80 text-foreground hover:bg-secondary"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span className="text-sm font-semibold">{t(sport)}</span>
            </button>
          )
        })}
      </div>

      {/* Tabs */}
      <div className="mx-4 mt-4 flex gap-1 rounded-2xl bg-secondary p-1">
        {(["upcoming", "results", "standings"] as MatchTab[]).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 rounded-xl py-2.5 text-xs font-semibold transition-all ${
              activeTab === tab ? "bg-white shadow-sm" : "hover:bg-muted0"
            }`}
          >
            {t(tab)}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {activeTab === "upcoming" && (
          <>
            {matches.upcoming.map((match: any) => (
              <Card key={match.id} className="overflow-hidden border-0 shadow-sm animate-slide-up">
                <div className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <Badge variant="outline" className="rounded-lg text-xs">
                      {match.competition}
                    </Badge>
                    <span className="text-xs text-muted-foreground">{match.date}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex flex-col items-center gap-2 flex-1">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-xl ${match.home === "ESS" ? sportColors[activeSport] : "bg-secondary"}`}
                      >
                        {match.home === "ESS" ? (
                          <Star
                            className={`h-6 w-6 ${match.home === "ESS" ? "text-foreground fill-white" : "text-muted-foreground"}`}
                          />
                        ) : (
                          <span className="text-sm font-bold">{match.home}</span>
                        )}
                      </div>
                      <span className="text-xs font-semibold">
                        {match.home === "ESS" ? t("etoileDuSahel") : match.home}
                      </span>
                    </div>

                    <div className="flex flex-col items-center gap-1 px-4">
                      <span className="text-2xl font-bold">{match.time}</span>
                      <span className="text-[10px] text-muted-foreground uppercase">{t("kickoffIn")}</span>
                    </div>

                    <div className="flex flex-col items-center gap-2 flex-1">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-xl ${match.away === "ESS" ? sportColors[activeSport] : "bg-secondary"}`}
                      >
                        {match.away === "ESS" ? (
                          <Star
                            className={`h-6 w-6 ${match.away === "ESS" ? "text-foreground fill-white" : "text-muted-foreground"}`}
                          />
                        ) : (
                          <span className="text-sm font-bold">{match.away}</span>
                        )}
                      </div>
                      <span className="text-xs font-semibold">
                        {match.away === "ESS" ? t("etoileDuSahel") : match.away}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-center gap-2 mt-4 text-xs text-muted-foreground">
                    <MapPin className="h-3 w-3" />
                    <span>{match.venue}</span>
                  </div>
                </div>
              </Card>
            ))}
          </>
        )}

        {activeTab === "results" && (
          <>
            {matches.results.map((match: any) => {
              const essWon =
                (match.home === "ESS" && match.homeScore > match.awayScore) ||
                (match.away === "ESS" && match.awayScore > match.homeScore)
              const isDraw = match.homeScore === match.awayScore

              return (
                <Card key={match.id} className="overflow-hidden border-0 shadow-sm animate-slide-up">
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <Badge variant="outline" className="rounded-lg text-xs">
                        {match.competition}
                      </Badge>
                      <Badge
                        className={`rounded-lg text-xs border-0 ${
                          essWon
                            ? "bg-emerald-100 text-emerald-600"
                            : isDraw
                              ? "bg-amber-100 text-amber-600"
                              : "bg-red-100 text-red-600"
                        }`}
                      >
                        {essWon ? t("win") : isDraw ? t("draw") : t("loss")}
                      </Badge>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex flex-col items-center gap-2 flex-1">
                        <div
                          className={`relative h-12 w-12 rounded-xl overflow-hidden ${match.home === "ESS" ? "bg-white" : "bg-secondary"}`}
                        >
                          {match.home === "ESS" ? (
                            <Image 
                              src="https://upload.wikimedia.org/wikipedia/fr/thumb/5/52/Blason_%C3%A9toile_du_sahel.svg/1280px-Blason_%C3%A9toile_du_sahel.svg.png"
                              alt="ESS Logo"
                              fill
                              className="object-contain p-1.5"
                            />
                          ) : (
                            <span className="absolute inset-0 flex items-center justify-center text-sm font-bold">{match.home}</span>
                          )}
                        </div>
                        <span className="text-xs font-semibold">{match.home}</span>
                      </div>

                      <div className="flex items-center gap-3 px-4">
                        <span className="text-3xl font-bold">{match.homeScore}</span>
                        <span className="text-lg text-muted-foreground">-</span>
                        <span className="text-3xl font-bold">{match.awayScore}</span>
                      </div>

                      <div className="flex flex-col items-center gap-2 flex-1">
                        <div
                          className={`relative h-12 w-12 rounded-xl overflow-hidden ${match.away === "ESS" ? "bg-white" : "bg-secondary"}`}
                        >
                          {match.away === "ESS" ? (
                            <Image 
                              src="https://upload.wikimedia.org/wikipedia/fr/thumb/5/52/Blason_%C3%A9toile_du_sahel.svg/1280px-Blason_%C3%A9toile_du_sahel.svg.png"
                              alt="ESS Logo"
                              fill
                              className="object-contain p-1.5"
                            />
                          ) : (
                            <span className="absolute inset-0 flex items-center justify-center text-sm font-bold">{match.away}</span>
                          )}
                        </div>
                        <span className="text-xs font-semibold">{match.away}</span>
                      </div>
                    </div>

                    {match.scorers && match.scorers.length > 0 && (
                      <div className="mt-3 pt-3 border-t border-border">
                        <p className="text-xs text-muted-foreground">
                          <span className="font-semibold text-foreground">{t("scorer")}:</span>{" "}
                          {match.scorers.join(", ")}
                        </p>
                      </div>
                    )}

                    <p className="text-[10px] text-muted-foreground text-center mt-2">{match.date}</p>
                  </div>
                </Card>
              )
            })}
          </>
        )}

        {activeTab === "standings" && (
          <Card className="overflow-hidden border-0 shadow-sm animate-slide-up">
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-border bg-secondary/50">
                    <th className="p-3 text-start font-semibold">#</th>
                    <th className="p-3 text-start font-semibold">Team</th>
                    <th className="p-3 text-center font-semibold">{t("played")}</th>
                    <th className="p-3 text-center font-semibold">{t("won")}</th>
                    <th className="p-3 text-center font-semibold">{t("drawn")}</th>
                    <th className="p-3 text-center font-semibold">{t("lost")}</th>
                    <th className="p-3 text-center font-semibold">{t("goalDifference")}</th>
                    <th className="p-3 text-center font-semibold">{t("pts")}</th>
                  </tr>
                </thead>
                <tbody>
                  {matches.standings.map((team: any) => (
                    <tr
                      key={team.pos}
                      className={`border-b border-border last:border-0 ${team.isESS ? "bg-primary/5" : ""}`}
                    >
                      <td className="p-3">
                        <span
                          className={`flex h-6 w-6 items-center justify-center rounded-lg text-xs font-bold ${
                            team.pos === 1
                              ? "bg-amber-100 text-amber-600"
                              : team.pos === 2
                                ? "bg-slate-100 text-slate-600"
                                : team.pos === 3
                                  ? "bg-orange-100 text-orange-600"
                                  : "bg-secondary"
                          }`}
                        >
                          {team.pos}
                        </span>
                      </td>
                      <td className="p-3">
                        <div className="flex items-center gap-2">
                          {team.isESS && <Star className="h-4 w-4 text-primary fill-primary" />}
                          <span className={`font-semibold ${team.isESS ? "text-primary" : ""}`}>
                            {team.isESS ? t("etoileDuSahel") : team.team}
                          </span>
                        </div>
                      </td>
                      <td className="p-3 text-center">{team.p}</td>
                      <td className="p-3 text-center text-emerald-600 font-semibold">{team.w}</td>
                      <td className="p-3 text-center text-amber-600">{team.d}</td>
                      <td className="p-3 text-center text-red-600">{team.l}</td>
                      <td className="p-3 text-center">
                        <span className={team.gd > 0 ? "text-emerald-600" : team.gd < 0 ? "text-red-600" : ""}>
                          {team.gd > 0 ? "+" : ""}
                          {team.gd}
                        </span>
                      </td>
                      <td className="p-3 text-center font-bold">{team.pts}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Form Legend */}
            <div className="p-3 border-t border-border flex items-center justify-center gap-4 text-[10px]">
              <div className="flex items-center gap-1">
                <span className="h-4 w-4 rounded bg-emerald-100 flex items-center justify-center text-emerald-600 font-bold">
                  W
                </span>
                <span>{t("win")}</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="h-4 w-4 rounded bg-amber-100 flex items-center justify-center text-amber-600 font-bold">
                  D
                </span>
                <span>{t("draw")}</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="h-4 w-4 rounded bg-red-100 flex items-center justify-center text-red-600 font-bold">
                  L
                </span>
                <span>{t("loss")}</span>
              </div>
            </div>
          </Card>
        )}
      </div>

      <BottomNav />
    </div>
  )
}

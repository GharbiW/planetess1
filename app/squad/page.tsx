"use client"

import { useState } from "react"
import { useSearchParams } from "next/navigation"
import { Card } from "@/components/ui/card"
import { BottomNav } from "@/components/bottom-nav"
import { PageHeader } from "@/components/page-header"
import { useLanguage } from "@/lib/language-context"
import { ChevronLeft, ChevronRight, ChevronDown, Calendar, CircleDot, Target, Dribbble } from "lucide-react"
import Link from "next/link"

type SportSection = "football" | "handball" | "basketball" | "volleyball"
type ViewTab = "players" | "staff"

const sportIcons = {
  football: Dribbble,
  handball: CircleDot,
  basketball: Target,
  volleyball: CircleDot,
}

const seasons = ["2024/25", "2023/24", "2022/23", "2021/22"]

const mockPlayers = {
  football: {
    goalkeepers: [
      {
        id: 1,
        name: "Moez Ben Cherifia",
        number: 1,
        age: 28,
        nationality: "Tunisia",
        height: "188cm",
        weight: "82kg",
        marketValue: "€800K",
        contract: "2026",
        image: "/goalkeeper-portrait.jpg",
      },
      {
        id: 2,
        name: "Aymen Dahmen",
        number: 16,
        age: 24,
        nationality: "Tunisia",
        height: "185cm",
        weight: "78kg",
        marketValue: "€600K",
        contract: "2025",
        image: "/goalkeeper-portrait-2.jpg",
      },
    ],
    defenders: [
      {
        id: 3,
        name: "Mohamed Ali Yacoubi",
        number: 4,
        age: 26,
        nationality: "Tunisia",
        height: "183cm",
        weight: "76kg",
        marketValue: "€1.2M",
        contract: "2027",
        image: "/defender-portrait.jpg",
      },
      {
        id: 4,
        name: "Hamza Mathlouthi",
        number: 5,
        age: 24,
        nationality: "Tunisia",
        height: "181cm",
        weight: "74kg",
        marketValue: "€950K",
        contract: "2026",
        image: "/defender-portrait-2.jpg",
      },
      {
        id: 5,
        name: "Ghaith Sghaier",
        number: 3,
        age: 22,
        nationality: "Tunisia",
        height: "179cm",
        weight: "72kg",
        marketValue: "€700K",
        contract: "2027",
        image: "/left-back-portrait.jpg",
      },
      {
        id: 6,
        name: "Nidhal Khadhraoui",
        number: 2,
        age: 25,
        nationality: "Tunisia",
        height: "180cm",
        weight: "73kg",
        marketValue: "€850K",
        contract: "2026",
        image: "/right-back-portrait.jpg",
      },
    ],
    midfielders: [
      {
        id: 7,
        name: "Anis Badri",
        number: 8,
        age: 29,
        nationality: "Tunisia",
        height: "176cm",
        weight: "70kg",
        marketValue: "€1.5M",
        contract: "2025",
        image: "/midfielder-portrait.jpg",
      },
      {
        id: 8,
        name: "Firas Chaouat",
        number: 10,
        age: 25,
        nationality: "Tunisia",
        height: "174cm",
        weight: "68kg",
        marketValue: "€1.8M",
        contract: "2027",
        image: "/attacking-midfielder-portrait.jpg",
      },
      {
        id: 9,
        name: "Zied Boughattas",
        number: 6,
        age: 27,
        nationality: "Tunisia",
        height: "178cm",
        weight: "72kg",
        marketValue: "€1.1M",
        contract: "2026",
        image: "/defensive-midfielder-portrait.jpg",
      },
    ],
    forwards: [
      {
        id: 10,
        name: "Yassine Khenissi",
        number: 9,
        age: 30,
        nationality: "Tunisia",
        height: "182cm",
        weight: "78kg",
        marketValue: "€2M",
        contract: "2025",
        image: "/striker-portrait.jpg",
      },
      {
        id: 11,
        name: "Hamdou Elhouni",
        number: 7,
        age: 28,
        nationality: "Libya",
        height: "175cm",
        weight: "70kg",
        marketValue: "€1.3M",
        contract: "2026",
        image: "/winger-portrait.jpg",
      },
      {
        id: 12,
        name: "Rodrigue Akoro",
        number: 11,
        age: 23,
        nationality: "Benin",
        height: "180cm",
        weight: "74kg",
        marketValue: "€900K",
        contract: "2027",
        image: "/forward-portrait.jpg",
      },
    ],
  },
  handball: {
    goalkeepers: [
      {
        id: 1,
        name: "Ahmed Hsouna",
        number: 12,
        age: 30,
        nationality: "Tunisia",
        height: "192cm",
        weight: "88kg",
        marketValue: "€400K",
        contract: "2026",
        image: "/handball-goalkeeper.jpg",
      },
    ],
    defenders: [
      {
        id: 2,
        name: "Oussama Boughanmi",
        number: 3,
        age: 27,
        nationality: "Tunisia",
        height: "195cm",
        weight: "95kg",
        marketValue: "€350K",
        contract: "2025",
        image: "/handball-player.png",
      },
    ],
    midfielders: [
      {
        id: 3,
        name: "Wael Jallouz",
        number: 9,
        age: 29,
        nationality: "Tunisia",
        height: "188cm",
        weight: "85kg",
        marketValue: "€500K",
        contract: "2026",
        image: "/handball-pivot.jpg",
      },
    ],
    forwards: [
      {
        id: 4,
        name: "Mosbah Sanai",
        number: 7,
        age: 26,
        nationality: "Tunisia",
        height: "185cm",
        weight: "82kg",
        marketValue: "€450K",
        contract: "2027",
        image: "/handball-winger.jpg",
      },
    ],
  },
  basketball: {
    goalkeepers: [],
    defenders: [
      {
        id: 1,
        name: "Salah Mejri",
        number: 15,
        age: 38,
        nationality: "Tunisia",
        height: "216cm",
        weight: "113kg",
        marketValue: "€300K",
        contract: "2025",
        image: "/basketball-center.jpg",
      },
    ],
    midfielders: [
      {
        id: 2,
        name: "Michael Roll",
        number: 5,
        age: 32,
        nationality: "USA",
        height: "188cm",
        weight: "85kg",
        marketValue: "€250K",
        contract: "2025",
        image: "/basketball-guard.jpg",
      },
    ],
    forwards: [
      {
        id: 3,
        name: "Makram Ben Romdhane",
        number: 10,
        age: 27,
        nationality: "Tunisia",
        height: "198cm",
        weight: "95kg",
        marketValue: "€200K",
        contract: "2026",
        image: "/basketball-forward.jpg",
      },
    ],
  },
  volleyball: {
    goalkeepers: [],
    defenders: [
      {
        id: 1,
        name: "Ahmed Kadhi",
        number: 6,
        age: 28,
        nationality: "Tunisia",
        height: "198cm",
        weight: "88kg",
        marketValue: "€150K",
        contract: "2026",
        image: "/volleyball-libero.jpg",
      },
    ],
    midfielders: [
      {
        id: 2,
        name: "Elyes Karamosli",
        number: 11,
        age: 26,
        nationality: "Tunisia",
        height: "202cm",
        weight: "92kg",
        marketValue: "€180K",
        contract: "2025",
        image: "/volleyball-setter.jpg",
      },
    ],
    forwards: [
      {
        id: 3,
        name: "Hamza Nagga",
        number: 7,
        age: 24,
        nationality: "Tunisia",
        height: "205cm",
        weight: "95kg",
        marketValue: "€200K",
        contract: "2027",
        image: "/volleyball-spiker.jpg",
      },
    ],
  },
}

const mockStaff = {
  football: [
    {
      id: 1,
      name: "Roger Lemerre",
      role: "headCoach",
      nationality: "France",
      age: 83,
      since: "2024",
      image: "/football-coach-elderly.jpg",
    },
    {
      id: 2,
      name: "Khaled Ben Yahia",
      role: "assistantCoach",
      nationality: "Tunisia",
      age: 48,
      since: "2023",
      image: "/assistant-coach.png",
    },
    {
      id: 3,
      name: "Hamdi Kasraoui",
      role: "goalkeeperCoach",
      nationality: "Tunisia",
      age: 45,
      since: "2022",
      image: "/goalkeeper-coach.jpg",
    },
    {
      id: 4,
      name: "Fathi Jebali",
      role: "fitnessCoach",
      nationality: "Tunisia",
      age: 40,
      since: "2023",
      image: "/placeholder.svg?height=100&width=100",
    },
  ],
  handball: [
    {
      id: 1,
      name: "Toni Gerona",
      role: "headCoach",
      nationality: "Spain",
      age: 52,
      since: "2024",
      image: "/placeholder.svg?height=100&width=100",
    },
  ],
  basketball: [
    {
      id: 1,
      name: "Adel Tlatli",
      role: "headCoach",
      nationality: "Tunisia",
      age: 55,
      since: "2023",
      image: "/placeholder.svg?height=100&width=100",
    },
  ],
  volleyball: [
    {
      id: 1,
      name: "Fethi Mkaouar",
      role: "headCoach",
      nationality: "Tunisia",
      age: 50,
      since: "2024",
      image: "/placeholder.svg?height=100&width=100",
    },
  ],
}

export default function SquadPage() {
  const { t, direction } = useLanguage()
  const searchParams = useSearchParams()
  const sportParam = searchParams.get("sport") as SportSection | null

  const [activeSport, setActiveSport] = useState<SportSection>(sportParam || "football")
  const [activeTab, setActiveTab] = useState<ViewTab>("players")
  const [selectedSeason, setSelectedSeason] = useState(seasons[0])
  const [showSeasonPicker, setShowSeasonPicker] = useState(false)
  const [selectedPlayer, setSelectedPlayer] = useState<any>(null)

  const ChevronIcon = direction === "rtl" ? ChevronLeft : ChevronRight
  const SportIcon = sportIcons[activeSport]

  const players = mockPlayers[activeSport]
  const staff = mockStaff[activeSport]

  const positionLabels: Record<string, string> = {
    goalkeepers: "goalkeeper",
    defenders: "defender",
    midfielders: "midfielder",
    forwards: "forward",
  }

  const sportColors: Record<SportSection, string> = {
    football: "bg-primary",
    handball: "bg-orange-500",
    basketball: "bg-amber-500",
    volleyball: "bg-blue-500",
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/30 pb-24">
      <PageHeader title={t("squad")} showBack />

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
                  ? `${sportColors[sport as SportSection]} text-white shadow-lg`
                  : "bg-secondary/80 text-foreground hover:bg-secondary"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span className="text-sm font-semibold">{t(sport)}</span>
            </button>
          )
        })}
      </div>

      {/* Season Picker */}
      <div className="mx-4 mt-4">
        <button
          onClick={() => setShowSeasonPicker(!showSeasonPicker)}
          className="flex items-center gap-2 rounded-xl bg-secondary/80 px-4 py-2.5 transition-all hover:bg-secondary"
        >
          <Calendar className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-semibold">{selectedSeason}</span>
          <ChevronDown
            className={`h-4 w-4 text-muted-foreground transition-transform ${showSeasonPicker ? "rotate-180" : ""}`}
          />
        </button>
        {showSeasonPicker && (
          <Card className="absolute z-10 mt-2 p-2 border-0 shadow-xl animate-slide-up">
            {seasons.map((season) => (
              <button
                key={season}
                onClick={() => {
                  setSelectedSeason(season)
                  setShowSeasonPicker(false)
                }}
                className={`w-full text-start rounded-lg px-4 py-2 text-sm transition-colors ${
                  selectedSeason === season ? "bg-primary text-white" : "hover:bg-secondary"
                }`}
              >
                {season}
              </button>
            ))}
          </Card>
        )}
      </div>

      {/* Tabs */}
      <div className="mx-4 mt-4 flex gap-2">
        <button
          onClick={() => setActiveTab("players")}
          className={`flex-1 rounded-xl py-3 text-sm font-semibold transition-all ${
            activeTab === "players" ? "bg-primary text-white shadow-lg" : "bg-secondary/80 hover:bg-secondary"
          }`}
        >
          {t("players")}
        </button>
        <button
          onClick={() => setActiveTab("staff")}
          className={`flex-1 rounded-xl py-3 text-sm font-semibold transition-all ${
            activeTab === "staff" ? "bg-primary text-white shadow-lg" : "bg-secondary/80 hover:bg-secondary"
          }`}
        >
          {t("staff")}
        </button>
      </div>

      {/* Content */}
      <div className="p-4 space-y-6">
        {activeTab === "players" ? (
          <>
            {Object.entries(players).map(([position, positionPlayers]) => {
              if (positionPlayers.length === 0) return null
              return (
                <div key={position} className="animate-slide-up">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                    {t(positionLabels[position])}s
                  </h3>
                  <div className="space-y-2">
                    {positionPlayers.map((player: any) => (
                      <Link key={player.id} href={`/player/${player.id}?sport=${activeSport}`}>
                        <Card className="interactive-card flex items-center gap-3 p-3 border-0 shadow-sm">
                          <div className="relative">
                            <img
                              src={player.image || "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&q=80"}
                              alt={player.name}
                              className="h-14 w-14 rounded-xl object-cover"
                            />
                            <div
                              className={`absolute -bottom-1 -end-1 flex h-6 w-6 items-center justify-center rounded-lg ${sportColors[activeSport]} text-[10px] font-bold text-white`}
                            >
                              {player.number}
                            </div>
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-bold text-sm truncate">{player.name}</h4>
                            <div className="flex items-center gap-2 mt-0.5">
                              <span className="text-xs text-muted-foreground">{player.nationality}</span>
                              <span className="text-xs text-muted-foreground">•</span>
                              <span className="text-xs text-muted-foreground">
                                {player.age} {t("years")}
                              </span>
                            </div>
                          </div>
                          <div className="text-end">
                            <p className="text-sm font-bold text-emerald-600">{player.marketValue}</p>
                            <p className="text-[10px] text-muted-foreground">{t("marketValue")}</p>
                          </div>
                          <ChevronIcon className="h-4 w-4 text-muted-foreground" />
                        </Card>
                      </Link>
                    ))}
                  </div>
                </div>
              )
            })}
          </>
        ) : (
          <div className="space-y-2 animate-slide-up">
            {staff.map((member: any) => (
              <Link key={member.id} href={`/staff/${member.id}?sport=${activeSport}`}>
                <Card className="interactive-card flex items-center gap-3 p-3 border-0 shadow-sm">
                  <img
                    src={member.image || "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&q=80"}
                    alt={member.name}
                    className="h-14 w-14 rounded-xl object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-sm truncate">{member.name}</h4>
                    <p className="text-xs text-muted-foreground">{t(member.role)}</p>
                  </div>
                  <div className="text-end">
                    <p className="text-xs text-muted-foreground">{member.nationality}</p>
                    <p className="text-[10px] text-muted-foreground">{t("since1925").replace("1925", member.since)}</p>
                  </div>
                  <ChevronIcon className="h-4 w-4 text-muted-foreground" />
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  )
}

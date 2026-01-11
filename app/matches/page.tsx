"use client"

import { Calendar, MapPin, Trophy, Star, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BottomNav } from "@/components/bottom-nav"
import { PageHeader } from "@/components/page-header"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useLanguage } from "@/lib/language-context"

export default function MatchesPage() {
  const { t } = useLanguage()

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/30 pb-24">
      <PageHeader title={t("matchCenter")} subtitle={t("matches")} />

      <div className="p-4">
        <Tabs defaultValue="upcoming" className="w-full">
          <TabsList className="grid w-full grid-cols-3 rounded-2xl bg-secondary p-1">
            <TabsTrigger value="upcoming" className="rounded-xl">
              Upcoming
            </TabsTrigger>
            <TabsTrigger value="results" className="rounded-xl">
              Results
            </TabsTrigger>
            <TabsTrigger value="legendary" className="rounded-xl">
              Legendary
            </TabsTrigger>
          </TabsList>

          <TabsContent value="upcoming" className="mt-4 space-y-4 animate-fade-in">
            {/* Next Match - Featured */}
            <Card className="overflow-hidden border-0 shadow-lg animate-slide-up">
              <div className="bg-gradient-to-br from-primary/10 to-transparent p-6">
                <div className="mb-4 flex items-center justify-between">
                  <Badge className="bg-primary border-0 shadow-md">{t("nextMatch")}</Badge>
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="h-4 w-4" />
                    <span>Today, 20:00</span>
                  </div>
                </div>

                <div className="mb-4 flex items-center justify-center gap-6">
                  <div className="flex flex-col items-center gap-3">
                    <div className="flex h-18 w-18 items-center justify-center rounded-2xl bg-primary shadow-lg shadow-primary/25">
                      <Star className="h-8 w-8 text-primary-foreground fill-primary-foreground" />
                    </div>
                    <span className="text-center text-sm font-bold">ESS</span>
                  </div>

                  <div className="flex flex-col items-center gap-2">
                    <div className="rounded-2xl bg-background px-5 py-3 shadow-inner">
                      <span className="text-2xl font-bold">VS</span>
                    </div>
                    <Badge variant="outline" className="rounded-lg">
                      Ligue 1
                    </Badge>
                  </div>

                  <div className="flex flex-col items-center gap-3">
                    <div className="flex h-18 w-18 items-center justify-center rounded-2xl bg-muted shadow-inner">
                      <span className="text-2xl font-bold text-muted-foreground">CA</span>
                    </div>
                    <span className="text-center text-sm font-bold">Club Africain</span>
                  </div>
                </div>

                <div className="mb-4 flex items-center justify-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>Stade Olympique de Sousse</span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Button size="lg" className="rounded-xl shadow-md">
                    <Play className="h-4 w-4 me-2 fill-current" />
                    {t("watchNow")}
                  </Button>
                  <Button size="lg" variant="outline" className="rounded-xl bg-white">
                    Buy Tickets
                  </Button>
                </div>
              </div>
            </Card>

            {/* Other Upcoming Matches */}
            <Card className="interactive-card p-4 border-0 shadow-sm animate-slide-up stagger-1">
              <div className="flex items-center justify-between">
                <div>
                  <Badge variant="outline" className="mb-2 rounded-lg">
                    CAF Champions League
                  </Badge>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-xs font-bold text-primary-foreground shadow-md">
                        ESS
                      </div>
                      <span className="font-semibold">ESS</span>
                    </div>
                    <span className="text-muted-foreground">vs</span>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">Al Ahly</span>
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-muted text-xs font-bold">
                        AHL
                      </div>
                    </div>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">Dec 28, 2024 • 18:00</p>
                </div>
              </div>
            </Card>

            <Card className="interactive-card p-4 border-0 shadow-sm animate-slide-up stagger-2">
              <div className="flex items-center justify-between">
                <div>
                  <Badge variant="outline" className="mb-2 rounded-lg">
                    Ligue 1
                  </Badge>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">EST</span>
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-muted text-xs font-bold">
                        EST
                      </div>
                    </div>
                    <span className="text-muted-foreground">vs</span>
                    <div className="flex items-center gap-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-xs font-bold text-primary-foreground shadow-md">
                        ESS
                      </div>
                      <span className="font-semibold">ESS</span>
                    </div>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">Jan 5, 2025 • 15:00</p>
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="results" className="mt-4 space-y-3 animate-fade-in">
            <Card className="interactive-card p-4 border-0 shadow-sm">
              <div className="mb-3 flex items-center justify-between">
                <Badge variant="outline" className="rounded-lg">
                  Ligue 1
                </Badge>
                <span className="text-sm text-muted-foreground">Dec 10, 2024</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-sm font-bold text-primary-foreground shadow-md">
                    ESS
                  </div>
                  <div>
                    <p className="font-bold">{t("etoileDuSahel")}</p>
                    <p className="text-sm text-muted-foreground">Home</p>
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold">3 - 1</p>
                  <Badge className="mt-1 bg-emerald-500 border-0">Win</Badge>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-end">
                    <p className="font-bold">US Monastir</p>
                    <p className="text-sm text-muted-foreground">Away</p>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-muted text-sm font-bold">
                    USM
                  </div>
                </div>
              </div>
              <Button variant="ghost" className="mt-3 w-full rounded-xl">
                View Details
              </Button>
            </Card>

            <Card className="interactive-card p-4 border-0 shadow-sm">
              <div className="mb-3 flex items-center justify-between">
                <Badge variant="outline" className="rounded-lg">
                  CAF Champions League
                </Badge>
                <span className="text-sm text-muted-foreground">Dec 3, 2024</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-muted text-sm font-bold">
                    TP
                  </div>
                  <div>
                    <p className="font-bold">TP Mazembe</p>
                    <p className="text-sm text-muted-foreground">Away</p>
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold">1 - 1</p>
                  <Badge variant="outline" className="mt-1 rounded-lg">
                    Draw
                  </Badge>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-end">
                    <p className="font-bold">{t("etoileDuSahel")}</p>
                    <p className="text-sm text-muted-foreground">Home</p>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-sm font-bold text-primary-foreground shadow-md">
                    ESS
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="legendary" className="mt-4 space-y-3 animate-fade-in">
            <Card className="interactive-card overflow-hidden border-0 shadow-lg">
              <div className="relative h-36 bg-gradient-to-br from-yellow-500/20 via-primary/20 to-primary/10">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Trophy className="h-14 w-14 text-yellow-500" />
                </div>
              </div>
              <div className="p-5">
                <div className="mb-3 flex items-center justify-between">
                  <Badge className="bg-yellow-500 border-0 shadow-md">CAF Champions League Final</Badge>
                  <span className="text-sm text-muted-foreground">2007</span>
                </div>
                <div className="mb-3 flex items-center justify-center gap-8">
                  <div className="text-center">
                    <p className="font-bold">ESS</p>
                    <div className="mt-2 text-3xl font-bold text-primary">3</div>
                  </div>
                  <span className="text-muted-foreground">-</span>
                  <div className="text-center">
                    <p className="font-bold">Al Ahly</p>
                    <div className="mt-2 text-3xl font-bold">1</div>
                  </div>
                </div>
                <p className="text-center text-sm font-medium text-primary">🏆 Champions of Africa</p>
                <Button variant="outline" className="mt-4 w-full rounded-xl bg-white">
                  <Play className="h-4 w-4 me-2" />
                  Watch Highlights
                </Button>
              </div>
            </Card>

            <Card className="interactive-card p-4 border-0 shadow-sm">
              <div className="mb-3 flex items-center justify-between">
                <Badge variant="outline" className="rounded-lg">
                  CAF Super Cup
                </Badge>
                <span className="text-sm text-muted-foreground">1997</span>
              </div>
              <div className="flex items-center justify-center gap-8">
                <div className="text-center">
                  <p className="font-bold">ESS</p>
                  <div className="mt-2 text-2xl font-bold">1</div>
                </div>
                <span className="text-muted-foreground">-</span>
                <div className="text-center">
                  <p className="font-bold">Raja CA</p>
                  <div className="mt-2 text-2xl font-bold">0</div>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <BottomNav />
    </div>
  )
}

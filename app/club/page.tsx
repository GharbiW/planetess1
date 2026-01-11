import { Trophy, Calendar, Users, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BottomNav } from "@/components/bottom-nav"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function ClubPage() {
  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Hero Header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-primary via-primary/80 to-primary/60 p-6">
        <div className="relative text-center">
          <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-white">
            <span className="text-4xl font-bold text-primary">ESS</span>
          </div>
          <h1 className="text-3xl font-bold text-white">Étoile Sportive du Sahel</h1>
          <p className="mt-2 text-white/80">Founded 1925 • Sousse, Tunisia</p>
          <div className="mt-4 flex items-center justify-center gap-4 text-sm text-white/90">
            <div className="flex items-center gap-1">
              <Trophy className="h-4 w-4" />
              <span>23 Trophies</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="h-4 w-4" />
              <span>245K Fans</span>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4">
        <Tabs defaultValue="history" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="history">History</TabsTrigger>
            <TabsTrigger value="legends">Legends</TabsTrigger>
            <TabsTrigger value="academy">Academy</TabsTrigger>
          </TabsList>

          <TabsContent value="history" className="mt-4 space-y-4">
            {/* Timeline */}
            <div>
              <h3 className="mb-4 font-bold">Our Journey Since 1925</h3>
              <div className="space-y-4">
                <Card className="overflow-hidden">
                  <div className="flex">
                    <div className="flex w-20 shrink-0 items-center justify-center bg-primary/10">
                      <span className="text-lg font-bold">2007</span>
                    </div>
                    <div className="flex-1 p-4">
                      <div className="mb-2 flex items-center gap-2">
                        <Trophy className="h-5 w-5 text-yellow-500" />
                        <h4 className="font-bold">CAF Champions League Victory</h4>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Historic 3-1 victory over Al Ahly in the final. ESS becomes Champions of Africa!
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="overflow-hidden">
                  <div className="flex">
                    <div className="flex w-20 shrink-0 items-center justify-center bg-primary/10">
                      <span className="text-lg font-bold">1997</span>
                    </div>
                    <div className="flex-1 p-4">
                      <div className="mb-2 flex items-center gap-2">
                        <Trophy className="h-5 w-5 text-yellow-500" />
                        <h4 className="font-bold">CAF Super Cup Champions</h4>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Victory over Raja Casablanca marks continental dominance.
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="overflow-hidden">
                  <div className="flex">
                    <div className="flex w-20 shrink-0 items-center justify-center bg-primary/10">
                      <span className="text-lg font-bold">1963</span>
                    </div>
                    <div className="flex-1 p-4">
                      <div className="mb-2 flex items-center gap-2">
                        <Trophy className="h-5 w-5 text-yellow-500" />
                        <h4 className="font-bold">First National Championship</h4>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        ESS claims their first Tunisian championship title.
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="overflow-hidden">
                  <div className="flex">
                    <div className="flex w-20 shrink-0 items-center justify-center bg-primary/10">
                      <span className="text-lg font-bold">1925</span>
                    </div>
                    <div className="flex-1 p-4">
                      <div className="mb-2 flex items-center gap-2">
                        <Calendar className="h-5 w-5 text-primary" />
                        <h4 className="font-bold">Foundation</h4>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Étoile Sportive du Sahel is founded in Sousse, Tunisia.
                      </p>
                    </div>
                  </div>
                </Card>
              </div>
            </div>

            {/* Trophy Cabinet */}
            <div className="mt-6">
              <h3 className="mb-4 font-bold">Trophy Cabinet</h3>
              <div className="grid grid-cols-2 gap-3">
                <Card className="p-4 text-center">
                  <Trophy className="mx-auto h-8 w-8 text-yellow-500" />
                  <p className="mt-2 text-2xl font-bold">1</p>
                  <p className="text-sm text-muted-foreground">CAF Champions League</p>
                </Card>
                <Card className="p-4 text-center">
                  <Trophy className="mx-auto h-8 w-8 text-yellow-500" />
                  <p className="mt-2 text-2xl font-bold">9</p>
                  <p className="text-sm text-muted-foreground">National Championships</p>
                </Card>
                <Card className="p-4 text-center">
                  <Trophy className="mx-auto h-8 w-8 text-yellow-500" />
                  <p className="mt-2 text-2xl font-bold">6</p>
                  <p className="text-sm text-muted-foreground">Tunisian Cups</p>
                </Card>
                <Card className="p-4 text-center">
                  <Trophy className="mx-auto h-8 w-8 text-yellow-500" />
                  <p className="mt-2 text-2xl font-bold">1</p>
                  <p className="text-sm text-muted-foreground">CAF Super Cup</p>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="legends" className="mt-4 space-y-4">
            {/* Legends Grid */}
            <div className="grid gap-4">
              <Card className="overflow-hidden">
                <div className="flex gap-4">
                  <div className="h-32 w-28 shrink-0 bg-gradient-to-br from-primary/30 to-muted" />
                  <div className="flex-1 py-4 pr-4">
                    <h4 className="font-bold">Youssef Msakni</h4>
                    <p className="text-sm text-muted-foreground">Forward • 2007-2013</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <Badge variant="outline" className="text-xs">
                        54 Goals
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        CAF Champion
                      </Badge>
                    </div>
                    <Button variant="ghost" size="sm" className="mt-2">
                      View Profile
                    </Button>
                  </div>
                </div>
              </Card>

              <Card className="overflow-hidden">
                <div className="flex gap-4">
                  <div className="h-32 w-28 shrink-0 bg-gradient-to-br from-primary/30 to-muted" />
                  <div className="flex-1 py-4 pr-4">
                    <h4 className="font-bold">Karim Haggui</h4>
                    <p className="text-sm text-muted-foreground">Defender • 2003-2010</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <Badge variant="outline" className="text-xs">
                        Captain
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        CAF Champion
                      </Badge>
                    </div>
                    <Button variant="ghost" size="sm" className="mt-2">
                      View Profile
                    </Button>
                  </div>
                </div>
              </Card>

              <Card className="overflow-hidden">
                <div className="flex gap-4">
                  <div className="h-32 w-28 shrink-0 bg-gradient-to-br from-primary/30 to-muted" />
                  <div className="flex-1 py-4 pr-4">
                    <h4 className="font-bold">Oussama Darragi</h4>
                    <p className="text-sm text-muted-foreground">Midfielder • 2005-2012</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <Badge variant="outline" className="text-xs">
                        67 Apps
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        15 Goals
                      </Badge>
                    </div>
                    <Button variant="ghost" size="sm" className="mt-2">
                      View Profile
                    </Button>
                  </div>
                </div>
              </Card>

              <Card className="overflow-hidden">
                <div className="flex gap-4">
                  <div className="h-32 w-28 shrink-0 bg-gradient-to-br from-primary/30 to-muted" />
                  <div className="flex-1 py-4 pr-4">
                    <h4 className="font-bold">Radhi Jaïdi</h4>
                    <p className="text-sm text-muted-foreground">Defender • 1996-2004</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <Badge variant="outline" className="text-xs">
                        Legend
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        Champion
                      </Badge>
                    </div>
                    <Button variant="ghost" size="sm" className="mt-2">
                      View Profile
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="academy" className="mt-4 space-y-4">
            <Card className="overflow-hidden border-primary/20">
              <div className="bg-gradient-to-br from-primary/10 to-transparent p-6">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary/20">
                    <Users className="h-7 w-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold">ESS Academy</h3>
                    <p className="text-sm text-muted-foreground">Developing future stars</p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="text-center">
                    <p className="text-2xl font-bold">156</p>
                    <p className="text-xs text-muted-foreground">Young Players</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold">8</p>
                    <p className="text-xs text-muted-foreground">Age Groups</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold">12</p>
                    <p className="text-xs text-muted-foreground">Coaches</p>
                  </div>
                </div>
              </div>
            </Card>

            <div>
              <h3 className="mb-3 font-bold">Youth Teams</h3>
              <div className="space-y-3">
                <Card className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold">U-19 Team</h4>
                      <p className="text-sm text-muted-foreground">Next Generation</p>
                      <div className="mt-2 flex items-center gap-4 text-xs">
                        <span className="flex items-center gap-1">
                          <TrendingUp className="h-3 w-3 text-green-500" />
                          <span className="text-green-500">2nd in League</span>
                        </span>
                        <span className="text-muted-foreground">W-W-D-W</span>
                      </div>
                    </div>
                    <Button variant="outline">View</Button>
                  </div>
                </Card>

                <Card className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold">U-17 Team</h4>
                      <p className="text-sm text-muted-foreground">Rising Stars</p>
                      <div className="mt-2 flex items-center gap-4 text-xs">
                        <span className="flex items-center gap-1">
                          <Trophy className="h-3 w-3 text-yellow-500" />
                          <span>League Champions</span>
                        </span>
                        <span className="text-muted-foreground">W-W-W-W</span>
                      </div>
                    </div>
                    <Button variant="outline">View</Button>
                  </div>
                </Card>

                <Card className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold">U-15 Team</h4>
                      <p className="text-sm text-muted-foreground">Youth Development</p>
                      <div className="mt-2 flex items-center gap-4 text-xs">
                        <span className="text-muted-foreground">3rd in League</span>
                        <span className="text-muted-foreground">W-D-W-L</span>
                      </div>
                    </div>
                    <Button variant="outline">View</Button>
                  </div>
                </Card>
              </div>
            </div>

            <div>
              <h3 className="mb-3 font-bold">Recent Graduates</h3>
              <Card className="p-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold">
                      15
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold">Ahmed Ben Ali</p>
                      <p className="text-sm text-muted-foreground">Midfielder • Promoted 2024</p>
                    </div>
                    <Badge className="bg-green-500">First Team</Badge>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold">
                      23
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold">Mohamed Khalil</p>
                      <p className="text-sm text-muted-foreground">Forward • Promoted 2024</p>
                    </div>
                    <Badge className="bg-green-500">First Team</Badge>
                  </div>
                </div>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      <BottomNav />
    </div>
  )
}

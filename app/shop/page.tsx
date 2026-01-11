import { ShoppingBag, Ticket, CreditCard, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BottomNav } from "@/components/bottom-nav"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function ShopPage() {
  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="border-b border-border bg-card p-4">
        <h1 className="text-2xl font-bold">Shop & Tickets</h1>
        <p className="text-sm text-muted-foreground">Official merchandise & match tickets</p>
      </header>

      <div className="p-4">
        <Tabs defaultValue="shop" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="shop">Shop</TabsTrigger>
            <TabsTrigger value="tickets">Tickets</TabsTrigger>
          </TabsList>

          <TabsContent value="shop" className="mt-4 space-y-4">
            {/* Featured Products */}
            <div>
              <h3 className="mb-4 font-bold">New Arrivals</h3>
              <div className="grid grid-cols-2 gap-3">
                <Card className="overflow-hidden">
                  <div className="relative aspect-square bg-gradient-to-br from-primary/20 to-muted">
                    <Badge className="absolute left-2 top-2 bg-primary">New</Badge>
                    <div className="absolute bottom-2 right-2 rounded bg-black/70 px-2 py-1 text-xs text-white">
                      TND 89
                    </div>
                  </div>
                  <div className="p-3">
                    <h4 className="text-sm font-bold leading-tight">Home Jersey 2024/25</h4>
                    <p className="mt-1 text-xs text-muted-foreground">Official match shirt</p>
                    <Button size="sm" className="mt-3 w-full">
                      Buy Now
                    </Button>
                  </div>
                </Card>

                <Card className="overflow-hidden">
                  <div className="relative aspect-square bg-gradient-to-br from-muted to-muted/70">
                    <Badge className="absolute left-2 top-2 bg-primary">New</Badge>
                    <div className="absolute bottom-2 right-2 rounded bg-black/70 px-2 py-1 text-xs text-white">
                      TND 89
                    </div>
                  </div>
                  <div className="p-3">
                    <h4 className="text-sm font-bold leading-tight">Away Jersey 2024/25</h4>
                    <p className="mt-1 text-xs text-muted-foreground">Official match shirt</p>
                    <Button size="sm" className="mt-3 w-full">
                      Buy Now
                    </Button>
                  </div>
                </Card>
              </div>
            </div>

            {/* Categories */}
            <div>
              <h3 className="mb-4 font-bold">Shop by Category</h3>
              <div className="grid grid-cols-2 gap-3">
                <Card className="p-4 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <ShoppingBag className="h-8 w-8 text-primary" />
                  </div>
                  <p className="mt-3 font-semibold">Jerseys</p>
                </Card>
                <Card className="p-4 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <ShoppingBag className="h-8 w-8 text-primary" />
                  </div>
                  <p className="mt-3 font-semibold">Training</p>
                </Card>
                <Card className="p-4 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <ShoppingBag className="h-8 w-8 text-primary" />
                  </div>
                  <p className="mt-3 font-semibold">Accessories</p>
                </Card>
                <Card className="p-4 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <ShoppingBag className="h-8 w-8 text-primary" />
                  </div>
                  <p className="mt-3 font-semibold">Lifestyle</p>
                </Card>
              </div>
            </div>

            {/* Product List */}
            <div>
              <h3 className="mb-4 font-bold">Popular Items</h3>
              <div className="space-y-3">
                <Card className="flex gap-3 p-3">
                  <div className="h-24 w-24 shrink-0 rounded bg-gradient-to-br from-primary/20 to-muted" />
                  <div className="flex-1">
                    <h4 className="font-semibold">Training Jacket</h4>
                    <p className="text-xs text-muted-foreground">Premium quality</p>
                    <div className="mt-2 flex items-center justify-between">
                      <p className="font-bold">TND 129</p>
                      <Button size="sm">Add to Cart</Button>
                    </div>
                  </div>
                </Card>

                <Card className="flex gap-3 p-3">
                  <div className="h-24 w-24 shrink-0 rounded bg-gradient-to-br from-muted to-muted/70" />
                  <div className="flex-1">
                    <h4 className="font-semibold">Official Scarf</h4>
                    <p className="text-xs text-muted-foreground">Red & White</p>
                    <div className="mt-2 flex items-center justify-between">
                      <p className="font-bold">TND 45</p>
                      <Button size="sm">Add to Cart</Button>
                    </div>
                  </div>
                </Card>

                <Card className="flex gap-3 p-3">
                  <div className="h-24 w-24 shrink-0 rounded bg-gradient-to-br from-primary/20 to-muted" />
                  <div className="flex-1">
                    <h4 className="font-semibold">Cap - Red Edition</h4>
                    <p className="text-xs text-muted-foreground">Adjustable</p>
                    <div className="mt-2 flex items-center justify-between">
                      <p className="font-bold">TND 35</p>
                      <Button size="sm">Add to Cart</Button>
                    </div>
                  </div>
                </Card>
              </div>
            </div>

            {/* App Exclusive */}
            <Card className="border-primary/30 p-4">
              <Badge className="mb-3 bg-primary">App Exclusive</Badge>
              <h4 className="font-bold">Limited Edition Collector's Jersey</h4>
              <p className="mt-1 text-sm text-muted-foreground">
                Only available through the app - featuring 2007 Champions League design
              </p>
              <div className="mt-4 flex items-center justify-between">
                <p className="text-xl font-bold">TND 149</p>
                <Button>Get Yours</Button>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="tickets" className="mt-4 space-y-4">
            {/* Next Match Ticket */}
            <Card className="overflow-hidden border-primary/30">
              <div className="bg-gradient-to-br from-primary/10 to-transparent p-6">
                <Badge className="mb-3 bg-primary">Next Match</Badge>
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold">ESS vs Club Africain</h3>
                    <p className="text-sm text-muted-foreground">Today, 20:00</p>
                  </div>
                </div>

                <div className="mb-4 flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>Stade Olympique de Sousse</span>
                </div>

                <Button size="lg" className="w-full">
                  <Ticket className="mr-2 h-5 w-5" />
                  Buy Tickets
                </Button>
              </div>
            </Card>

            {/* Ticket Options */}
            <div>
              <h3 className="mb-4 font-bold">Select Your Seat</h3>
              <div className="space-y-3">
                <Card className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold">VIP Section</h4>
                      <p className="text-sm text-muted-foreground">Premium seating with exclusive benefits</p>
                      <div className="mt-2 flex items-center gap-2">
                        <Badge variant="outline">Best View</Badge>
                        <Badge variant="outline">Lounge Access</Badge>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold">TND 150</p>
                      <Button size="sm" className="mt-2">
                        Select
                      </Button>
                    </div>
                  </div>
                </Card>

                <Card className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold">Premium Seats</h4>
                      <p className="text-sm text-muted-foreground">Excellent view, covered seating</p>
                      <Badge variant="outline" className="mt-2">
                        Covered
                      </Badge>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold">TND 80</p>
                      <Button size="sm" className="mt-2">
                        Select
                      </Button>
                    </div>
                  </div>
                </Card>

                <Card className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold">General Admission</h4>
                      <p className="text-sm text-muted-foreground">Standard seating, great atmosphere</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold">TND 35</p>
                      <Button size="sm" className="mt-2">
                        Select
                      </Button>
                    </div>
                  </div>
                </Card>

                <Card className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold">Ultra Section</h4>
                      <p className="text-sm text-muted-foreground">Behind the goal, hardcore fans</p>
                      <Badge variant="outline" className="mt-2">
                        Standing
                      </Badge>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold">TND 25</p>
                      <Button size="sm" className="mt-2">
                        Select
                      </Button>
                    </div>
                  </div>
                </Card>
              </div>
            </div>

            {/* Season Pass */}
            <Card className="border-primary/30 p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary/20">
                  <Ticket className="h-7 w-7 text-primary" />
                </div>
                <div>
                  <Badge className="mb-2 bg-primary">Best Value</Badge>
                  <h4 className="font-bold">Season Pass 2024/25</h4>
                </div>
              </div>
              <ul className="mb-4 space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                  <span>All home matches included</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                  <span>Priority seating</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                  <span>15% discount on merchandise</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                  <span>Exclusive season pass holder events</span>
                </li>
              </ul>
              <div className="flex items-center justify-between">
                <p className="text-2xl font-bold">TND 899</p>
                <Button size="lg">Purchase Season Pass</Button>
              </div>
            </Card>

            {/* Digital Tickets Info */}
            <Card className="bg-muted/50 p-4">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <CreditCard className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold">Digital Tickets</h4>
                  <p className="mt-1 text-sm text-muted-foreground">
                    All tickets are digital with QR codes. Show your ticket directly from the app at the stadium
                    entrance.
                  </p>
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

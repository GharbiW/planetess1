import { MapPin, Wifi, UtensilsCrossed, Users, AlertCircle, Navigation, Radio, Ticket } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BottomNav } from "@/components/bottom-nav"
import { Progress } from "@/components/ui/progress"

export default function StadiumPage() {
  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-card/95 backdrop-blur">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
              <MapPin className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="font-bold">Stadium Mode</h1>
              <p className="text-xs text-muted-foreground">Stade Olympique de Sousse</p>
            </div>
          </div>
          <Badge className="bg-green-500">Active</Badge>
        </div>
      </header>

      <div className="p-4 space-y-6">
        {/* Location Detection */}
        <Card className="bg-gradient-to-br from-green-50 to-transparent border-green-200 p-6 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
            <MapPin className="h-8 w-8 text-green-600" />
          </div>
          <h2 className="mb-2 text-lg font-bold">Welcome to the Stadium!</h2>
          <p className="text-sm text-muted-foreground">
            Stadium Mode activated automatically. Enjoy enhanced features during your visit.
          </p>
        </Card>

        {/* Live Match Status */}
        <div>
          <h3 className="mb-3 text-sm font-semibold text-muted-foreground">Match Status</h3>
          <Card className="p-4 border-primary/20">
            <div className="flex items-center gap-2 mb-3">
              <div className="h-2 w-2 animate-pulse-live rounded-full bg-green-500" />
              <span className="text-xs font-semibold uppercase tracking-wider text-green-600">Live Now</span>
            </div>
            <div className="flex items-center justify-between mb-4">
              <div className="text-center">
                <p className="text-2xl font-bold">ESS</p>
                <p className="text-sm text-muted-foreground">Home</p>
              </div>
              <div className="text-center px-6">
                <p className="text-3xl font-bold">2 - 1</p>
                <p className="text-xs text-muted-foreground">67' min</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold">CA</p>
                <p className="text-sm text-muted-foreground">Away</p>
              </div>
            </div>
            <Progress value={67} className="h-1" />
          </Card>
        </div>

        {/* Quick Stadium Services */}
        <div>
          <h3 className="mb-3 text-sm font-semibold text-muted-foreground">Stadium Services</h3>
          <div className="grid grid-cols-2 gap-3">
            <Card className="p-4 text-center cursor-pointer hover:bg-accent transition-colors">
              <UtensilsCrossed className="mx-auto mb-2 h-6 w-6 text-primary" />
              <p className="text-sm font-medium mb-1">Order Food</p>
              <p className="text-xs text-muted-foreground">Delivered to your seat</p>
            </Card>
            <Card className="p-4 text-center cursor-pointer hover:bg-accent transition-colors">
              <Navigation className="mx-auto mb-2 h-6 w-6 text-primary" />
              <p className="text-sm font-medium mb-1">Stadium Map</p>
              <p className="text-xs text-muted-foreground">Find facilities</p>
            </Card>
            <Card className="p-4 text-center cursor-pointer hover:bg-accent transition-colors">
              <Wifi className="mx-auto mb-2 h-6 w-6 text-primary" />
              <p className="text-sm font-medium mb-1">Free WiFi</p>
              <p className="text-xs text-muted-foreground">Connect now</p>
            </Card>
            <Card className="p-4 text-center cursor-pointer hover:bg-accent transition-colors">
              <Radio className="mx-auto mb-2 h-6 w-6 text-primary" />
              <p className="text-sm font-medium mb-1">Live Audio</p>
              <p className="text-xs text-muted-foreground">Commentary</p>
            </Card>
          </div>
        </div>

        {/* Fan Interaction */}
        <div>
          <h3 className="mb-3 text-sm font-semibold text-muted-foreground">Fan Zone</h3>
          <Card className="p-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="font-bold">8,456 fans in stadium</p>
                <p className="text-sm text-muted-foreground">Cheering live</p>
              </div>
            </div>
            <Button className="w-full" size="lg">
              Join Stadium Chat
            </Button>
          </Card>
        </div>

        {/* Live Stats */}
        <div>
          <h3 className="mb-3 text-sm font-semibold text-muted-foreground">Live Match Stats</h3>
          <Card className="p-4 space-y-4">
            <div>
              <div className="flex justify-between mb-2 text-sm">
                <span>Possession</span>
                <span className="font-bold">58% - 42%</span>
              </div>
              <Progress value={58} className="h-2" />
            </div>
            <div>
              <div className="flex justify-between mb-2 text-sm">
                <span>Shots on Target</span>
                <span className="font-bold">7 - 4</span>
              </div>
              <Progress value={64} className="h-2" />
            </div>
            <div>
              <div className="flex justify-between mb-2 text-sm">
                <span>Corners</span>
                <span className="font-bold">5 - 3</span>
              </div>
              <Progress value={62} className="h-2" />
            </div>
          </Card>
        </div>

        {/* Emergency */}
        <Card className="border-orange-200 bg-orange-50 p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-100">
              <AlertCircle className="h-5 w-5 text-orange-600" />
            </div>
            <div className="flex-1">
              <p className="font-bold text-orange-900">Emergency Services</p>
              <p className="text-sm text-orange-700">Available 24/7 during matches</p>
            </div>
            <Button variant="outline" size="sm" className="border-orange-200 bg-transparent">
              Call
            </Button>
          </div>
        </Card>

        {/* Ticket QR */}
        <Card className="p-6 text-center">
          <h3 className="mb-4 font-bold">Your Ticket</h3>
          <div className="mx-auto mb-4 h-48 w-48 rounded-lg bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center">
            <Ticket className="h-16 w-16 text-muted-foreground" />
          </div>
          <p className="text-sm text-muted-foreground">Section B, Seat 42</p>
        </Card>
      </div>

      <BottomNav />
    </div>
  )
}

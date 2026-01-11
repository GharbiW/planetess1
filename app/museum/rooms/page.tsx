"use client"

import { ArrowRight, Info, Filter, ArrowUpDown } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RoomCard } from "@/components/museum/room-card"
import Link from "next/link"
import { AppShell } from "@/components/fan/app-shell"
import { dataRepo } from "@/lib/repo/data"
import { useEffect, useState } from "react"
import type { MuseumRoom } from "@/types"

type ThemeFilter = "all" | "legends" | "tactics" | "artifacts" | "culture"
type SortOrder = "order" | "a-z" | "z-a"

export default function MuseumRoomsPage() {
  const [rooms, setRooms] = useState<MuseumRoom[]>([])
  const [filteredRooms, setFilteredRooms] = useState<MuseumRoom[]>([])
  const [themeFilter, setThemeFilter] = useState<ThemeFilter>("all")
  const [sortOrder, setSortOrder] = useState<SortOrder>("order")

  useEffect(() => {
    const allRooms = dataRepo.getMuseumRooms()
    setRooms(allRooms)
    setFilteredRooms(allRooms)
  }, [])

  useEffect(() => {
    let filtered = [...rooms]

    // Apply theme filter
    if (themeFilter !== "all") {
      filtered = filtered.filter(room => 
        room.theme.toLowerCase().includes(themeFilter) ||
        dataRepo.getExhibitsByRoom(room.id).some(ex => 
          ex.tags.some(tag => tag.toLowerCase().includes(themeFilter)) ||
          ex.type.toLowerCase().includes(themeFilter)
        )
      )
    }

    // Apply sort
    filtered.sort((a, b) => {
      if (sortOrder === "a-z") {
        return a.title.localeCompare(b.title)
      } else if (sortOrder === "z-a") {
        return b.title.localeCompare(a.title)
      } else {
        return a.order - b.order
      }
    })

    setFilteredRooms(filtered)
  }, [rooms, themeFilter, sortOrder])


  return (
    <AppShell>
      <div className="min-h-screen bg-gradient-to-b from-background to-secondary/30 pb-24">
        {/* Header */}
        <div className="p-6 text-center">
          <h1 className="text-2xl font-bold mb-2">Les Salles du Musée</h1>
          <p className="text-muted-foreground">
            Choisissez une salle pour commencer votre exploration
          </p>
        </div>

        {/* Filters and Sort */}
        <div className="px-4 mb-6 space-y-4">
          <Card className="p-4 border-0 shadow-md">
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              {/* Theme Filter */}
              <div className="flex-1 w-full sm:w-auto">
                <label className="text-sm font-semibold mb-2 block flex items-center gap-2">
                  <Filter className="h-4 w-4" />
                  Thème
                </label>
                <div className="flex flex-wrap gap-2">
                  {(["all", "legends", "tactics", "artifacts", "culture"] as ThemeFilter[]).map((theme) => (
                    <Button
                      key={theme}
                      variant={themeFilter === theme ? "default" : "outline"}
                      size="sm"
                      onClick={() => setThemeFilter(theme)}
                      className="rounded-lg capitalize"
                    >
                      {theme === "all" ? "Tous" : theme}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Sort */}
              <div className="w-full sm:w-auto">
                <label className="text-sm font-semibold mb-2 block flex items-center gap-2">
                  <ArrowUpDown className="h-4 w-4" />
                  Trier
                </label>
                <Select value={sortOrder} onValueChange={(value) => setSortOrder(value as SortOrder)}>
                  <SelectTrigger className="w-full sm:w-[180px] rounded-lg">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="order">Ordre</SelectItem>
                    <SelectItem value="a-z">A-Z</SelectItem>
                    <SelectItem value="z-a">Z-A</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </Card>
        </div>

        {/* Rooms Grid */}
        <div className="px-4 space-y-4">
          {filteredRooms.length === 0 ? (
            <Card className="p-8 text-center border-0 shadow-md">
              <p className="text-muted-foreground">Aucune salle trouvée avec ce filtre.</p>
            </Card>
          ) : (
            filteredRooms.map((room) => {
              const exhibitCount = dataRepo.getExhibitsByRoom(room.id)
              
              return (
                <RoomCard
                  key={room.id}
                  room={room}
                  exhibitCount={exhibitCount.length}
                />
              )
            })
          )}
        </div>

        {/* Tour CTA */}
        <div className="px-4 mt-8">
          <Card className="p-6 border-0 bg-gradient-to-r from-primary/10 to-amber-500/10">
            <h3 className="font-bold mb-2">Visite guidée disponible</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Laissez-vous guider à travers toutes les salles avec des explications détaillées
            </p>
            <Link href="/museum/tour">
              <Button variant="outline" className="w-full rounded-xl">
                Démarrer la visite guidée
              </Button>
            </Link>
          </Card>
        </div>
      </div>
    </AppShell>
  )
}


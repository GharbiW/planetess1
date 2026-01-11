"use client"

import { Landmark, Users, Eye, Award, ArrowRight, Calendar, BookOpen } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { PageHeader } from "@/components/page-header"
import { BottomNav } from "@/components/bottom-nav"
import { dataRepo } from "@/lib/repo/data"
import { museumRepo } from "@/lib/museum/repo"
import { HighlightBanner } from "@/components/museum/highlight-banner"
import { useEffect, useState } from "react"
import type { Exhibit } from "@/types"

export default function MuseumPage() {
  const [stats, setStats] = useState({
    rooms: 0,
    exhibits: 0,
    visitors: 0,
    eras: { min: 1925, max: 2025 }
  })
  const [todayHighlight, setTodayHighlight] = useState<Exhibit | null>(null)

  useEffect(() => {
    const rooms = dataRepo.getMuseumRooms()
    const exhibits = dataRepo.getExhibits()
    const highlight = museumRepo.getTodayHighlight()
    const eraRange = museumRepo.getEraRange()
    
    setStats({
      rooms: rooms.length,
      exhibits: exhibits.length,
      visitors: 15420,
      eras: eraRange
    })
    setTodayHighlight(highlight)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-secondary/30 pb-24">
      <PageHeader title="Musée Virtuel" subtitle="Explorez l'histoire du club" />
      <div>
        {/* Hero Section */}
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-amber-500/10" />
          <div className="relative px-4 py-12 text-center">
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-primary shadow-2xl shadow-primary/25">
              <Landmark className="h-10 w-10 text-white" />
            </div>
            
            <h1 className="text-3xl font-bold mb-3">Musée Sportif Virtuel</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              Explorez 100 ans d'histoire de l'Olympique Bleu à travers des salles interactives et des objets légendaires
            </p>
            
            <div className="flex flex-wrap gap-3 justify-center">
              <Link href="/museum/rooms">
                <Button size="lg" className="rounded-xl shadow-lg">
                  Découvrir les salles
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              
              <Link href="/museum/tour">
                <Button size="lg" variant="outline" className="rounded-xl">
                  <Landmark className="mr-2 h-5 w-5" />
                  Visite guidée
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Today's Highlight */}
        {todayHighlight && (
          <div className="px-4 py-8">
            <div className="max-w-4xl mx-auto space-y-4">
              <h2 className="text-xl font-bold">Mise en avant du jour</h2>
              <HighlightBanner exhibit={todayHighlight} />
            </div>
          </div>
        )}

        {/* Stats Grid */}
        <div className="px-4 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <Card className="p-4 text-center border-0 shadow-md animate-slide-up">
                <div className="flex items-center justify-center mb-2">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <Landmark className="h-6 w-6 text-primary" />
                  </div>
                </div>
              <p className="text-2xl font-bold">{stats.rooms}</p>
              <p className="text-xs text-muted-foreground">Salles</p>
            </Card>
            
            <Card className="p-4 text-center border-0 shadow-md animate-slide-up" style={{ animationDelay: '0.1s' }}>
              <div className="flex items-center justify-center mb-2">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10">
                  <Award className="h-6 w-6 text-amber-500" />
                </div>
              </div>
              <p className="text-2xl font-bold">{stats.exhibits}</p>
              <p className="text-xs text-muted-foreground">Œuvres</p>
            </Card>
            
            <Card className="p-4 text-center border-0 shadow-md animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <div className="flex items-center justify-center mb-2">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/10">
                  <Calendar className="h-6 w-6 text-violet-500" />
                </div>
              </div>
              <p className="text-2xl font-bold">{stats.eras.min}-{stats.eras.max}</p>
              <p className="text-xs text-muted-foreground">Époques</p>
            </Card>
            
            <Card className="p-4 text-center border-0 shadow-md animate-slide-up" style={{ animationDelay: '0.3s' }}>
              <div className="flex items-center justify-center mb-2">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-500/10">
                  <BookOpen className="h-6 w-6 text-green-500" />
                </div>
              </div>
              <p className="text-2xl font-bold">125+</p>
              <p className="text-xs text-muted-foreground">Histoires</p>
            </Card>
          </div>
        </div>

        {/* Features */}
        <div className="px-4 pb-8">
          <div className="max-w-4xl mx-auto space-y-4">
            <h2 className="text-xl font-bold mb-4">Que découvrir?</h2>
            
            <Card className="p-5 border-0 shadow-md">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                  <Eye className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold mb-1">Salles Thématiques</h3>
                  <p className="text-sm text-muted-foreground">
                    Hall des Légendes, Tactiques & Évolutions, Objets Iconiques, Culture Supporters - chaque salle raconte une partie de notre histoire.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-5 border-0 shadow-md">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-500/10">
                  <Award className="h-6 w-6 text-amber-500" />
                </div>
                <div>
                  <h3 className="font-bold mb-1">Objets Authentiques</h3>
                  <p className="text-sm text-muted-foreground">
                    Maillots historiques, trophées, ballons de matchs légendaires et bien plus encore.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-5 border-0 shadow-md">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-500/10">
                  <Landmark className="h-6 w-6 text-green-500" />
                </div>
                <div>
                  <h3 className="font-bold mb-1">Guide Interactif IA</h3>
                  <p className="text-sm text-muted-foreground">
                    Posez des questions sur n'importe quel objet et recevez des explications détaillées de notre guide virtuel.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* CTA */}
        <div className="px-4">
          <Card className="max-w-4xl mx-auto p-6 border-0 bg-gradient-to-br from-primary to-primary/80 text-white shadow-xl">
            <h3 className="text-xl font-bold mb-2">Prêt à commencer l'aventure?</h3>
            <p className="text-white/90 mb-4">
              Gagnez des points fan en explorant le musée et en répondant aux quiz!
            </p>
            <Link href="/museum/rooms">
              <Button size="lg" className="w-full rounded-xl bg-white text-primary hover:bg-white/90">
                Entrer dans le musée
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </Card>
        </div>
      </div>
      <BottomNav />
    </div>
  )
}


"use client"

import { ArrowLeft, Lightbulb, Star, Link2 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { AppShell } from "@/components/fan/app-shell"
import { dataRepo } from "@/lib/repo/data"
import { museumRepo } from "@/lib/museum/repo"
import { fanProfileRepo } from "@/lib/repo/fanProfile"
import { AskTheGuidePanel } from "@/components/museum/ask-the-guide-panel"
import { ExhibitCard } from "@/components/museum/exhibit-card"
import { useEffect, useState } from "react"
import type { Exhibit } from "@/types"
import { notFound } from "next/navigation"
import Image from "next/image"

export default function ExhibitPage({ params }: { params: { exhibitId: string } }) {
  const [exhibit, setExhibit] = useState<Exhibit | null>(null)
  const [relatedExhibits, setRelatedExhibits] = useState<Exhibit[]>([])

  useEffect(() => {
    const exhibitData = dataRepo.getExhibit(params.exhibitId)
    if (!exhibitData) {
      notFound()
    }
    
    setExhibit(exhibitData)
    
    // Get related exhibits
    const related = museumRepo.getRelatedExhibits(params.exhibitId, 4)
    setRelatedExhibits(related)
    
    // Award points for viewing exhibit
    fanProfileRepo.addPoints(5, `Viewed exhibit: ${exhibitData.title}`)
    window.dispatchEvent(new Event('pointsUpdated'))
  }, [params.exhibitId])

  if (!exhibit) return null

  const room = dataRepo.getMuseumRoom(exhibit.roomId)

  return (
    <AppShell>
      <div className="min-h-screen bg-gradient-to-b from-background to-secondary/30 pb-24">
        {/* Header */}
        <div className="p-6">
          <Link href={`/museum/rooms/${exhibit.roomId}`}>
            <Button variant="ghost" size="sm" className="mb-4">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Retour à {room?.title}
            </Button>
          </Link>
        </div>

        {/* Hero Image */}
        <div className="relative h-64 bg-gradient-to-br from-secondary to-muted mb-6">
          {exhibit.media.image && (
            <Image
              src={exhibit.media.image}
              alt={exhibit.title}
              fill
              className="object-cover"
              priority
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <Badge className="mb-2 bg-white/90 text-foreground border-0">
              {exhibit.year}
            </Badge>
            <h1 className="text-2xl font-bold text-foreground mb-2">{exhibit.title}</h1>
            <p className="text-white/90 text-sm">{exhibit.shortDesc}</p>
          </div>
        </div>

        {/* Content */}
        <div className="px-6 space-y-6">
          {/* Description */}
          <Card className="p-6 border-0 shadow-md">
            <CardHeader>
              <CardTitle>À propos</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed whitespace-pre-line" style={{ lineHeight: '1.8' }}>
                {exhibit.longDesc}
              </p>
            </CardContent>
          </Card>

          {/* Sources */}
          {exhibit.sources && exhibit.sources.length > 0 && (
            <Card className="p-6 border-0 shadow-md">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Link2 className="h-5 w-5" />
                  Sources
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {exhibit.sources.map((source, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {source}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Tags */}
          <div>
            <h3 className="text-sm font-semibold mb-3">Catégories</h3>
            <div className="flex flex-wrap gap-2">
              {exhibit.tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="rounded-full">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          {/* Trivia */}
          {exhibit.trivia.length > 0 && (
            <Card className="p-6 border-0 bg-amber-500/5 shadow-md">
              <div className="flex items-center gap-2 mb-4">
                <Lightbulb className="h-5 w-5 text-amber-500" />
                <h2 className="text-lg font-bold">Le saviez-vous?</h2>
              </div>
              <ul className="space-y-2">
                {exhibit.trivia.map((fact, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Star className="h-4 w-4 text-amber-500 shrink-0 mt-1" />
                    <span className="text-sm">{fact}</span>
                  </li>
                ))}
              </ul>
            </Card>
          )}

          {/* Ask the Guide */}
          <AskTheGuidePanel exhibit={exhibit} />

          {/* Related Exhibits */}
          {relatedExhibits.length > 0 && (
            <Card className="p-6 border-0 shadow-md">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Link2 className="h-5 w-5" />
                  Expositions liées
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  Découvrez d'autres œuvres similaires ou complémentaires
                </p>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {relatedExhibits.map((related) => (
                    <ExhibitCard key={related.id} exhibit={related} variant="compact" />
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Points Earned */}
          <Card className="p-4 border-0 bg-green-500/5 text-center">
            <p className="text-sm text-muted-foreground">
              +5 points gagnés pour avoir exploré cet objet!
            </p>
          </Card>
        </div>
      </div>
    </AppShell>
  )
}


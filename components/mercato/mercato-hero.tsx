"use client"

import { Trophy, AlertCircle } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import type { MercatoWindow } from "@/types"

interface MercatoHeroProps {
  window: MercatoWindow
  participantCount?: number
}

export function MercatoHero({ window, participantCount }: MercatoHeroProps) {
  return (
    <div className="space-y-4">
      <Card className="border-0 shadow-xl bg-gradient-to-br from-primary/10 via-primary/5 to-background">
        <CardContent className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Trophy className="h-6 w-6 text-primary" />
                <h1 className="text-2xl font-bold">{window.name}</h1>
              </div>
              <p className="text-muted-foreground mb-3">{window.description}</p>
              {participantCount !== undefined && (
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="text-sm">
                    {participantCount.toLocaleString()} {participantCount === 1 ? 'vote' : 'votes'}
                  </Badge>
                  <span className="text-sm text-muted-foreground">
                    {participantCount === 1 ? 'participation' : 'participations'}
                  </span>
                </div>
              )}
            </div>
            <Badge 
              variant={window.status === 'live' ? 'default' : window.status === 'upcoming' ? 'secondary' : 'outline'}
              className="text-sm"
            >
              {window.status === 'live' ? 'En cours' : window.status === 'upcoming' ? 'À venir' : 'Fermé'}
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Disclaimer */}
      <Alert className="border-amber-500/50 bg-amber-500/5">
        <AlertCircle className="h-4 w-4 text-amber-500" />
        <AlertDescription className="text-sm">
          <strong>Note importante:</strong> Il s'agit d'un vote de la communauté / liste de souhaits. Cela ne garantit pas un transfert.
        </AlertDescription>
      </Alert>
    </div>
  )
}



"use client"

import { Calendar, Trophy, Clock } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import type { MercatoWindow } from "@/types"
import { format } from "date-fns"
import { fr } from "date-fns/locale"

interface WindowCardProps {
  window: MercatoWindow
  participantCount?: number
}

export function WindowCard({ window, participantCount }: WindowCardProps) {
  const startDate = new Date(window.startAt)
  const endDate = new Date(window.endAt)
  
  const statusColors = {
    live: "bg-green-500",
    upcoming: "bg-blue-500",
    closed: "bg-gray-500"
  }

  const statusLabels = {
    live: "En cours",
    upcoming: "À venir",
    closed: "Fermé"
  }

  return (
    <Link href={`/mercato/windows/${window.id}`}>
      <Card className="border-0 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer h-full">
        <CardHeader>
          <div className="flex items-start justify-between mb-2">
            <CardTitle className="text-lg">{window.name}</CardTitle>
            <Badge className={statusColors[window.status]}>
              {statusLabels[window.status]}
            </Badge>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Trophy className="h-4 w-4" />
            <span>{window.season}</span>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-3">
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="font-semibold">Début</p>
                <p className="text-muted-foreground">
                  {format(startDate, "d MMMM yyyy", { locale: fr })}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <div>
                <p className="font-semibold">Fin</p>
                <p className="text-muted-foreground">
                  {format(endDate, "d MMMM yyyy", { locale: fr })}
                </p>
              </div>
            </div>
          </div>

          {participantCount !== undefined && (
            <div className="pt-2 border-t">
              <p className="text-sm text-muted-foreground">
                {participantCount.toLocaleString()} {participantCount === 1 ? 'vote' : 'votes'}
              </p>
            </div>
          )}

          <p className="text-sm text-muted-foreground line-clamp-2">
            {window.description}
          </p>
        </CardContent>
      </Card>
    </Link>
  )
}



"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Car, Users, Clock, MapPin, User, Star, AlertCircle } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { goStadiumRepo } from "@/lib/repo/goStadium"
import type { CarpoolPost } from "@/types"
import { format, formatDistanceToNow } from "date-fns"
import { fr } from "date-fns/locale"

interface CarpoolFeedProps {
  matchId: string
}

export function CarpoolFeed({ matchId }: CarpoolFeedProps) {
  const router = useRouter()
  const [posts, setPosts] = useState<CarpoolPost[]>([])
  const [activeTab, setActiveTab] = useState<"all" | "offers" | "requests">("all")

  useEffect(() => {
    loadPosts()
    // Refresh every 30 seconds
    const interval = setInterval(loadPosts, 30000)
    return () => clearInterval(interval)
  }, [matchId])

  const loadPosts = () => {
    const allPosts = goStadiumRepo.getCarpoolPosts(matchId)
    // Sort by: last minute first, then by time
    const sorted = allPosts.sort((a, b) => {
      if (a.lastMinute && !b.lastMinute) return -1
      if (!a.lastMinute && b.lastMinute) return 1
      return new Date(a.departTime).getTime() - new Date(b.departTime).getTime()
    })
    setPosts(sorted)
  }

  const offers = posts.filter(p => p.type === 'offer')
  const requests = posts.filter(p => p.type === 'request')
  const displayedPosts = activeTab === 'all' ? posts : activeTab === 'offers' ? offers : requests

  if (posts.length === 0) {
    return (
      <div className="px-4 py-8 text-center">
        <Car className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
        <p className="text-muted-foreground mb-2">Aucun trajet disponible pour le moment</p>
        <p className="text-sm text-muted-foreground">
          Soyez le premier à proposer ou chercher un trajet!
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as typeof activeTab)} className="px-4">
        <TabsList className="grid w-full grid-cols-3 rounded-xl">
          <TabsTrigger value="all" className="rounded-lg">
            Tous ({posts.length})
          </TabsTrigger>
          <TabsTrigger value="offers" className="rounded-lg">
            Offres ({offers.length})
          </TabsTrigger>
          <TabsTrigger value="requests" className="rounded-lg">
            Demandes ({requests.length})
          </TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="space-y-3 px-4">
        {displayedPosts.map((post) => (
          <Card
            key={post.id}
            className="border-0 shadow-md hover:shadow-lg transition-shadow cursor-pointer"
            onClick={() => router.push(`/go-stadium/${matchId}/carpool/${post.id}`)}
          >
            <CardContent className="p-4">
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 shrink-0">
                    <User className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold truncate">{post.username}</span>
                      {post.userBadge && (
                        <Badge variant="secondary" className="text-xs">
                          {post.userBadge}
                        </Badge>
                      )}
                      {post.userRating && (
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
                          <span className="text-xs">{post.userRating.toFixed(1)}</span>
                        </div>
                      )}
                    </div>
                    {post.userTripsCount && (
                      <p className="text-xs text-muted-foreground">
                        {post.userTripsCount} trajet{post.userTripsCount > 1 ? 's' : ''} réalisé{post.userTripsCount > 1 ? 's' : ''}
                      </p>
                    )}
                  </div>
                </div>
                
                <Badge
                  variant={post.type === 'offer' ? 'default' : 'secondary'}
                  className="shrink-0"
                >
                  {post.type === 'offer' ? 'Offre' : 'Demande'}
                </Badge>
              </div>

              <div className="space-y-2 mb-3">
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="h-4 w-4 text-muted-foreground shrink-0" />
                  <span className="font-medium">{post.fromLabel}</span>
                  <span className="text-muted-foreground">→</span>
                  <span className="font-medium">{post.toLabel}</span>
                </div>
                
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span>
                    {format(new Date(post.departTime), "HH:mm")} • {formatDistanceToNow(new Date(post.departTime), { addSuffix: true, locale: fr })}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-sm">
                  <Users className="h-4 w-4 text-muted-foreground" />
                  <span>
                    {post.type === 'offer' 
                      ? `${post.seats - post.seatsTaken} place${post.seats - post.seatsTaken > 1 ? 's' : ''} disponible${post.seats - post.seatsTaken > 1 ? 's' : ''}`
                      : `${post.seats} place${post.seats > 1 ? 's' : ''} recherchée${post.seats > 1 ? 's' : ''}`
                    }
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-3">
                {post.lastMinute && (
                  <Badge variant="destructive" className="text-xs">
                    Dernière minute
                  </Badge>
                )}
                {post.afterMatch && (
                  <Badge variant="outline" className="text-xs">
                    Retour
                  </Badge>
                )}
                {post.isConvoy && (
                  <Badge variant="outline" className="text-xs">
                    Convoi
                  </Badge>
                )}
                {post.preferences.familyFriendly && (
                  <Badge variant="outline" className="text-xs">
                    Famille
                  </Badge>
                )}
                {post.preferences.accessibility && (
                  <Badge variant="outline" className="text-xs">
                    PMR
                  </Badge>
                )}
                {post.preferences.womenOnly && (
                  <Badge variant="outline" className="text-xs">
                    Femmes uniquement
                  </Badge>
                )}
              </div>

              {post.costSharing && (
                <div className="text-sm text-muted-foreground mb-2">
                  💰 Partage des frais: ~{post.costSharing.estimated}€ {post.costSharing.description}
                </div>
              )}

              <div className="flex items-center justify-between pt-2 border-t">
                <span className="text-xs text-muted-foreground">
                  {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true, locale: fr })}
                </span>
                <Button size="sm" variant="outline" className="rounded-lg">
                  Voir détails
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}


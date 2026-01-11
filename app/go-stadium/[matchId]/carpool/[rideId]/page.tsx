"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { ArrowLeft, Car, Users, Clock, MapPin, User, Star, MessageSquare, CheckCircle, AlertCircle } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { AppShell } from "@/components/fan/app-shell"
import { goStadiumRepo } from "@/lib/repo/goStadium"
import { fanProfileRepo } from "@/lib/repo/fanProfile"
import type { CarpoolPost, CarpoolBooking } from "@/types"
import { format } from "date-fns"
import { fr } from "date-fns/locale"
import Link from "next/link"

export default function CarpoolDetailsPage() {
  const params = useParams()
  const router = useRouter()
  const matchId = params.matchId as string
  const rideId = params.rideId as string

  const [post, setPost] = useState<CarpoolPost | null>(null)
  const [bookings, setBookings] = useState<CarpoolBooking[]>([])
  const [seatsRequested, setSeatsRequested] = useState(1)
  const [message, setMessage] = useState("")

  useEffect(() => {
    const postData = goStadiumRepo.getCarpoolPost(rideId)
    if (!postData || postData.matchId !== matchId) {
      router.push(`/go-stadium/${matchId}`)
      return
    }
    
    setPost(postData)
    const bookingData = goStadiumRepo.getBookings(rideId)
    setBookings(bookingData)
  }, [rideId, matchId, router])

  const handleJoin = () => {
    if (!post) return

    const userProfile = fanProfileRepo.getProfile()
    const availableSeats = post.seats - post.seatsTaken
    
    if (post.type === 'offer' && seatsRequested > availableSeats) {
      alert(`Seulement ${availableSeats} place${availableSeats > 1 ? 's' : ''} disponible${availableSeats > 1 ? 's' : ''}`)
      return
    }

    const booking = goStadiumRepo.createBooking({
      postId: post.id,
      userId: userProfile.userId,
      username: userProfile.username,
      avatar: userProfile.avatar,
      seatsRequested,
      status: 'pending',
      message: message || undefined
    })

    // Update post seats taken
    if (post.type === 'offer') {
      goStadiumRepo.updateCarpoolPost(post.id, {
        seatsTaken: post.seatsTaken + seatsRequested
      })
    }

    alert('Demande envoyée! Le conducteur/passager vous contactera bientôt.')
    router.push(`/go-stadium/${matchId}`)
  }

  if (!post) {
    return (
      <AppShell>
        <div className="min-h-screen bg-gradient-to-b from-background to-secondary/30 pb-24">
          <div className="p-6 text-center">
            <p className="text-muted-foreground">Chargement...</p>
          </div>
        </div>
      </AppShell>
    )
  }

  const userProfile = fanProfileRepo.getProfile()
  const isOwner = post.userId === userProfile.userId
  const availableSeats = post.seats - post.seatsTaken
  const canJoin = !isOwner && post.status === 'active' && (
    post.type === 'offer' ? availableSeats > 0 : true
  )

  return (
    <AppShell>
      <div className="min-h-screen bg-gradient-to-b from-background to-secondary/30 pb-24">
        <div className="p-4 space-y-4">
          {/* Header */}
          <div className="flex items-center gap-3">
            <Link href={`/go-stadium/${matchId}`}>
              <Button variant="ghost" size="sm" className="rounded-xl">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Retour
              </Button>
            </Link>
            <div className="flex-1">
              <h1 className="text-xl font-bold">Détails du trajet</h1>
            </div>
          </div>

          {/* Post Owner */}
          <Card className="border-0 shadow-md">
            <CardContent className="p-4">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <User className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold">{post.username}</span>
                    {post.userBadge && (
                      <Badge variant="secondary" className="text-xs">
                        {post.userBadge}
                      </Badge>
                    )}
                    {post.userRating && (
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
                        <span className="text-sm">{post.userRating.toFixed(1)}</span>
                      </div>
                    )}
                  </div>
                  {post.userTripsCount !== undefined && (
                    <p className="text-xs text-muted-foreground">
                      {post.userTripsCount} trajet{post.userTripsCount > 1 ? 's' : ''} réalisé{post.userTripsCount > 1 ? 's' : ''}
                    </p>
                  )}
                </div>
                <Badge variant={post.type === 'offer' ? 'default' : 'secondary'}>
                  {post.type === 'offer' ? 'Conducteur' : 'Passager'}
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Route Info */}
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Itinéraire
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Départ</p>
                <p className="font-semibold">{post.fromLabel}</p>
                {post.fromAddress && (
                  <p className="text-sm text-muted-foreground">{post.fromAddress}</p>
                )}
              </div>
              <div className="flex items-center gap-2 text-primary">
                <div className="h-px flex-1 bg-primary" />
                <Car className="h-4 w-4" />
                <div className="h-px flex-1 bg-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Arrivée</p>
                <p className="font-semibold">{post.toLabel}</p>
              </div>
            </CardContent>
          </Card>

          {/* Time & Seats */}
          <Card className="border-0 shadow-md">
            <CardContent className="p-4 space-y-3">
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Départ</p>
                  <p className="font-semibold">
                    {format(new Date(post.departTime), "EEEE d MMMM à HH:mm", { locale: fr })}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Users className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">
                    {post.type === 'offer' ? 'Places disponibles' : 'Places recherchées'}
                  </p>
                  <p className="font-semibold">
                    {post.type === 'offer' 
                      ? `${availableSeats} / ${post.seats}`
                      : `${post.seats}`
                    }
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Preferences */}
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle className="text-lg">Préférences</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline">
                  {post.preferences.smoking === 'forbidden' ? 'Non-fumeur' : 
                   post.preferences.smoking === 'allowed' ? 'Fumeur autorisé' : 'Flexible'}
                </Badge>
                {post.preferences.music === 'yes' && <Badge variant="outline">Musique</Badge>}
                {post.preferences.silence && <Badge variant="outline">Silence</Badge>}
                {post.preferences.luggage && <Badge variant="outline">Bagages</Badge>}
                {post.preferences.pets && <Badge variant="outline">Animaux</Badge>}
                {post.preferences.accessibility && <Badge variant="outline">PMR</Badge>}
                {post.preferences.familyFriendly && <Badge variant="outline">Famille</Badge>}
                {post.preferences.womenOnly && <Badge variant="outline">Femmes uniquement</Badge>}
                {post.preferences.merchFriendly && <Badge variant="outline">Drapeaux/Tambours</Badge>}
              </div>
            </CardContent>
          </Card>

          {/* Cost Sharing */}
          {post.costSharing && (
            <Card className="border-0 shadow-md">
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">💰</span>
                  <div>
                    <p className="font-semibold">Partage des frais</p>
                    <p className="text-sm text-muted-foreground">
                      ~{post.costSharing.estimated}€ {post.costSharing.description}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Description */}
          {post.description && (
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="text-lg">Description</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm whitespace-pre-wrap">{post.description}</p>
              </CardContent>
            </Card>
          )}

          {/* Join Form */}
          {canJoin && (
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="text-lg">Rejoindre ce trajet</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {post.type === 'offer' && (
                  <div>
                    <p className="text-sm font-semibold mb-2">Nombre de places</p>
                    <div className="flex items-center gap-4">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => setSeatsRequested(Math.max(1, seatsRequested - 1))}
                        className="rounded-xl"
                      >
                        -
                      </Button>
                      <span className="text-2xl font-bold w-12 text-center">{seatsRequested}</span>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => setSeatsRequested(Math.min(availableSeats, seatsRequested + 1))}
                        className="rounded-xl"
                      >
                        +
                      </Button>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">
                      {availableSeats} place{availableSeats > 1 ? 's' : ''} disponible{availableSeats > 1 ? 's' : ''}
                    </p>
                  </div>
                )}
                
                <div>
                  <p className="text-sm font-semibold mb-2">Message (optionnel)</p>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Bonjour, je souhaite rejoindre votre trajet..."
                    className="w-full rounded-xl border border-input bg-background px-3 py-2 text-sm min-h-20"
                    rows={3}
                  />
                </div>

                <Button
                  onClick={handleJoin}
                  className="w-full rounded-xl"
                  size="lg"
                >
                  <CheckCircle className="mr-2 h-4 w-4" />
                  {post.type === 'offer' ? 'Rejoindre ce trajet' : 'Proposer un trajet'}
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Bookings (for owner) */}
          {isOwner && bookings.length > 0 && (
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="text-lg">Demandes reçues ({bookings.length})</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {bookings.map((booking) => (
                  <div key={booking.id} className="p-3 rounded-lg border">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary">
                        <User className="h-4 w-4" />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-sm">{booking.username}</p>
                        <p className="text-xs text-muted-foreground">
                          {booking.seatsRequested} place{booking.seatsRequested > 1 ? 's' : ''} demandée{booking.seatsRequested > 1 ? 's' : ''}
                        </p>
                      </div>
                      <Badge variant={booking.status === 'accepted' ? 'default' : 'secondary'}>
                        {booking.status === 'pending' ? 'En attente' :
                         booking.status === 'accepted' ? 'Accepté' :
                         booking.status === 'rejected' ? 'Refusé' : 'Annulé'}
                      </Badge>
                    </div>
                    {booking.message && (
                      <p className="text-sm text-muted-foreground mb-2">{booking.message}</p>
                    )}
                    {booking.status === 'pending' && (
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            goStadiumRepo.updateBooking(booking.id, { status: 'accepted' })
                            setBookings(bookings.map(b => b.id === booking.id ? { ...b, status: 'accepted' } : b))
                          }}
                          className="flex-1 rounded-lg"
                        >
                          Accepter
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            goStadiumRepo.updateBooking(booking.id, { status: 'rejected' })
                            setBookings(bookings.map(b => b.id === booking.id ? { ...b, status: 'rejected' } : b))
                          }}
                          className="flex-1 rounded-lg"
                        >
                          Refuser
                        </Button>
                      </div>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </AppShell>
  )
}


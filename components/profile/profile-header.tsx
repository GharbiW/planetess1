"use client"

import { useState } from "react"
import { Camera, Edit2, MapPin, Calendar, Trophy } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import Image from "next/image"
import type { UserProfile } from "@/types"
import { format } from "date-fns"
import { fr } from "date-fns/locale"

interface ProfileHeaderProps {
  profile: UserProfile
  isOwnProfile?: boolean
  onEditClick?: () => void
  onCoverImageChange?: (file: File) => void
  onProfilePictureChange?: (file: File) => void
}

export function ProfileHeader({ 
  profile, 
  isOwnProfile = false, 
  onEditClick,
  onCoverImageChange,
  onProfilePictureChange
}: ProfileHeaderProps) {
  const [coverImageSrc, setCoverImageSrc] = useState(profile.coverImage || 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1200&q=80')
  const [profilePictureSrc, setProfilePictureSrc] = useState(profile.profilePicture || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80')

  const handleCoverImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file && onCoverImageChange) {
      onCoverImageChange(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setCoverImageSrc(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleProfilePictureUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file && onProfilePictureChange) {
      onProfilePictureChange(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setProfilePictureSrc(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const joinedDate = new Date(profile.joinedDate)

  return (
    <Card className="border-0 shadow-md overflow-hidden">
      {/* Cover Image */}
      <div className="relative h-48 md:h-64 w-full bg-gradient-to-br from-primary/20 to-secondary/20">
        {isOwnProfile && (
          <label className="absolute top-4 right-4 cursor-pointer">
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleCoverImageUpload}
            />
            <Button
              size="sm"
              variant="secondary"
              className="rounded-lg shadow-md"
            >
              <Camera className="mr-2 h-4 w-4" />
              Modifier
            </Button>
          </label>
        )}
        {coverImageSrc && (
          <Image
            src={coverImageSrc}
            alt="Cover"
            fill
            className="object-cover"
            priority
          />
        )}
        
        {/* Profile Picture */}
        <div className="absolute -bottom-12 left-4 md:left-8">
          <div className="relative">
            <Avatar className="h-24 w-24 md:h-32 md:w-32 border-4 border-background shadow-xl">
              <AvatarImage src={profilePictureSrc} alt={profile.displayName} />
              <AvatarFallback className="text-2xl bg-primary text-primary-foreground">
                {profile.displayName.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            {isOwnProfile && (
              <label className="absolute bottom-0 right-0 cursor-pointer">
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleProfilePictureUpload}
                />
                <Button
                  size="icon"
                  variant="secondary"
                  className="h-8 w-8 rounded-full shadow-md"
                >
                  <Camera className="h-4 w-4" />
                </Button>
              </label>
            )}
          </div>
        </div>
      </div>

      {/* Profile Info */}
      <CardContent className="pt-16 md:pt-20 pb-6">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
          <div className="space-y-2 flex-1">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl md:text-3xl font-bold">{profile.displayName}</h1>
              {profile.isVerified && (
                <Badge variant="default" className="bg-blue-500">
                  ✓ Vérifié
                </Badge>
              )}
              {profile.badges && profile.badges.length > 0 && (
                <div className="flex gap-1">
                  {profile.badges.map((badge) => (
                    <Badge key={badge} variant="secondary" className="text-xs">
                      {badge === 'premium' ? '⭐ Premium' : badge === 'veteran' ? '🏆 Vétéran' : badge === 'top-fan' ? '🔥 Top Fan' : badge}
                    </Badge>
                  ))}
                </div>
              )}
            </div>
            
            <div className="flex items-center gap-2 text-muted-foreground">
              <span>@{profile.handle}</span>
            </div>

            {profile.bio && (
              <p className="text-sm text-muted-foreground mt-2">{profile.bio}</p>
            )}

            <div className="flex flex-wrap gap-4 mt-4 text-sm text-muted-foreground">
              {profile.location && (
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  <span>{profile.location}</span>
                </div>
              )}
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                <span>Membre depuis {format(joinedDate, "MMMM yyyy", { locale: fr })}</span>
              </div>
              {profile.favoriteSport && (
                <div className="flex items-center gap-1">
                  <Trophy className="h-4 w-4" />
                  <span className="capitalize">{profile.favoriteSport}</span>
                </div>
              )}
            </div>
          </div>

          {isOwnProfile && (
            <Button
              onClick={onEditClick}
              variant="outline"
              className="rounded-xl"
            >
              <Edit2 className="mr-2 h-4 w-4" />
              Modifier le profil
            </Button>
          )}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mt-6 pt-6 border-t">
          <div className="text-center">
            <p className="text-2xl font-bold">{profile.stats.postsCount}</p>
            <p className="text-xs text-muted-foreground">Publications</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold">{profile.stats.friendsCount}</p>
            <p className="text-xs text-muted-foreground">Amis</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold">{profile.stats.followersCount}</p>
            <p className="text-xs text-muted-foreground">Abonnés</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold">{profile.stats.followingCount}</p>
            <p className="text-xs text-muted-foreground">Abonnements</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}


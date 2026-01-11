"use client"

import { useState } from "react"
import { Heart, MessageCircle, Share2, MoreVertical, ThumbsUp } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import Image from "next/image"
import { profileRepo } from "@/lib/repo/profile"
import { useToast } from "@/hooks/use-toast"
import type { FeedPost as FeedPostType } from "@/types"
import { formatDistanceToNow } from "date-fns"
import { fr } from "date-fns/locale"

interface FeedPostProps {
  post: FeedPostType
  isOwnPost?: boolean
  onPostUpdate?: () => void
}

export function FeedPost({ post, isOwnPost = false, onPostUpdate }: FeedPostProps) {
  // Ensure author exists - enrich if missing
  const enrichedPost = { ...post }
  if (!enrichedPost.author) {
    const authorProfile = profileRepo.getProfile(enrichedPost.userId)
    if (authorProfile) {
      enrichedPost.author = {
        id: authorProfile.id,
        handle: authorProfile.handle,
        displayName: authorProfile.displayName,
        profilePicture: authorProfile.profilePicture,
        isVerified: authorProfile.isVerified
      }
    } else {
      // Fallback
      enrichedPost.author = {
        id: enrichedPost.userId,
        handle: 'unknown',
        displayName: 'Utilisateur',
        profilePicture: undefined,
        isVerified: false
      }
    }
  }

  const { toast } = useToast()
  const [liked, setLiked] = useState((enrichedPost.likedBy || []).includes(profileRepo.getCurrentUserId()))
  const [likesCount, setLikesCount] = useState(enrichedPost.likes || 0)
  
  // Use enriched post for rendering
  const displayPost = enrichedPost

  const handleLike = () => {
    const result = profileRepo.toggleLike(displayPost.id)
    setLiked(result.liked)
    setLikesCount(result.likesCount)
    
    if (result.liked) {
      toast({
        title: "Like ajouté",
        description: "Vous avez aimé cette publication",
      })
    }
    onPostUpdate?.()
  }

  const handleComment = () => {
    // TODO: Open comment modal
    toast({
      title: "Fonctionnalité à venir",
      description: "Les commentaires seront bientôt disponibles",
    })
  }

  const handleShare = () => {
    // TODO: Implement share
    toast({
      title: "Fonctionnalité à venir",
      description: "Le partage sera bientôt disponible",
    })
  }

  return (
    <Card className="border-0 shadow-md">
      <CardContent className="p-4 space-y-3">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10">
              <AvatarImage src={displayPost.author.profilePicture} alt={displayPost.author.displayName} />
              <AvatarFallback>
                {displayPost.author.displayName.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div>
              <div className="flex items-center gap-2">
                <p className="font-semibold">{displayPost.author.displayName}</p>
                {displayPost.author.isVerified && (
                  <Badge variant="default" className="bg-blue-500 text-xs px-1 py-0">
                    ✓
                  </Badge>
                )}
              </div>
              <p className="text-xs text-muted-foreground">
                @{displayPost.author.handle} • {formatDistanceToNow(new Date(displayPost.createdAt), { 
                  addSuffix: true, 
                  locale: fr 
                })}
              </p>
            </div>
          </div>
          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg">
            <MoreVertical className="h-4 w-4" />
          </Button>
        </div>

        {/* Content */}
        <div className="space-y-3">
          <p className="text-sm whitespace-pre-wrap">{displayPost.content}</p>
          
          {/* Tags */}
          {displayPost.tags && displayPost.tags.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {displayPost.tags.map(tag => (
                <Badge key={tag} variant="secondary" className="text-xs">
                  #{tag}
                </Badge>
              ))}
            </div>
          )}

          {/* Images */}
          {displayPost.images && displayPost.images.length > 0 && (
            <div className={`grid gap-2 ${
              displayPost.images.length === 1 ? 'grid-cols-1' : 
              displayPost.images.length === 2 ? 'grid-cols-2' : 
              'grid-cols-2'
            }`}>
              {displayPost.images.map((image, index) => (
                <div
                  key={index}
                  className="relative aspect-video rounded-lg overflow-hidden bg-secondary"
                >
                  <Image
                    src={image}
                    alt={`Post image ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          )}

          {/* Location */}
          {displayPost.location && (
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <span>📍</span>
              <span>{displayPost.location}</span>
            </div>
          )}

          {/* Visibility badge */}
          {displayPost.visibility !== 'public' && (
            <Badge variant="outline" className="text-xs">
              {displayPost.visibility === 'friends' ? '👥 Amis seulement' : '🔒 Privé'}
            </Badge>
          )}
        </div>

        {/* Stats */}
        {(displayPost.likes > 0 || displayPost.comments > 0 || displayPost.shares > 0) && (
          <div className="flex items-center gap-4 text-xs text-muted-foreground pt-2 border-t">
            {displayPost.likes > 0 && <span>{displayPost.likes} {displayPost.likes === 1 ? 'like' : 'likes'}</span>}
            {displayPost.comments > 0 && <span>{displayPost.comments} {displayPost.comments === 1 ? 'commentaire' : 'commentaires'}</span>}
            {displayPost.shares > 0 && <span>{displayPost.shares} {displayPost.shares === 1 ? 'partage' : 'partages'}</span>}
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-around pt-2 border-t">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleLike}
            className={`flex-1 rounded-lg ${liked ? 'text-red-500 hover:text-red-600' : ''}`}
          >
            <Heart className={`mr-2 h-4 w-4 ${liked ? 'fill-red-500' : ''}`} />
            J'aime ({likesCount})
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleComment}
            className="flex-1 rounded-lg"
          >
            <MessageCircle className="mr-2 h-4 w-4" />
            Commenter ({displayPost.comments || 0})
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleShare}
            className="flex-1 rounded-lg"
          >
            <Share2 className="mr-2 h-4 w-4" />
            Partager ({displayPost.shares || 0})
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}


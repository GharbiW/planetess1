"use client"

import { useState, useEffect } from "react"
import { Users, MessageCircle } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { PageHeader } from "@/components/page-header"
import { BottomNav } from "@/components/bottom-nav"
import { PostForm } from "@/components/profile/post-form"
import { FeedPost } from "@/components/profile/feed-post"
import { profileRepo } from "@/lib/repo/profile"
import { useLanguage } from "@/lib/language-context"
import type { FeedPost as FeedPostType, UserProfile } from "@/types"

export default function CommunityPage() {
  const { t } = useLanguage()
  const [posts, setPosts] = useState<FeedPostType[]>([])
  const [currentProfile, setCurrentProfile] = useState<UserProfile | null>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    
    try {
      const profile = profileRepo.getCurrentProfile()
      setCurrentProfile(profile)
      
      // Get all posts (from friends + public posts)
      const allPosts = profileRepo.getFeedPosts()
      // Show public posts and posts from friends
      const communityPosts = allPosts.filter(p => 
        p.visibility === 'public' || 
        (p.visibility === 'friends' && profileRepo.areFriends(profile.id, p.userId)) ||
        p.userId === profile.id
      )
      setPosts(communityPosts)
    } catch (error) {
      console.error('Error loading community data:', error)
    }
  }, [])

  useEffect(() => {
    const updateFeed = () => {
      if (currentProfile) {
        const allPosts = profileRepo.getFeedPosts()
        const communityPosts = allPosts.filter(p => 
          p.visibility === 'public' || 
          (p.visibility === 'friends' && profileRepo.areFriends(currentProfile.id, p.userId)) ||
          p.userId === currentProfile.id
        )
        setPosts(communityPosts)
      }
    }

    const globalWindow = typeof globalThis !== 'undefined' ? globalThis.window : undefined
    if (globalWindow) {
      globalWindow.addEventListener('feedUpdated', updateFeed)
    }
    
    return () => {
      if (globalWindow) {
        globalWindow.removeEventListener('feedUpdated', updateFeed)
      }
    }
  }, [currentProfile])

  if (!currentProfile) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background to-secondary/30 pb-24">
        <PageHeader title={t("fanCommunity")} subtitle="Découvrez ce que partage la communauté" />
        <div className="p-6 text-center">
          <p className="text-muted-foreground">Chargement...</p>
        </div>
        <BottomNav />
      </div>
    )
  }

  const handlePostCreated = () => {
    const allPosts = profileRepo.getFeedPosts()
    const communityPosts = allPosts.filter(p => 
      p.visibility === 'public' || 
      (p.visibility === 'friends' && profileRepo.areFriends(currentProfile.id, p.userId)) ||
      p.userId === currentProfile.id
    )
    setPosts(communityPosts)
    
    // Update profile stats
    const updatedProfile = profileRepo.getCurrentProfile()
    setCurrentProfile(updatedProfile)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/30 pb-24">
      <PageHeader 
        title={t("fanCommunity")} 
        subtitle="Découvrez ce que partage la communauté" 
      />

      <div className="p-4 space-y-4">
        {/* Post Form */}
        <PostForm 
          currentProfile={currentProfile}
          onPostCreated={handlePostCreated}
        />

        {/* Community Feed */}
        {posts.length === 0 ? (
          <Card className="border-0 shadow-md">
            <CardContent className="p-8 text-center">
              <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
              <p className="text-muted-foreground">
                Aucune publication pour le moment
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                Soyez le premier à partager avec la communauté!
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {posts.map((post) => (
              <FeedPost 
                key={post.id} 
                post={post} 
                isOwnPost={post.userId === currentProfile.id}
                onPostUpdate={handlePostCreated}
              />
            ))}
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  )
}

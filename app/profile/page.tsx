"use client"

import { useState, useEffect } from "react"
import { MessageCircle, Settings } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PageHeader } from "@/components/page-header"
import { BottomNav } from "@/components/bottom-nav"
import { ProfileHeader } from "@/components/profile/profile-header"
import { PostForm } from "@/components/profile/post-form"
import { FeedPost } from "@/components/profile/feed-post"
import { FriendsList } from "@/components/profile/friends-list"
import { profileRepo } from "@/lib/repo/profile"
import { useRouter } from "next/navigation"
import { useLanguage } from "@/lib/language-context"
import type { UserProfile, FeedPost as FeedPostType } from "@/types"

export default function ProfilePage() {
  const { t } = useLanguage()
  const router = useRouter()
  const [currentProfile, setCurrentProfile] = useState<UserProfile | null>(null)
  const [posts, setPosts] = useState<FeedPostType[]>([])
  const [activeTab, setActiveTab] = useState("feed")

  useEffect(() => {
    const profile = profileRepo.getCurrentProfile()
    setCurrentProfile(profile)
    
    // For profile page, show user's own posts
    const userPosts = profileRepo.getFeedPosts()
    const ownPosts = userPosts.filter(p => p.userId === profile.id)
    setPosts(ownPosts)
  }, [])

  useEffect(() => {
    const updateFeed = () => {
      if (currentProfile) {
        const userPosts = profileRepo.getFeedPosts()
        // Show own posts on profile page
        const ownPosts = userPosts.filter(p => p.userId === currentProfile.id)
        setPosts(ownPosts)
        
        // Also update profile stats
        const updatedProfile = profileRepo.getCurrentProfile()
        setCurrentProfile(updatedProfile)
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
        <PageHeader title={t("profile")} subtitle="Mon profil" />
        <div className="p-6 text-center">
          <p className="text-muted-foreground">Chargement...</p>
        </div>
        <BottomNav />
      </div>
    )
  }

  const handlePostCreated = () => {
    const userPosts = profileRepo.getFeedPosts()
    const ownPosts = userPosts.filter(p => p.userId === currentProfile.id)
    setPosts(ownPosts)
    // Update profile stats
    const updatedProfile = profileRepo.getCurrentProfile()
    setCurrentProfile(updatedProfile)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/30 pb-24">
      <PageHeader title={t("profile")} subtitle={currentProfile.displayName} />

      <div className="space-y-4">
        {/* Profile Header */}
        <ProfileHeader 
          profile={currentProfile} 
          isOwnProfile={true}
          onEditClick={() => {
            // TODO: Open edit profile modal
          }}
        />

        {/* Quick Actions */}
        <div className="px-4 flex gap-2">
          <Button
            variant="outline"
            onClick={() => router.push('/messages')}
            className="flex-1 rounded-xl"
          >
            <MessageCircle className="mr-2 h-4 w-4" />
            Messages
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              // TODO: Open settings
            }}
            className="flex-1 rounded-xl"
          >
            <Settings className="mr-2 h-4 w-4" />
            Paramètres
          </Button>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <div className="sticky top-16 z-40 glass border-b border-border/50">
            <div className="px-4 pt-4">
              <TabsList className="grid w-full grid-cols-3 rounded-2xl bg-secondary p-1">
                <TabsTrigger value="feed" className="rounded-xl">
                  Feed
                </TabsTrigger>
                <TabsTrigger value="friends" className="rounded-xl">
                  Amis
                </TabsTrigger>
                <TabsTrigger value="settings" className="rounded-xl">
                  Paramètres
                </TabsTrigger>
              </TabsList>
            </div>
          </div>

          {/* Feed Tab */}
          <TabsContent value="feed" className="mt-4 space-y-4 px-4">
            {/* Post Form */}
            <PostForm 
              currentProfile={currentProfile}
              onPostCreated={handlePostCreated}
            />

            {/* Feed Posts */}
            {posts.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground mb-2">Aucune publication pour le moment</p>
                <p className="text-sm text-muted-foreground">
                  Commencez à partager avec la communauté!
                </p>
              </div>
            ) : (
              posts.map((post) => (
                <FeedPost 
                  key={post.id} 
                  post={post} 
                  isOwnPost={post.userId === currentProfile.id}
                  onPostUpdate={handlePostCreated}
                />
              ))
            )}
          </TabsContent>

          {/* Friends Tab */}
          <TabsContent value="friends" className="mt-4 px-4">
            <FriendsList currentUserId={currentProfile.id} />
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="mt-4 px-4">
            <div className="space-y-4">
              <div className="text-center py-12">
                <p className="text-muted-foreground">Paramètres à venir</p>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      <BottomNav />
    </div>
  )
}

"use client"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  Settings,
  Trophy,
  Star,
  Calendar,
  MapPin,
  Crown,
  ChevronRight,
  ChevronLeft,
  Heart,
  MessageCircle,
  Users,
  Share2,
  ArrowLeft,
  UserPlus,
  MoreHorizontal,
  ThumbsUp,
  Medal,
  TrendingUp,
  Flame,
  CheckCircle,
  Lock,
  User,
  Image as ImageIcon
} from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BottomNav } from "@/components/bottom-nav"
import { useLanguage } from "@/lib/language-context"
import { staggerContainer, staggerItem } from "@/lib/animations"

// All profiles data
const profiles: Record<string, {
  id: string
  name: string
  username: string
  character: string
  normalPhoto: string
  cover: string
  bio: string
  location: string
  memberSince: string
  isPremium: boolean
  isVerified: boolean
  stats: {
    posts: number
    friends: number
    points: number
    badges: number
  }
  posts: Array<{
    id: string
    content: string
    image: string
    likes: number
    comments: number
    shares: number
    timeAgo: string
    liked: boolean
  }>
}> = {
  "karim-toumi": {
    id: "karim-toumi",
    name: "Karim Toumi",
    username: "@karim_ess",
    character: "https://i.postimg.cc/ncSR4rqk/Karim-Toumi.png",
    normalPhoto: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80",
    cover: "https://i.postimg.cc/W1bV3dTB/background2.jpg",
    bio: "ESS till I die! 🔴⭐ | Ultra since 2015 | Stadium is my second home",
    location: "Sousse, Tunisia",
    memberSince: "Mar 2019",
    isPremium: true,
    isVerified: true,
    stats: { posts: 128, friends: 567, points: 15420, badges: 12 },
    posts: [
      {
        id: "1",
        content: "Derby day! The atmosphere is unreal. ESS vs CSS - this is what we live for! 🔴🔥",
        image: "https://i.postimg.cc/nhcxzXpP/background4.jpg",
        likes: 456,
        comments: 89,
        shares: 34,
        timeAgo: "3 hours ago",
        liked: false,
      },
      {
        id: "2",
        content: "Another victory, another celebration! 3 points secured 💪",
        image: "https://i.postimg.cc/W1bV3dTB/background2.jpg",
        likes: 234,
        comments: 45,
        shares: 12,
        timeAgo: "Yesterday",
        liked: true,
      },
    ]
  },
  "salim-manai": {
    id: "salim-manai",
    name: "Salim Manai",
    username: "@salim_supporter",
    character: "https://i.postimg.cc/yYpQmx0X/Salim-Manai.png",
    normalPhoto: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&q=80",
    cover: "https://i.postimg.cc/fRTsLVM4/background3.jpg",
    bio: "Following ESS across Africa and beyond 🌍 | Traveler | Supporter",
    location: "Monastir, Tunisia",
    memberSince: "Jun 2020",
    isPremium: false,
    isVerified: false,
    stats: { posts: 67, friends: 234, points: 11230, badges: 6 },
    posts: [
      {
        id: "1",
        content: "Traveled 500km to watch the match. Worth every kilometer! 🚗⚽",
        image: "https://i.postimg.cc/fRTsLVM4/background3.jpg",
        likes: 189,
        comments: 34,
        shares: 8,
        timeAgo: "2 days ago",
        liked: false,
      },
    ]
  },
  "mohamed-ali": {
    id: "mohamed-ali",
    name: "Mohamed Ali",
    username: "@med_ess_fan",
    character: "https://i.postimg.cc/BQ7YTb2B/Ahmed-Missaoui.png",
    normalPhoto: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&q=80",
    cover: "https://i.postimg.cc/nhcxzXpP/background4.jpg",
    bio: "Proud father of 2 ESS fans 👨‍👧‍👦 | Season ticket since 2008",
    location: "Sousse, Tunisia",
    memberSince: "Jan 2021",
    isPremium: true,
    isVerified: true,
    stats: { posts: 45, friends: 189, points: 9870, badges: 8 },
    posts: [
      {
        id: "1",
        content: "Teaching my kids about our club's glorious history. The legacy continues! 🏆",
        image: "https://i.postimg.cc/nhcxzXpP/background4.jpg",
        likes: 345,
        comments: 67,
        shares: 23,
        timeAgo: "1 day ago",
        liked: true,
      },
    ]
  },
}

// User badges
const userBadges = [
  { id: "1", name: "Superfan", icon: Star, color: "bg-yellow-500/20 text-yellow-400" },
  { id: "2", name: "First Match", icon: Trophy, color: "bg-[#C1070A]/20 text-[#C1070A]" },
  { id: "3", name: "Community", icon: Users, color: "bg-blue-500/20 text-blue-400" },
]

export default function FriendProfilePage() {
  const { t, direction } = useLanguage()
  const params = useParams()
  const router = useRouter()
  const profileId = params.id as string
  
  const ChevronIcon = direction === "rtl" ? ChevronLeft : ChevronRight

  const [showCharacter, setShowCharacter] = useState(true) // Default to character view
  const [isFollowing, setIsFollowing] = useState(false)
  const [localPosts, setLocalPosts] = useState(profiles[profileId]?.posts || [])

  const profile = profiles[profileId]

  if (!profile) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-foreground/60 mb-4">Profile not found</p>
          <Button onClick={() => router.back()} className="bg-[#C1070A]">
            Go Back
          </Button>
        </div>
      </div>
    )
  }

  const toggleLike = (postId: string) => {
    setLocalPosts(prev => prev.map(post => 
      post.id === postId 
        ? { ...post, liked: !post.liked, likes: post.liked ? post.likes - 1 : post.likes + 1 }
        : post
    ))
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header with Back Button */}
      <header className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between p-4">
        <Button 
          size="icon" 
          variant="ghost" 
          onClick={() => router.back()}
          className="h-10 w-10 rounded-xl bg-background/30 backdrop-blur-sm text-foreground hover:bg-background/50"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <Button 
          size="icon" 
          variant="ghost" 
          className="h-10 w-10 rounded-xl bg-background/30 backdrop-blur-sm text-foreground hover:bg-background/50"
        >
          <MoreHorizontal className="h-5 w-5" />
        </Button>
      </header>

      {/* Cover Photo - Panoramic Stadium Background */}
      <div className="relative h-56 overflow-hidden">
        <img 
          src={profile.cover}
          alt="Stadium Cover"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black" />
      </div>

      {/* Profile Picture - Toggle between 3D Character and Normal Photo */}
      <div className="relative px-4 -mt-44">
        <div className="relative flex justify-center">
          {/* Character/Photo Container */}
          <div className="relative">
            {/* Glow Effect */}
            <div className="absolute inset-0 blur-3xl bg-[#C1070A]/40 rounded-full scale-90" />
            
            {/* 3D Character or Normal Photo - 20% bigger */}
            <div className="relative w-64 h-64">
              {showCharacter ? (
                <img 
                  src={profile.character}
                  alt={profile.name}
                  className="w-full h-full object-contain drop-shadow-2xl"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <img 
                    src={profile.normalPhoto}
                    alt={profile.name}
                    className="w-48 h-48 rounded-full object-cover border-4 border-black shadow-xl"
                  />
                </div>
              )}
            </div>
            
            {/* Premium Badge */}
            {profile.isPremium && (
              <div className="absolute top-2 right-2 w-10 h-10 rounded-full bg-yellow-500 flex items-center justify-center shadow-lg shadow-yellow-500/30">
                <Crown className="h-5 w-5 text-black" />
              </div>
            )}
            
            {/* Toggle View Button */}
            <button 
              onClick={() => setShowCharacter(!showCharacter)}
              className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-muted backdrop-blur-sm flex items-center justify-center shadow-lg border border-white/20"
            >
              {showCharacter ? (
                <User className="h-5 w-5 text-white" />
              ) : (
                <ImageIcon className="h-5 w-5 text-white" />
              )}
            </button>
          </div>
        </div>

        {/* Profile Info */}
        <div className="text-center mt-4">
          <div className="flex items-center justify-center gap-1.5 mb-1">
            <h2 className="text-xl font-bold text-white">{profile.name}</h2>
            {profile.isVerified && (
              <CheckCircle className="h-5 w-5 text-[#C1070A] fill-[#C1070A]" />
            )}
          </div>
          <p className="text-xs text-muted-foreground mb-2">{profile.username}</p>
          <p className="text-sm text-foreground/70 mb-3 max-w-xs mx-auto">{profile.bio}</p>

          {/* Location & Member Since */}
          <div className="flex items-center justify-center gap-4 text-[10px] text-muted-foreground mb-4">
            <div className="flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              <span>{profile.location}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              <span>Member since {profile.memberSince}</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-center gap-3">
            <Button 
              onClick={() => setIsFollowing(!isFollowing)}
              className={`rounded-xl h-10 ${
                isFollowing 
                  ? "bg-muted hover:bg-white/20 text-white" 
                  : "bg-[#C1070A] hover:bg-[#951013] text-white"
              }`}
            >
              {isFollowing ? (
                <>
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Following
                </>
              ) : (
                <>
                  <UserPlus className="h-4 w-4 mr-2" />
                  Follow
                </>
              )}
            </Button>
            <Button 
              variant="outline" 
              className="rounded-xl bg-muted border-border text-foreground h-10"
            >
              <MessageCircle className="h-4 w-4 mr-2" />
              Message
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-2 mt-6">
          <div className="premium-card rounded-xl p-3 text-center">
            <p className="text-lg font-bold text-white">{profile.stats.posts}</p>
            <p className="text-[10px] text-muted-foreground">Posts</p>
          </div>
          <div className="premium-card rounded-xl p-3 text-center">
            <p className="text-lg font-bold text-white">{profile.stats.friends}</p>
            <p className="text-[10px] text-muted-foreground">Friends</p>
          </div>
          <div className="premium-card rounded-xl p-3 text-center">
            <p className="text-lg font-bold text-[#C1070A]">{profile.stats.points.toLocaleString()}</p>
            <p className="text-[10px] text-muted-foreground">Points</p>
          </div>
          <div className="premium-card rounded-xl p-3 text-center">
            <p className="text-lg font-bold text-yellow-500">{profile.stats.badges}</p>
            <p className="text-[10px] text-muted-foreground">Badges</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-4 mt-6">
        <Tabs defaultValue="posts">
          <TabsList className="grid w-full grid-cols-2 rounded-xl bg-muted p-1 h-11">
            <TabsTrigger 
              value="posts" 
              className="rounded-lg text-xs data-[state=active]:bg-[#C1070A] data-[state=active]:text-white"
            >
              Posts
            </TabsTrigger>
            <TabsTrigger 
              value="badges" 
              className="rounded-lg text-xs data-[state=active]:bg-[#C1070A] data-[state=active]:text-white"
            >
              Badges
            </TabsTrigger>
          </TabsList>

          {/* POSTS TAB - Facebook Style */}
          <TabsContent value="posts" className="mt-4">
            <motion.div 
              className="space-y-4"
              variants={staggerContainer}
              initial="initial"
              animate="animate"
            >
              {localPosts.map((post) => (
                <motion.div 
                  key={post.id} 
                  variants={staggerItem}
                  className="premium-card rounded-xl overflow-hidden"
                >
                  {/* Post Header */}
                  <div className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {/* Normal Photo in posts, not character */}
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={profile.normalPhoto} alt={profile.name} />
                        <AvatarFallback>{profile.name[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-sm font-semibold text-white">{profile.name}</span>
                          {profile.isVerified && (
                            <CheckCircle className="h-3.5 w-3.5 text-[#C1070A] fill-[#C1070A]" />
                          )}
                        </div>
                        <span className="text-[10px] text-muted-foreground">{post.timeAgo}</span>
                      </div>
                    </div>
                    <button className="text-muted-foreground">
                      <MoreHorizontal className="h-5 w-5" />
                    </button>
                  </div>

                  {/* Post Content */}
                  <p className="px-4 pb-3 text-sm text-white/80">{post.content}</p>

                  {/* Post Image */}
                  {post.image && (
                    <div className="relative aspect-[16/9]">
                      <img 
                        src={post.image} 
                        alt="" 
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  {/* Post Stats */}
                  <div className="px-4 py-2 flex items-center justify-between text-[10px] text-muted-foreground border-b border-white/5">
                    <span>{post.likes} likes</span>
                    <div className="flex items-center gap-3">
                      <span>{post.comments} comments</span>
                      <span>{post.shares} shares</span>
                    </div>
                  </div>

                  {/* Post Actions */}
                  <div className="px-4 py-3 flex items-center justify-around">
                    <button 
                      onClick={() => toggleLike(post.id)}
                      className={`flex items-center gap-2 ${
                        post.liked ? "text-[#C1070A]" : "text-foreground/60"
                      }`}
                    >
                      <ThumbsUp className={`h-5 w-5 ${post.liked ? "fill-current" : ""}`} />
                      <span className="text-xs font-medium">Like</span>
                    </button>
                    <button className="flex items-center gap-2 text-foreground/60">
                      <MessageCircle className="h-5 w-5" />
                      <span className="text-xs font-medium">Comment</span>
                    </button>
                    <button className="flex items-center gap-2 text-foreground/60">
                      <Share2 className="h-5 w-5" />
                      <span className="text-xs font-medium">Share</span>
                    </button>
                  </div>
                </motion.div>
              ))}

              {localPosts.length === 0 && (
                <div className="premium-card rounded-xl p-8 text-center">
                  <p className="text-muted-foreground">No posts yet</p>
                </div>
              )}
            </motion.div>
          </TabsContent>

          {/* BADGES TAB */}
          <TabsContent value="badges" className="mt-4">
            <motion.div 
              className="grid grid-cols-3 gap-3"
              variants={staggerContainer}
              initial="initial"
              animate="animate"
            >
              {userBadges.map((badge) => {
                const Icon = badge.icon
                return (
                  <motion.div
                    key={badge.id}
                    variants={staggerItem}
                    className="premium-card rounded-xl p-4 flex flex-col items-center gap-2"
                  >
                    <div className={`w-12 h-12 rounded-xl ${badge.color} flex items-center justify-center`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="text-[10px] text-foreground/70 text-center">{badge.name}</span>
                  </motion.div>
                )
              })}
              
              {/* Locked badges */}
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={`locked-${i}`}
                  variants={staggerItem}
                  className="premium-card rounded-xl p-4 flex flex-col items-center gap-2 opacity-50"
                >
                  <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center">
                    <Lock className="h-6 w-6 text-white/30" />
                  </div>
                  <span className="text-[10px] text-muted-foreground text-center">Locked</span>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>

      <BottomNav />
    </div>
  )
}

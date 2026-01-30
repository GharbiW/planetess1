"use client"

import { useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  Settings,
  Edit3,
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
  Camera,
  Bell,
  Lock,
  Globe,
  LogOut,
  CheckCircle,
  MoreHorizontal,
  ThumbsUp,
  Medal,
  TrendingUp,
  Flame,
  User,
  Image as ImageIcon
} from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Switch } from "@/components/ui/switch"
import { BottomNav } from "@/components/bottom-nav"
import { useLanguage } from "@/lib/language-context"
import { LanguageSelector } from "@/components/language-selector"
import { PremiumBurgerMenu } from "@/components/premium/burger-menu"
import { staggerContainer, staggerItem, cardPress } from "@/lib/animations"

// Main profile - Lotfi Baccouche
const mainProfile = {
  name: "Lotfi Baccouche",
  username: "@lotfi_ess_fan",
  character: "https://i.postimg.cc/BQ7YTb2B/Ahmed-Missaoui.png",
  normalPhoto: "https://i.postimg.cc/MZgcQXw3/471807938-10162805171908969-1165344105477722477-n-1.jpg",
  cover: "https://i.postimg.cc/VkLw6Jm2/background1.jpg",
  bio: "Proud ESS supporter since 2010 🔴⭐ | Season ticket holder | Always at the stadium!",
  location: "Sousse, Tunisia",
  memberSince: "Jan 2020",
  isPremium: true,
}

const userStats = {
  posts: 45,
  friends: 234,
  points: 1250,
  badges: 8,
}

// Facebook-style posts with images
const userPosts = [
  {
    id: "1",
    content: "What an incredible match tonight! The atmosphere at Stade Olympique was electric ⚡🔴 ESS 3-1 CSS - We're unstoppable this season!",
    image: "https://i.postimg.cc/nhcxzXpP/background4.jpg",
    likes: 234,
    comments: 45,
    shares: 12,
    timeAgo: "2 hours ago",
    liked: true,
  },
  {
    id: "2",
    content: "Match day vibes! Ready to support our boys 🔴⭐ #ESSForever #Sousse",
    image: "https://i.postimg.cc/fRTsLVM4/background3.jpg",
    likes: 156,
    comments: 23,
    shares: 8,
    timeAgo: "Yesterday",
    liked: false,
  },
  {
    id: "3",
    content: "Throwback to the legendary victory in the African Champions League! This club means everything to me 🏆",
    image: "https://i.postimg.cc/W1bV3dTB/background2.jpg",
    likes: 892,
    comments: 78,
    shares: 45,
    timeAgo: "3 days ago",
    liked: true,
  },
]

const userBadges = [
  { id: "1", name: "Superfan", icon: Star, color: "bg-yellow-500/20 text-yellow-400" },
  { id: "2", name: "First Match", icon: Trophy, color: "bg-[#C1070A]/20 text-[#C1070A]" },
  { id: "3", name: "Community", icon: Users, color: "bg-blue-500/20 text-blue-400" },
]

// Supporters League Leaderboard - with profile links
const leagueLeaderboard = [
  { rank: 1, name: "Karim Toumi", id: "karim-toumi", character: "https://i.postimg.cc/ncSR4rqk/Karim-Toumi.png", points: 15420, trend: "up", streak: 12 },
  { rank: 2, name: "Lotfi Baccouche", id: null, character: "https://i.postimg.cc/BQ7YTb2B/Ahmed-Missaoui.png", points: 12580, trend: "up", streak: 8, isCurrentUser: true },
  { rank: 3, name: "Salim Manai", id: "salim-manai", character: "https://i.postimg.cc/yYpQmx0X/Salim-Manai.png", points: 11230, trend: "down", streak: 5 },
  { rank: 4, name: "Youssef Ben Ali", id: null, character: "https://i.postimg.cc/BQ7YTb2B/Ahmed-Missaoui.png", points: 10890, trend: "same", streak: 3 },
  { rank: 5, name: "Mohamed Ali", id: "mohamed-ali", character: "https://i.postimg.cc/BQ7YTb2B/Ahmed-Missaoui.png", points: 9870, trend: "up", streak: 6 },
  { rank: 6, name: "Hamza Mejri", id: null, character: "https://i.postimg.cc/yYpQmx0X/Salim-Manai.png", points: 8540, trend: "down", streak: 2 },
  { rank: 7, name: "Omar Sassi", id: null, character: "https://i.postimg.cc/BQ7YTb2B/Ahmed-Missaoui.png", points: 7890, trend: "up", streak: 4 },
  { rank: 8, name: "Firas Bouazizi", id: null, character: "https://i.postimg.cc/ncSR4rqk/Karim-Toumi.png", points: 6750, trend: "same", streak: 1 },
]

// Friends with different characters - id matches the route
const friends = [
  { 
    id: "karim-toumi", 
    name: "Karim Toumi", 
    character: "https://i.postimg.cc/ncSR4rqk/Karim-Toumi.png",
    normalPhoto: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80",
    cover: "https://i.postimg.cc/W1bV3dTB/background2.jpg",
    verified: true 
  },
  { 
    id: "salim-manai", 
    name: "Salim Manai", 
    character: "https://i.postimg.cc/yYpQmx0X/Salim-Manai.png",
    normalPhoto: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&q=80",
    cover: "https://i.postimg.cc/fRTsLVM4/background3.jpg",
    verified: false 
  },
  { 
    id: "mohamed-ali", 
    name: "Mohamed Ali", 
    character: "https://i.postimg.cc/BQ7YTb2B/Ahmed-Missaoui.png",
    normalPhoto: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&q=80",
    cover: "https://i.postimg.cc/nhcxzXpP/background4.jpg",
    verified: true 
  },
]

export default function ProfilePage() {
  const { t, direction } = useLanguage()
  const ChevronIcon = direction === "rtl" ? ChevronLeft : ChevronRight

  const [notifications, setNotifications] = useState(true)
  const [privateAccount, setPrivateAccount] = useState(false)
  const [localPosts, setLocalPosts] = useState(userPosts)
  const [showCharacter, setShowCharacter] = useState(true) // Toggle between 3D character and normal photo

  const toggleLike = (postId: string) => {
    setLocalPosts(prev => prev.map(post => 
      post.id === postId 
        ? { ...post, liked: !post.liked, likes: post.liked ? post.likes - 1 : post.likes + 1 }
        : post
    ))
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header with Settings */}
      <header className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between p-4">
        <PremiumBurgerMenu />
        <Sheet>
          <SheetTrigger asChild>
            <Button 
              size="icon" 
              variant="ghost" 
              className="h-10 w-10 rounded-xl bg-background/30 backdrop-blur-sm text-foreground hover:bg-background/50"
            >
              <Settings className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-full sm:max-w-sm bg-card border-l border-border p-0">
            <SheetHeader className="p-6 border-b border-border">
              <SheetTitle className="text-foreground">{t("settings")}</SheetTitle>
            </SheetHeader>
            <div className="p-6 space-y-6">
              {/* Language */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Globe className="h-5 w-5 text-foreground/60" />
                  <span className="text-sm text-white">{t("language")}</span>
                </div>
                <LanguageSelector />
              </div>

              {/* Notifications */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Bell className="h-5 w-5 text-foreground/60" />
                  <span className="text-sm text-white">{t("notifications")}</span>
                </div>
                <Switch 
                  checked={notifications} 
                  onCheckedChange={setNotifications}
                  className="data-[state=checked]:bg-[#C1070A]"
                />
              </div>

              {/* Private Account */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Lock className="h-5 w-5 text-foreground/60" />
                  <span className="text-sm text-white">Private Account</span>
                </div>
                <Switch 
                  checked={privateAccount} 
                  onCheckedChange={setPrivateAccount}
                  className="data-[state=checked]:bg-[#C1070A]"
                />
              </div>

              {/* Premium */}
              <button className="w-full p-4 rounded-xl bg-[#C1070A] hover:bg-[#951013] transition-colors">
                <div className="flex items-center gap-3">
                  <Crown className="h-5 w-5 text-white" />
                  <div className="text-left">
                    <p className="text-sm font-semibold text-white">Go Premium</p>
                    <p className="text-[10px] text-foreground/70">Unlock all features</p>
                  </div>
                </div>
              </button>

              {/* Logout */}
              <button className="w-full flex items-center gap-3 p-3 rounded-xl bg-muted hover:bg-muted transition-colors text-[#C1070A]">
                <LogOut className="h-5 w-5" />
                <span className="text-sm font-medium">{t("logout")}</span>
              </button>
            </div>
          </SheetContent>
        </Sheet>
      </header>

      {/* Cover Photo - Panoramic Stadium Background */}
      <div className="relative h-56 overflow-hidden">
        <img 
          src={mainProfile.cover}
          alt="Stadium Cover"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black" />
        
        {/* Edit Cover Button */}
        <button className="absolute bottom-3 right-3 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-background/50 backdrop-blur-sm text-foreground text-[10px] font-medium">
          <Camera className="h-3 w-3" />
          Edit Cover
        </button>
      </div>

      {/* 3D Character Profile Picture - 2/3 of cover height */}
      <div className="relative px-4 -mt-44">
        <div className="relative flex justify-center">
          {/* Character Container */}
          <div className="relative">
            {/* Glow Effect */}
            <div className="absolute inset-0 blur-3xl bg-[#C1070A]/40 rounded-full scale-90" />
            
            {/* 3D Character or Normal Photo - 20% bigger */}
            <div className="relative w-64 h-64">
              {showCharacter ? (
                <img 
                  src={mainProfile.character}
                  alt={mainProfile.name}
                  className="w-full h-full object-contain drop-shadow-2xl"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <img 
                    src={mainProfile.normalPhoto}
                    alt={mainProfile.name}
                    className="w-48 h-48 rounded-full object-cover border-4 border-black shadow-xl"
                  />
                </div>
              )}
            </div>
            
            {/* Premium Badge */}
            {mainProfile.isPremium && (
              <div className="absolute top-2 right-2 w-10 h-10 rounded-full bg-yellow-500 flex items-center justify-center shadow-lg shadow-yellow-500/30">
                <Crown className="h-5 w-5 text-black" />
              </div>
            )}
            
            {/* Toggle View Button */}
            <button 
              onClick={() => setShowCharacter(!showCharacter)}
              className="absolute bottom-4 left-4 w-10 h-10 rounded-full bg-muted backdrop-blur-sm flex items-center justify-center shadow-lg border border-white/20"
              title={showCharacter ? "Show photo" : "Show character"}
            >
              {showCharacter ? (
                <User className="h-5 w-5 text-white" />
              ) : (
                <ImageIcon className="h-5 w-5 text-white" />
              )}
            </button>
            
            {/* Edit Character Button - Links to Customization */}
            <Link href="/profile/customize">
              <button className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-[#C1070A] flex items-center justify-center shadow-lg hover:bg-[#951013] transition-colors">
                <Camera className="h-5 w-5 text-white" />
              </button>
            </Link>
          </div>
        </div>

        {/* Profile Info */}
        <div className="text-center mt-4">
          <div className="flex items-center justify-center gap-1.5 mb-1">
            <h2 className="text-xl font-bold text-white">{mainProfile.name}</h2>
            <CheckCircle className="h-5 w-5 text-[#C1070A] fill-[#C1070A]" />
          </div>
          <p className="text-xs text-muted-foreground mb-2">{mainProfile.username}</p>
          <p className="text-sm text-foreground/70 mb-3 max-w-xs mx-auto">{mainProfile.bio}</p>

          {/* Location & Member Since */}
          <div className="flex items-center justify-center gap-4 text-[10px] text-muted-foreground mb-4">
            <div className="flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              <span>{mainProfile.location}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              <span>Member since {mainProfile.memberSince}</span>
            </div>
          </div>

{/* Edit Button */}
          <Link href="/profile/customize">
            <Button 
              variant="outline" 
              className="rounded-xl bg-muted border-border text-foreground h-10"
            >
              <Edit3 className="h-4 w-4 mr-2" />
              Edit Profile
            </Button>
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-2 mt-6">
          <div className="premium-card rounded-xl p-3 text-center">
            <p className="text-lg font-bold text-white">{userStats.posts}</p>
            <p className="text-[10px] text-muted-foreground">Posts</p>
          </div>
          <div className="premium-card rounded-xl p-3 text-center">
            <p className="text-lg font-bold text-white">{userStats.friends}</p>
            <p className="text-[10px] text-muted-foreground">Friends</p>
          </div>
          <div className="premium-card rounded-xl p-3 text-center">
            <p className="text-lg font-bold text-[#C1070A]">{userStats.points}</p>
            <p className="text-[10px] text-muted-foreground">Points</p>
          </div>
          <div className="premium-card rounded-xl p-3 text-center">
            <p className="text-lg font-bold text-yellow-500">{userStats.badges}</p>
            <p className="text-[10px] text-muted-foreground">Badges</p>
          </div>
        </div>
        </div>

        {/* Tabs */}
      <div className="px-4 mt-6">
        <Tabs defaultValue="posts">
          <TabsList className="grid w-full grid-cols-4 rounded-xl bg-muted p-1 h-11">
            <TabsTrigger 
              value="posts" 
              className="rounded-lg text-xs data-[state=active]:bg-[#C1070A] data-[state=active]:text-white"
            >
              Posts
            </TabsTrigger>
            <TabsTrigger 
              value="league" 
              className="rounded-lg text-xs data-[state=active]:bg-[#C1070A] data-[state=active]:text-white"
            >
              League
                </TabsTrigger>
            <TabsTrigger 
              value="friends" 
              className="rounded-lg text-xs data-[state=active]:bg-[#C1070A] data-[state=active]:text-white"
            >
              Friends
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
                      <div className="relative w-10 h-10">
                        <img 
                          src={mainProfile.character}
                          alt={mainProfile.name}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-sm font-semibold text-white">{mainProfile.name}</span>
                          <CheckCircle className="h-3.5 w-3.5 text-[#C1070A] fill-[#C1070A]" />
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
            </motion.div>
          </TabsContent>

          {/* LEAGUE TAB - Supporters Leaderboard */}
          <TabsContent value="league" className="mt-4">
            {/* League Header */}
            <div className="premium-card rounded-xl p-4 mb-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#C1070A]">
                  <Trophy className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">ESS Supporters League</h3>
                  <p className="text-[10px] text-muted-foreground">Season 2024/25 • Week 15</p>
                </div>
              </div>
              
              {/* Your Position */}
              <div className="bg-[#C1070A]/10 rounded-xl p-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold text-[#C1070A]">#2</span>
                  <span className="text-xs text-foreground/70">Your Position</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">Points</p>
                    <p className="text-sm font-bold text-white">12,580</p>
                  </div>
                  <div className="flex items-center gap-1 text-green-400">
                    <TrendingUp className="h-4 w-4" />
                    <span className="text-xs font-bold">+340</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Leaderboard */}
            <motion.div 
              className="space-y-2"
              variants={staggerContainer}
              initial="initial"
              animate="animate"
            >
              {leagueLeaderboard.map((player) => {
                const content = (
                  <div className={`premium-card rounded-xl p-3 flex items-center gap-3 ${
                    player.isCurrentUser ? "ring-1 ring-[#C1070A]" : ""
                  } ${player.rank <= 3 ? "bg-gradient-to-r from-white/5 to-transparent" : ""} ${
                    player.id && !player.isCurrentUser ? "hover:ring-1 hover:ring-white/20 transition-all cursor-pointer" : ""
                  }`}>
                    {/* Rank */}
                    <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                      player.rank === 1 ? "bg-yellow-500" :
                      player.rank === 2 ? "bg-gray-400" :
                      player.rank === 3 ? "bg-amber-700" :
                      "bg-muted"
                    }`}>
                      {player.rank <= 3 ? (
                        player.rank === 1 ? <Crown className="h-4 w-4 text-black" /> :
                        <Medal className="h-4 w-4 text-white" />
                      ) : (
                        <span className="text-xs font-bold text-white">{player.rank}</span>
                      )}
                    </div>

                    {/* Character */}
                    <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center overflow-hidden">
                      <img 
                        src={player.character}
                        alt={player.name}
                        className="w-8 h-8 object-contain"
                      />
                    </div>

                    {/* Name & Streak */}
                    <div className="flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className={`text-sm font-semibold ${player.isCurrentUser ? "text-[#C1070A]" : "text-foreground"}`}>
                          {player.name}
                        </span>
                        {player.isCurrentUser && (
                          <span className="px-1.5 py-0.5 rounded text-[8px] bg-[#C1070A] text-white font-bold">YOU</span>
                        )}
                      </div>
                      <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                        <Flame className="h-3 w-3 text-orange-400" />
                        <span>{player.streak} day streak</span>
                      </div>
                    </div>

                    {/* Points & Trend */}
                    <div className="text-right">
                      <p className="text-sm font-bold text-white">{player.points.toLocaleString()}</p>
                      <div className={`flex items-center justify-end gap-0.5 text-[10px] ${
                        player.trend === "up" ? "text-green-400" :
                        player.trend === "down" ? "text-red-400" :
                        "text-muted-foreground/70"
                      }`}>
                        {player.trend === "up" && <TrendingUp className="h-3 w-3" />}
                        {player.trend === "down" && <TrendingUp className="h-3 w-3 rotate-180" />}
                        {player.trend === "same" && <span>—</span>}
                      </div>
                    </div>
                  </div>
                )

                return (
                  <motion.div key={player.rank} variants={staggerItem}>
                    {player.id && !player.isCurrentUser ? (
                      <Link href={`/profile/${player.id}`}>{content}</Link>
                    ) : (
                      content
                    )}
                  </motion.div>
                )
              })}
            </motion.div>

            {/* How to Earn Points */}
            <div className="premium-card rounded-xl p-4 mt-4">
              <h4 className="text-xs font-semibold text-foreground mb-3">How to Earn Points</h4>
              <div className="space-y-2 text-[10px] text-foreground/60">
                <div className="flex items-center justify-between">
                  <span>• Attend a match</span>
                  <span className="text-[#C1070A] font-bold">+500 pts</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>• Post in community</span>
                  <span className="text-[#C1070A] font-bold">+50 pts</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>• Complete daily quiz</span>
                  <span className="text-[#C1070A] font-bold">+100 pts</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>• Invite a friend</span>
                  <span className="text-[#C1070A] font-bold">+200 pts</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>• Daily login streak</span>
                  <span className="text-[#C1070A] font-bold">+25 pts/day</span>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* FRIENDS TAB - With 3D Characters */}
          <TabsContent value="friends" className="mt-4 space-y-3">
            <motion.div 
              className="space-y-3"
              variants={staggerContainer}
              initial="initial"
              animate="animate"
            >
              {friends.map((friend) => (
                <motion.div 
                  key={friend.id}
                  variants={staggerItem}
                >
                  <Link href={`/profile/${friend.id}`}>
                    <div className="premium-card rounded-xl overflow-hidden hover:ring-1 hover:ring-white/20 transition-all">
                      {/* Friend Cover Preview */}
                      <div className="relative h-16">
                        <img 
                          src={friend.cover}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0A0A0A]" />
                      </div>
                      
                      <div className="p-3 flex items-center justify-between -mt-8 relative">
                        <div className="flex items-center gap-3">
                          {/* Friend Character */}
                          <div className="relative w-14 h-14 bg-background/50 rounded-xl p-1 backdrop-blur-sm">
                            <img 
                              src={friend.character}
                              alt={friend.name}
                              className="w-full h-full object-contain"
                            />
                          </div>
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className="text-sm font-semibold text-white">{friend.name}</span>
                              {friend.verified && (
                                <CheckCircle className="h-3.5 w-3.5 text-[#C1070A] fill-[#C1070A]" />
                              )}
                            </div>
                            <span className="text-[10px] text-muted-foreground">ESS Fan</span>
                          </div>
                        </div>
                        <div className="px-3 py-1.5 rounded-lg bg-muted border border-border text-foreground text-xs">
                          View Profile
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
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

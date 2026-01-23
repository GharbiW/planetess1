"use client"

import { useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  Plus,
  Heart,
  MessageCircle,
  Share2,
  ThumbsUp,
  Bookmark,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Users,
  Radio,
  Mic,
  Video,
  ChevronRight,
  ChevronLeft,
  MoreHorizontal,
  CheckCircle
} from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BottomNav } from "@/components/bottom-nav"
import { PageHeader } from "@/components/page-header"
import { useLanguage } from "@/lib/language-context"
import { staggerContainer, staggerItem, cardPress } from "@/lib/animations"

// User profiles - normal photos for feed, character for profile pages
const userProfiles: Record<string, {
  id: string | null
  name: string
  normalPhoto: string
  character: string
  verified: boolean
}> = {
  ahmed: {
    id: null, // Main user, no link
    name: "Lotfi Baccouche",
    normalPhoto: "https://i.postimg.cc/MZgcQXw3/471807938-10162805171908969-1165344105477722477-n-1.jpg",
    character: "https://i.postimg.cc/BQ7YTb2B/Ahmed-Missaoui.png",
    verified: true,
  },
  karim: {
    id: "karim-toumi",
    name: "Karim Toumi",
    normalPhoto: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&q=80",
    character: "https://i.postimg.cc/ncSR4rqk/Karim-Toumi.png",
    verified: true,
  },
  salim: {
    id: "salim-manai",
    name: "Salim Manai",
    normalPhoto: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&q=80",
    character: "https://i.postimg.cc/yYpQmx0X/Salim-Manai.png",
    verified: false,
  },
  official: {
    id: null,
    name: "ESS Official",
    normalPhoto: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=150&q=80",
    character: "https://i.postimg.cc/BQ7YTb2B/Ahmed-Missaoui.png",
    verified: true,
  },
  yasmine: {
    id: "yasmine-benali",
    name: "Yasmine Benali",
    normalPhoto: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80",
    character: "",
    verified: false,
  },
  mohamed: {
    id: "mohamed-slimani",
    name: "Mohamed Slimani",
    normalPhoto: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80",
    character: "",
    verified: true,
  },
  amira: {
    id: "amira-trabelsi",
    name: "Amira Trabelsi",
    normalPhoto: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80",
    character: "",
    verified: false,
  },
  omar: {
    id: "omar-khelifi",
    name: "Omar Khelifi",
    normalPhoto: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&q=80",
    character: "",
    verified: true,
  },
  fatma: {
    id: "fatma-hamdi",
    name: "Fatma Hamdi",
    normalPhoto: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&q=80",
    character: "",
    verified: false,
  },
  rachid: {
    id: "rachid-bouazizi",
    name: "Rachid Bouazizi",
    normalPhoto: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&q=80",
    character: "",
    verified: true,
  },
  leila: {
    id: "leila-mansouri",
    name: "Leila Mansouri",
    normalPhoto: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&q=80",
    character: "",
    verified: false,
  },
  sami: {
    id: "sami-gharbi",
    name: "Sami Gharbi",
    normalPhoto: "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=150&q=80",
    character: "",
    verified: true,
  },
}

const backgrounds = {
  bg1: "https://i.postimg.cc/VkLw6Jm2/background1.jpg",
  bg2: "https://i.postimg.cc/W1bV3dTB/background2.jpg",
  bg3: "https://i.postimg.cc/fRTsLVM4/background3.jpg",
  bg4: "https://i.postimg.cc/nhcxzXpP/background4.jpg",
}

// Stories data with NORMAL photos (not 3D characters)
const stories = [
  { id: "create", isCreate: true },
  { id: "1", profileKey: "ahmed", user: "Lotfi B.", photo: userProfiles.ahmed.normalPhoto, viewed: false, isVerified: true },
  { id: "2", profileKey: "karim", user: "Karim T.", photo: userProfiles.karim.normalPhoto, viewed: false, isVerified: true, profileId: "karim-toumi" },
  { id: "3", profileKey: "salim", user: "Salim M.", photo: userProfiles.salim.normalPhoto, viewed: true, profileId: "salim-manai" },
  { id: "4", profileKey: "official", user: "ESS Official", photo: userProfiles.official.normalPhoto, viewed: false, isVerified: true },
]

// Feed posts with NORMAL photos (not 3D characters) - EXPANDED
const posts = [
  {
    id: "1",
    user: { ...userProfiles.ahmed },
    content: "What a match! The atmosphere at the stadium was incredible tonight. ESS forever! 🔴⭐",
    image: backgrounds.bg4,
    likes: 234,
    comments: 45,
    timeAgo: "2h ago",
    liked: false,
    bookmarked: false,
  },
  {
    id: "2",
    user: { ...userProfiles.karim },
    content: "Training day! The team is working hard for the next match. Can't wait to see them play again.",
    image: backgrounds.bg3,
    likes: 156,
    comments: 23,
    timeAgo: "5h ago",
    liked: true,
    bookmarked: false,
  },
  {
    id: "3",
    user: { ...userProfiles.salim },
    content: "🏆 Throwback to our historic victory in the African Champions League! Forever in our hearts.",
    image: backgrounds.bg2,
    likes: 1245,
    comments: 234,
    timeAgo: "1d ago",
    liked: false,
    bookmarked: true,
  },
  {
    id: "4",
    user: { ...userProfiles.yasmine },
    content: "Just got my new ESS jersey! Can't wait to wear it at the next match. The quality is amazing! 🔴⚪",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80",
    likes: 89,
    comments: 12,
    timeAgo: "3h ago",
    liked: false,
    bookmarked: false,
  },
  {
    id: "5",
    user: { ...userProfiles.mohamed },
    content: "Derby day vibes! The whole city is buzzing. Let's go ESS! 💪 Yalla Nejm!",
    image: "https://images.unsplash.com/photo-1459865264687-595d652de67e?w=800&q=80",
    likes: 567,
    comments: 98,
    timeAgo: "6h ago",
    liked: true,
    bookmarked: false,
  },
  {
    id: "6",
    user: { ...userProfiles.official },
    content: "📢 Official announcement: New signing confirmed! Welcome to the family! 🔴⭐",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&q=80",
    likes: 1234,
    comments: 234,
    timeAgo: "8h ago",
    liked: false,
    bookmarked: true,
  },
  {
    id: "7",
    user: { ...userProfiles.amira },
    content: "Match highlights from last night! What a performance! 🔥⚽",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80",
    likes: 445,
    comments: 67,
    timeAgo: "10h ago",
    liked: true,
    bookmarked: false,
  },
  {
    id: "8",
    user: { ...userProfiles.omar },
    content: "Behind the scenes at training! The dedication of our players is incredible. Proud to be an ESS fan! ⭐",
    image: "https://images.unsplash.com/photo-1526232761682-d26e03ac148e?w=800&q=80",
    likes: 312,
    comments: 45,
    timeAgo: "12h ago",
    liked: false,
    bookmarked: false,
  },
  {
    id: "9",
    user: { ...userProfiles.fatma },
    content: "New season, new hopes! Let's support our team through thick and thin. Yalla Nejm! 🔴⚪",
    image: null,
    likes: 178,
    comments: 34,
    timeAgo: "14h ago",
    liked: false,
    bookmarked: false,
  },
  {
    id: "10",
    user: { ...userProfiles.rachid },
    content: "Memories from the 2007 Champions League final! What a night that was! 🏆🇹🇳",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80",
    likes: 892,
    comments: 156,
    timeAgo: "1d ago",
    liked: true,
    bookmarked: true,
  },
  {
    id: "11",
    user: { ...userProfiles.leila },
    content: "Fan meetup was amazing! Great to connect with fellow ESS supporters. The community is everything! ❤️",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
    likes: 234,
    comments: 56,
    timeAgo: "1d ago",
    liked: false,
    bookmarked: false,
  },
  {
    id: "12",
    user: { ...userProfiles.sami },
    content: "Tactical analysis: How we dominated the midfield last match. Great coaching! 📊⚽",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80",
    likes: 445,
    comments: 89,
    timeAgo: "1d ago",
    liked: true,
    bookmarked: false,
  },
  {
    id: "13",
    user: { ...userProfiles.karim },
    content: "Youth academy talent! The future looks bright for ESS. These kids are amazing! 🌟",
    image: "https://images.unsplash.com/photo-1526232761682-d26e03ac148e?w=800&q=80",
    likes: 678,
    comments: 123,
    timeAgo: "2d ago",
    liked: false,
    bookmarked: true,
  },
  {
    id: "14",
    user: { ...userProfiles.yasmine },
    content: "Match day preparation! Getting ready to cheer for our team. Nothing beats this feeling! 🔴⚪",
    image: "https://images.unsplash.com/photo-1459865264687-595d652de67e?w=800&q=80",
    likes: 189,
    comments: 23,
    timeAgo: "2d ago",
    liked: false,
    bookmarked: false,
  },
  {
    id: "15",
    user: { ...userProfiles.mohamed },
    content: "Centenary celebrations were incredible! 100 years of history, 100 years of passion! 🎉⭐",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
    likes: 1234,
    comments: 234,
    timeAgo: "3d ago",
    liked: true,
    bookmarked: true,
  },
  {
    id: "16",
    user: { ...userProfiles.salim },
    content: "Supporting from abroad! ESS fans worldwide unite! 🌍🔴⚪",
    image: "https://images.unsplash.com/photo-1488085061387-422e29b40080?w=800&q=80",
    likes: 456,
    comments: 78,
    timeAgo: "3d ago",
    liked: false,
    bookmarked: false,
  },
  {
    id: "17",
    user: { ...userProfiles.amira },
    content: "New merchandise arrived! The collection keeps getting better. Love it! 🛍️",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80",
    likes: 267,
    comments: 45,
    timeAgo: "4d ago",
    liked: false,
    bookmarked: false,
  },
  {
    id: "18",
    user: { ...userProfiles.omar },
    content: "Stadium tour was amazing! Got to see the locker room and the pitch. Dream come true! ⚽",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80",
    likes: 389,
    comments: 67,
    timeAgo: "4d ago",
    liked: true,
    bookmarked: false,
  },
  {
    id: "19",
    user: { ...userProfiles.fatma },
    content: "Community service day with ESS fans! Giving back to our city. Proud to be part of this family! ❤️",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
    likes: 523,
    comments: 89,
    timeAgo: "5d ago",
    liked: false,
    bookmarked: true,
  },
  {
    id: "20",
    user: { ...userProfiles.rachid },
    content: "Legendary players reunion! So many memories shared. ESS family forever! 🏆",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80",
    likes: 1456,
    comments: 234,
    timeAgo: "5d ago",
    liked: true,
    bookmarked: true,
  },
]

// Reels data with NORMAL photos
const reels = [
  { id: "1", video: backgrounds.bg4, user: "Lotfi B.", photo: userProfiles.ahmed.normalPhoto, caption: "Best goal of the season! 🔥", likes: "12.5K", comments: "456", verified: true },
  { id: "2", video: backgrounds.bg3, user: "Karim T.", photo: userProfiles.karim.normalPhoto, caption: "Training vibes ⚽", likes: "8.9K", comments: "234", verified: true, profileId: "karim-toumi" },
  { id: "3", video: backgrounds.bg2, user: "Salim M.", photo: userProfiles.salim.normalPhoto, caption: "Match day atmosphere!", likes: "5.6K", comments: "123", profileId: "salim-manai" },
]

// Audio rooms with NORMAL photos
const audioRooms = [
  { 
    id: "1", 
    club: "ESS Fans Club", 
    topic: "Match Analysis: ESS vs CSS", 
    host: { name: "Lotfi B.", photo: userProfiles.ahmed.normalPhoto, verified: true },
    speakers: 4,
    listeners: 234,
    isLive: true
  },
  { 
    id: "2", 
    club: "Tunisian Football Talk", 
    topic: "Transfer Rumors Discussion", 
    host: { name: "Karim T.", photo: userProfiles.karim.normalPhoto, verified: true, profileId: "karim-toumi" },
    speakers: 6,
    listeners: 189,
    isLive: true
  },
  { 
    id: "3", 
    club: "ESS Ultras", 
    topic: "Upcoming Derby Predictions", 
    host: { name: "Salim M.", photo: userProfiles.salim.normalPhoto, verified: false, profileId: "salim-manai" },
    speakers: 3,
    listeners: 156,
    isLive: false
  },
]

export default function CommunityPage() {
  const { t, direction } = useLanguage()
  const ChevronIcon = direction === "rtl" ? ChevronLeft : ChevronRight
  
  const [activeTab, setActiveTab] = useState<"feed" | "reels" | "rooms">("feed")
  const [localPosts, setLocalPosts] = useState(posts)
  const [currentReelIndex, setCurrentReelIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isMuted, setIsMuted] = useState(true)

  const toggleLike = (postId: string) => {
    setLocalPosts(prev => prev.map(post => 
      post.id === postId 
        ? { ...post, liked: !post.liked, likes: post.liked ? post.likes - 1 : post.likes + 1 }
        : post
    ))
  }

  const toggleBookmark = (postId: string) => {
    setLocalPosts(prev => prev.map(post => 
      post.id === postId 
        ? { ...post, bookmarked: !post.bookmarked }
        : post
    ))
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      <PageHeader title={t("fanCommunity") || "Community"} showBack />

      <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as any)} className="w-full">
        <div className="px-4 pb-4">
          <TabsList className="grid w-full grid-cols-3 rounded-xl bg-muted p-1 h-11">
            <TabsTrigger 
              value="feed" 
              className="rounded-lg text-xs data-[state=active]:bg-[#C1070A] data-[state=active]:text-white"
            >
              Feed
            </TabsTrigger>
            <TabsTrigger 
              value="reels" 
              className="rounded-lg text-xs data-[state=active]:bg-[#C1070A] data-[state=active]:text-white flex items-center gap-1"
            >
              <Video className="h-3 w-3" />
              Reels
            </TabsTrigger>
            <TabsTrigger 
              value="rooms" 
              className="rounded-lg text-xs data-[state=active]:bg-[#C1070A] data-[state=active]:text-white flex items-center gap-1"
            >
              <Radio className="h-3 w-3" />
              Rooms
            </TabsTrigger>
          </TabsList>
        </div>

        {/* FEED TAB */}
        <TabsContent value="feed" className="mt-0 space-y-4">
          {/* Stories Row with NORMAL Photos */}
          <div className="px-4">
            <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2">
              {stories.map((story) => (
                <div key={story.id} className="flex flex-col items-center gap-1.5 flex-shrink-0">
                  {story.isCreate ? (
                    <button className="relative">
                      <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
                        <Plus className="h-6 w-6 text-foreground/60" />
                      </div>
                      <span className="absolute bottom-0 right-0 w-5 h-5 rounded-full bg-[#C1070A] flex items-center justify-center">
                        <Plus className="h-3 w-3 text-white" />
                      </span>
                    </button>
                  ) : (
                    <button className={`p-0.5 rounded-full ${
                      story.viewed 
                        ? "bg-white/20" 
                        : "bg-gradient-to-tr from-[#C1070A] to-[#951013]"
                    }`}>
                      <div className="p-0.5 bg-background rounded-full">
                        {/* Normal photo in story circle */}
                        <Avatar className="w-14 h-14">
                          <AvatarImage src={story.photo} alt={story.user} />
                          <AvatarFallback>{story.user?.[0]}</AvatarFallback>
                        </Avatar>
                      </div>
                    </button>
                  )}
                  <span className="text-[10px] text-foreground/60 w-16 text-center truncate">
                    {story.isCreate ? "Add Story" : story.user}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Create Post with Normal Photo */}
          <div className="px-4">
            <div className="premium-card rounded-xl p-4 flex items-center gap-3">
              <Avatar className="w-10 h-10">
                <AvatarImage src={userProfiles.ahmed.normalPhoto} alt="You" />
                <AvatarFallback>A</AvatarFallback>
              </Avatar>
              <button className="flex-1 text-left px-4 py-2.5 rounded-xl bg-muted text-sm text-muted-foreground/70">
                What's on your mind?
              </button>
            </div>
          </div>

          {/* Posts with Normal Photos - Clickable to Profile */}
          <motion.div 
            className="px-4 space-y-4"
            variants={staggerContainer}
            initial="initial"
            animate="animate"
          >
            {localPosts.map((post) => (
              <motion.div key={post.id} variants={staggerItem}>
                <div className="premium-card rounded-xl overflow-hidden">
                  {/* Header with Normal Photo - Clickable */}
                  <div className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {post.user.id ? (
                        <Link href={`/profile/${post.user.id}`}>
                          <Avatar className="w-10 h-10 cursor-pointer hover:ring-2 hover:ring-[#C1070A] transition-all">
                            <AvatarImage src={post.user.normalPhoto} alt={post.user.name} />
                            <AvatarFallback>{post.user.name[0]}</AvatarFallback>
                          </Avatar>
                        </Link>
                      ) : (
                        <Avatar className="w-10 h-10">
                          <AvatarImage src={post.user.normalPhoto} alt={post.user.name} />
                          <AvatarFallback>{post.user.name[0]}</AvatarFallback>
                        </Avatar>
                      )}
                      <div>
                        <div className="flex items-center gap-1.5">
                          {post.user.id ? (
                            <Link href={`/profile/${post.user.id}`}>
                              <span className="text-sm font-semibold text-foreground hover:underline cursor-pointer">{post.user.name}</span>
                            </Link>
                          ) : (
                            <span className="text-sm font-semibold text-foreground">{post.user.name}</span>
                          )}
                          {post.user.verified && (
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

                  {/* Content */}
                  <p className="px-4 pb-3 text-sm text-foreground">{post.content}</p>

                  {/* Image */}
                  {post.image && (
                    <div className="relative aspect-[4/3]">
                      <img src={post.image} alt="" className="w-full h-full object-cover" />
                    </div>
                  )}

                  {/* Actions */}
                  <div className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <button 
                        onClick={() => toggleLike(post.id)}
                        className={`flex items-center gap-1.5 ${
                          post.liked ? "text-[#C1070A]" : "text-foreground/60"
                        }`}
                      >
                        <Heart className={`h-5 w-5 ${post.liked ? "fill-current" : ""}`} />
                        <span className="text-xs">{post.likes}</span>
                      </button>
                      <button className="flex items-center gap-1.5 text-foreground/60">
                        <MessageCircle className="h-5 w-5" />
                        <span className="text-xs">{post.comments}</span>
                      </button>
                      <button className="text-foreground/60">
                        <Share2 className="h-5 w-5" />
                      </button>
                    </div>
                    <button 
                      onClick={() => toggleBookmark(post.id)}
                      className={post.bookmarked ? "text-[#C1070A]" : "text-foreground/60"}
                    >
                      <Bookmark className={`h-5 w-5 ${post.bookmarked ? "fill-current" : ""}`} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </TabsContent>

        {/* REELS TAB with Normal Photos */}
        <TabsContent value="reels" className="mt-0">
          <div className="relative h-[calc(100vh-200px)]">
            {reels.map((reel, index) => (
              <motion.div
                key={reel.id}
                className={`absolute inset-0 ${index === currentReelIndex ? "block" : "hidden"}`}
              >
                {/* Video */}
                <div className="relative h-full bg-background">
                  <img
                    src={reel.video}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60" />

                  {/* Controls */}
                  <button 
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    {!isPlaying && (
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
                        <Play className="h-8 w-8 text-foreground fill-white" />
                      </div>
                    )}
                  </button>

                  {/* Side Actions */}
                  <div className="absolute right-4 bottom-32 flex flex-col items-center gap-6">
                    {/* User Photo - Clickable to Profile */}
                    {reel.profileId ? (
                      <Link href={`/profile/${reel.profileId}`}>
                        <Avatar className="w-12 h-12 border-2 border-[#C1070A] cursor-pointer hover:scale-110 transition-transform">
                          <AvatarImage src={reel.photo} alt={reel.user} />
                          <AvatarFallback>{reel.user[0]}</AvatarFallback>
                        </Avatar>
                      </Link>
                    ) : (
                      <Avatar className="w-12 h-12 border-2 border-[#C1070A]">
                        <AvatarImage src={reel.photo} alt={reel.user} />
                        <AvatarFallback>{reel.user[0]}</AvatarFallback>
                      </Avatar>
                    )}
                    <button className="flex flex-col items-center gap-1 text-white">
                      <Heart className="h-7 w-7" />
                      <span className="text-[10px]">{reel.likes}</span>
                    </button>
                    <button className="flex flex-col items-center gap-1 text-white">
                      <MessageCircle className="h-7 w-7" />
                      <span className="text-[10px]">{reel.comments}</span>
                    </button>
                    <button className="text-foreground">
                      <Share2 className="h-7 w-7" />
                    </button>
                    <button 
                      onClick={() => setIsMuted(!isMuted)}
                      className="text-foreground"
                    >
                      {isMuted ? <VolumeX className="h-6 w-6" /> : <Volume2 className="h-6 w-6" />}
                    </button>
                  </div>

                  {/* User Info - Clickable to Profile */}
                  <div className="absolute left-4 right-20 bottom-8">
                    <div className="flex items-center gap-2 mb-2">
                      {reel.profileId ? (
                        <Link href={`/profile/${reel.profileId}`}>
                          <span className="text-sm font-semibold text-foreground hover:underline cursor-pointer">@{reel.user}</span>
                        </Link>
                      ) : (
                        <span className="text-sm font-semibold text-white">@{reel.user}</span>
                      )}
                      {reel.verified && (
                        <CheckCircle className="h-4 w-4 text-[#C1070A] fill-[#C1070A]" />
                      )}
                    </div>
                    <p className="text-sm text-white/80">{reel.caption}</p>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Navigation */}
            <div className="absolute right-4 top-4 flex flex-col gap-2">
              {reels.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentReelIndex(index)}
                  className={`w-1 h-8 rounded-full transition-all ${
                    index === currentReelIndex ? "bg-[#C1070A]" : "bg-white/30"
                  }`}
                />
              ))}
            </div>
          </div>
        </TabsContent>

        {/* ROOMS TAB with Normal Photos */}
        <TabsContent value="rooms" className="px-4 space-y-4">
          {/* Start Room Button */}
          <Button className="w-full rounded-xl bg-[#C1070A] hover:bg-[#951013] h-12">
            <Mic className="h-4 w-4 mr-2" />
            Start a Room
          </Button>

          {/* Rooms List with Normal Photos */}
          <motion.div 
            className="space-y-3"
            variants={staggerContainer}
            initial="initial"
            animate="animate"
          >
            {audioRooms.map((room) => (
              <motion.div key={room.id} variants={staggerItem}>
                <motion.div
                  variants={cardPress}
                  whileTap="tap"
                  className="premium-card rounded-xl p-4"
                >
                  {/* Header */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-muted-foreground uppercase">{room.club}</span>
                      {room.isLive && (
                        <div className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#C1070A]/20">
                          <span className="w-1 h-1 rounded-full bg-[#C1070A] animate-pulse-live" />
                          <span className="text-[9px] text-[#C1070A] font-bold">LIVE</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Topic */}
                  <h3 className="text-sm font-semibold text-foreground mb-3">{room.topic}</h3>

                  {/* Host with Normal Photo - Clickable */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {room.host.profileId ? (
                        <Link href={`/profile/${room.host.profileId}`}>
                          <Avatar className="w-10 h-10 cursor-pointer hover:ring-2 hover:ring-[#C1070A] transition-all">
                            <AvatarImage src={room.host.photo} alt={room.host.name} />
                            <AvatarFallback>{room.host.name[0]}</AvatarFallback>
                          </Avatar>
                        </Link>
                      ) : (
                        <Avatar className="w-10 h-10">
                          <AvatarImage src={room.host.photo} alt={room.host.name} />
                          <AvatarFallback>{room.host.name[0]}</AvatarFallback>
                        </Avatar>
                      )}
                      <div>
                        <div className="flex items-center gap-1">
                          {room.host.profileId ? (
                            <Link href={`/profile/${room.host.profileId}`}>
                              <span className="text-xs text-foreground hover:underline cursor-pointer">{room.host.name}</span>
                            </Link>
                          ) : (
                            <span className="text-xs text-white">{room.host.name}</span>
                          )}
                          {room.host.verified && (
                            <CheckCircle className="h-3 w-3 text-[#C1070A] fill-[#C1070A]" />
                          )}
                        </div>
                        <span className="text-[10px] text-muted-foreground/70">Host</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-[10px] text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Mic className="h-3 w-3" />
                        <span>{room.speakers}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        <span>{room.listeners}</span>
                      </div>
                    </div>
                  </div>

                  {/* Join Button */}
                  <Button 
                    variant="outline" 
                    className="w-full mt-4 rounded-xl bg-muted border-border text-foreground h-10"
                  >
                    Join Room
                  </Button>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </TabsContent>
      </Tabs>

      <BottomNav />
    </div>
  )
}

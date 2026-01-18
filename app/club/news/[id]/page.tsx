"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  ArrowLeft,
  Clock,
  Calendar,
  Share2,
  Bookmark,
  MessageCircle,
  Flame,
  Heart,
  Sparkles,
  ChevronRight,
  Send
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { useLanguage } from "@/lib/language-context"
import { fadeIn, slideUp, staggerContainer, staggerItem } from "@/lib/animations"

// Mock news data
const mockNews = [
  { 
    id: "1", 
    title: "ESS secures crucial victory against CSS in derby clash",
    excerpt: "A dominant performance saw the team claim all three points in front of 25,000 fans.",
    content: `
      <p>In a thrilling encounter at the Stade Olympique de Sousse, Étoile du Sahel delivered a masterclass performance to secure a commanding 3-1 victory over rivals CS Sfaxien.</p>
      
      <p>The match began with high intensity from both sides, but it was ESS who drew first blood through Moussa Senghor in the 23rd minute. The striker latched onto a brilliant through ball from Fedi Ben Choug and slotted home with precision.</p>
      
      <p>CSS tried to respond but found the ESS defense in impeccable form. Just before halftime, Cristo doubled the lead with a stunning strike from outside the box that left the goalkeeper with no chance.</p>
      
      <p>The second half saw CSS pull one back through Harzi in the 55th minute, giving their fans hope of a comeback. However, substitute Mohamed Rayane Anane sealed the victory in the 67th minute with a clinical finish.</p>
      
      <p>Head Coach praised the team's performance: "This was a complete display. The players executed the game plan perfectly, and the fans played their part in creating an incredible atmosphere."</p>
      
      <p>With this victory, ESS moves up to third place in the Ligue 1 standings, just two points behind Club Africain and five behind leaders Espérance ST.</p>
    `,
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1200&q=80",
    category: "Matchday",
    readingTime: 4,
    author: { name: "Ahmed Ben Ali", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80" },
    date: "January 17, 2026",
    commentCount: 45,
    reactions: { fire: 234, heart: 156, wow: 89 },
  },
  { 
    id: "2", 
    title: "New signing arrives: Cedrik Gbo joins the squad",
    excerpt: "The talented midfielder has signed with the club.",
    content: `
      <p>Étoile du Sahel has announced the signing of highly-rated midfielder Cedrik Gbo from Côte d'Ivoire.</p>
      
      <p>The 23-year-old defensive midfielder has joined the club and strengthens the midfield options.</p>
      
      <p>Gbo, who impressed with his technical ability and defensive skills, expressed his excitement at joining ESS: "This is a dream come true. I've always admired this club and its passionate supporters."</p>
      
      <p>The sporting director commented: "Cedrik is a quality player who will add depth to our squad. His defensive awareness and work rate make him perfect for our style of play."</p>
    `,
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=1200&q=80",
    category: "Mercato",
    readingTime: 3,
    author: { name: "Sami Trabelsi", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80" },
    date: "January 16, 2026",
    commentCount: 89,
    reactions: { fire: 456, heart: 234, wow: 123 },
  },
]

const relatedNews = [
  { id: "3", title: "Training session highlights", image: "https://images.unsplash.com/photo-1551958219-acbc608c6377?w=400&q=80", category: "Training" },
  { id: "4", title: "Match schedule updated", image: "https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=400&q=80", category: "Official" },
]

export default function NewsArticlePage() {
  const { t } = useLanguage()
  const params = useParams()
  const router = useRouter()
  const articleId = params.id as string

  const [article, setArticle] = useState<any>(null)
  const [isBookmarked, setIsBookmarked] = useState(false)
  const [reactions, setReactions] = useState({ fire: 0, heart: 0, wow: 0 })
  const [userReaction, setUserReaction] = useState<string | null>(null)
  const [readProgress, setReadProgress] = useState(0)
  const [comment, setComment] = useState("")

  useEffect(() => {
    const found = mockNews.find(n => n.id === articleId)
    if (found) {
      setArticle(found)
      setReactions(found.reactions)
    }
  }, [articleId])

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = Math.min((scrollTop / docHeight) * 100, 100)
      setReadProgress(progress)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleReaction = (type: "fire" | "heart" | "wow") => {
    if (userReaction === type) {
      setReactions(prev => ({ ...prev, [type]: prev[type] - 1 }))
      setUserReaction(null)
    } else {
      if (userReaction) {
        setReactions(prev => ({ ...prev, [userReaction]: prev[userReaction as keyof typeof prev] - 1 }))
      }
      setReactions(prev => ({ ...prev, [type]: prev[type] + 1 }))
      setUserReaction(type)
    }
  }

  if (!article) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Reading Progress */}
      <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-muted">
        <motion.div 
          className="h-full bg-[#C1070A]"
          style={{ width: `${readProgress}%` }}
        />
      </div>

      {/* Hero Image */}
      <div className="relative aspect-[16/10] w-full">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        
        {/* Header */}
        <div className="absolute top-0 left-0 right-0 p-4 flex items-center justify-between">
          <Button
            size="icon"
            variant="ghost"
            onClick={() => router.back()}
            className="h-10 w-10 rounded-xl bg-background/50 text-foreground hover:bg-background/70"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          
          <div className="flex items-center gap-2">
            <Button
              size="icon"
              variant="ghost"
              onClick={() => {}}
              className="h-10 w-10 rounded-xl bg-background/50 text-foreground hover:bg-background/70"
            >
              <Share2 className="h-5 w-5" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              onClick={() => setIsBookmarked(!isBookmarked)}
              className={`h-10 w-10 rounded-xl bg-background/50 hover:bg-background/70 ${
                isBookmarked ? "text-[#C1070A]" : "text-foreground"
              }`}
            >
              <Bookmark className={`h-5 w-5 ${isBookmarked ? "fill-current" : ""}`} />
            </Button>
          </div>
        </div>

        {/* Title Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4 news-overlay-text">
          <span className="inline-block px-2 py-1 rounded-md bg-[#C1070A] text-[10px] text-white font-medium mb-3">
            {article.category}
          </span>
          <h1 className="text-xl font-bold text-white mb-3 leading-tight">
            {article.title}
          </h1>
          <div className="flex items-center gap-4 text-xs text-white/80">
            <div className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-white/80" />
              <span>{article.readingTime} min read</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-white/80" />
              <span>{article.date}</span>
            </div>
          </div>
        </div>
      </div>

      <motion.div 
        className="p-4 space-y-6"
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
        {/* Author */}
        <motion.div variants={staggerItem} className="flex items-center gap-3">
          <Avatar className="h-10 w-10">
            <AvatarImage src={article.author.avatar} />
            <AvatarFallback>{article.author.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-medium text-white">{article.author.name}</p>
            <p className="text-[10px] text-muted-foreground">Sports Reporter</p>
          </div>
        </motion.div>

        {/* Article Content */}
        <motion.div 
          variants={staggerItem}
          className="prose prose-invert prose-sm max-w-none"
          dangerouslySetInnerHTML={{ __html: article.content }}
          style={{
            color: "rgba(255,255,255,0.8)",
            lineHeight: 1.8,
          }}
        />

        {/* Reactions Bar */}
        <motion.div variants={staggerItem} className="premium-card rounded-xl p-4">
          <p className="text-xs text-muted-foreground mb-3">What's your reaction?</p>
          <div className="flex items-center gap-4">
            <button
              onClick={() => handleReaction("fire")}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${
                userReaction === "fire" 
                  ? "bg-orange-500/20 text-orange-400" 
                  : "bg-muted text-foreground/60 hover:bg-muted"
              }`}
            >
              <Flame className="h-5 w-5" />
              <span className="text-sm font-medium">{reactions.fire}</span>
            </button>
            <button
              onClick={() => handleReaction("heart")}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${
                userReaction === "heart" 
                  ? "bg-red-500/20 text-red-400" 
                  : "bg-muted text-foreground/60 hover:bg-muted"
              }`}
            >
              <Heart className="h-5 w-5" />
              <span className="text-sm font-medium">{reactions.heart}</span>
            </button>
            <button
              onClick={() => handleReaction("wow")}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${
                userReaction === "wow" 
                  ? "bg-yellow-500/20 text-yellow-400" 
                  : "bg-muted text-foreground/60 hover:bg-muted"
              }`}
            >
              <Sparkles className="h-5 w-5" />
              <span className="text-sm font-medium">{reactions.wow}</span>
            </button>
          </div>
        </motion.div>

        {/* Comments Section */}
        <motion.div variants={staggerItem} className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white">Comments</h3>
            <span className="text-xs text-muted-foreground">{article.commentCount} comments</span>
          </div>

          {/* Comment Input */}
          <div className="flex items-center gap-3">
            <Avatar className="h-8 w-8">
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
            <div className="flex-1 flex items-center gap-2 bg-muted rounded-xl px-4 py-2">
              <Input
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Add a comment..."
                className="flex-1 bg-transparent border-0 text-foreground text-sm placeholder:text-white/30 focus-visible:ring-0"
              />
              <Button size="icon" variant="ghost" className="h-8 w-8 text-[#C1070A]">
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Sample Comments */}
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <Avatar className="h-8 w-8">
                <AvatarImage src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100" />
                <AvatarFallback>M</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-medium text-white">Mohamed</span>
                  <span className="text-[10px] text-muted-foreground/70">2h ago</span>
                </div>
                <p className="text-xs text-foreground/70">Great performance! The team is looking strong.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Avatar className="h-8 w-8">
                <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100" />
                <AvatarFallback>A</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-medium text-white">Ahmed</span>
                  <span className="text-[10px] text-muted-foreground/70">1h ago</span>
                </div>
                <p className="text-xs text-foreground/70">Khenissi was on fire today! What a goal!</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Related Articles */}
        <motion.div variants={staggerItem} className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white">Related Articles</h3>
            <Link href="/club?tab=news" className="flex items-center gap-1 text-xs text-muted-foreground hover:text-white">
              <span>View all</span>
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2">
            {relatedNews.map((news) => (
              <Link key={news.id} href={`/club/news/${news.id}`} className="flex-shrink-0 w-[160px]">
                <div className="relative aspect-video rounded-lg overflow-hidden bg-muted mb-2">
                  <img
                    src={news.image}
                    alt={news.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-background/40" />
                </div>
                <p className="text-xs font-medium text-foreground line-clamp-2">{news.title}</p>
                <p className="text-[10px] text-muted-foreground mt-1">{news.category}</p>
              </Link>
            ))}
          </div>
        </motion.div>

        {/* Next Article */}
        <motion.div variants={staggerItem}>
          <Link href="/club/news/2">
            <div className="premium-card rounded-xl p-4 flex items-center justify-between">
              <div>
                <p className="text-[10px] text-muted-foreground uppercase mb-1">Next Article</p>
                <p className="text-sm font-medium text-white">New signing arrives: Mohamed Ali joins</p>
              </div>
              <ChevronRight className="h-5 w-5 text-white/30" />
            </div>
          </Link>
        </motion.div>
      </motion.div>
    </div>
  )
}


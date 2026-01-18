"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { Clock, MessageCircle, Bookmark, Flame, Heart, Sparkles } from "lucide-react"
import { cardPress } from "@/lib/animations"

interface NewsCardProps {
  id: string
  title: string
  excerpt?: string
  image: string
  category: string
  readingTime: number
  commentCount: number
  reactions?: {
    fire: number
    heart: number
    wow: number
  }
  isBookmarked?: boolean
  href?: string
  featured?: boolean
}

export function NewsCard({
  id,
  title,
  excerpt,
  image,
  category,
  readingTime,
  commentCount,
  reactions = { fire: 0, heart: 0, wow: 0 },
  isBookmarked = false,
  href = `/club/news/${id}`,
  featured = false,
}: NewsCardProps) {
  const [bookmarked, setBookmarked] = useState(isBookmarked)
  const [localReactions, setLocalReactions] = useState(reactions)

  const handleReaction = (type: "fire" | "heart" | "wow", e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setLocalReactions(prev => ({
      ...prev,
      [type]: prev[type] + 1
    }))
  }

  const handleBookmark = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setBookmarked(!bookmarked)
  }

  if (featured) {
    return (
      <Link href={href}>
        <motion.div
          variants={cardPress}
          initial="initial"
          whileTap="tap"
          className="relative aspect-[16/10] rounded-xl overflow-hidden"
        >
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
          
          <div className="absolute top-3 left-3">
            <span className="px-2 py-1 rounded-md bg-[#C1070A] text-micro text-white font-medium">
              {category}
            </span>
          </div>
          
          <div className="absolute bottom-0 left-0 right-0 p-4 news-overlay-text">
            <h3 className="text-title text-white mb-2 line-clamp-2">{title}</h3>
            <div className="flex items-center gap-3 text-micro text-white/80">
              <div className="flex items-center gap-1">
                <Clock className="h-3 w-3 text-white/80" />
                <span>{readingTime} min</span>
              </div>
              <div className="flex items-center gap-1">
                <MessageCircle className="h-3 w-3 text-white/80" />
                <span>{commentCount}</span>
              </div>
            </div>
          </div>
        </motion.div>
      </Link>
    )
  }

  return (
    <Link href={href}>
      <motion.div
        variants={cardPress}
        initial="initial"
        whileTap="tap"
        className="premium-card rounded-xl overflow-hidden"
      >
        <div className="relative h-40">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover"
          />
          <div className="absolute top-2 left-2">
            <span className="px-2 py-0.5 rounded bg-muted backdrop-blur-sm text-micro text-foreground">
              {category}
            </span>
          </div>
        </div>
        
        <div className="p-4">
          <h3 className="text-body font-semibold text-foreground mb-2 line-clamp-2">{title}</h3>
          {excerpt && (
            <p className="text-caption text-muted-foreground line-clamp-2 mb-3">{excerpt}</p>
          )}
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 text-micro text-muted-foreground/70">
              <div className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                <span>{readingTime} min</span>
              </div>
              <div className="flex items-center gap-1">
                <MessageCircle className="h-3 w-3" />
                <span>{commentCount}</span>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              {/* Reactions */}
              <button
                onClick={(e) => handleReaction("fire", e)}
                className="flex items-center gap-1 text-micro text-muted-foreground/70 hover:text-orange-400 transition-colors"
              >
                <Flame className="h-3.5 w-3.5" />
                {localReactions.fire > 0 && <span>{localReactions.fire}</span>}
              </button>
              <button
                onClick={(e) => handleReaction("heart", e)}
                className="flex items-center gap-1 text-micro text-muted-foreground/70 hover:text-red-400 transition-colors"
              >
                <Heart className="h-3.5 w-3.5" />
                {localReactions.heart > 0 && <span>{localReactions.heart}</span>}
              </button>
              <button
                onClick={(e) => handleReaction("wow", e)}
                className="flex items-center gap-1 text-micro text-muted-foreground/70 hover:text-yellow-400 transition-colors"
              >
                <Sparkles className="h-3.5 w-3.5" />
                {localReactions.wow > 0 && <span>{localReactions.wow}</span>}
              </button>
              
              {/* Bookmark */}
              <button
                onClick={handleBookmark}
                className={`ml-2 ${bookmarked ? "text-[#C1070A]" : "text-muted-foreground/70 hover:text-white"} transition-colors`}
              >
                <Bookmark className={`h-4 w-4 ${bookmarked ? "fill-current" : ""}`} />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  )
}


"use client"

import { useRef } from "react"
import { motion } from "framer-motion"
import { NewsCard } from "./news-card"

interface NewsItem {
  id: string
  title: string
  image: string
  category: string
  readingTime: number
  commentCount: number
}

interface FeaturedNewsCarouselProps {
  items: NewsItem[]
}

export function FeaturedNewsCarousel({ items }: FeaturedNewsCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null)

  if (items.length === 0) return null

  return (
    <div className="relative">
      <div 
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto hide-scrollbar snap-x snap-mandatory pb-2"
      >
        {items.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex-shrink-0 w-[85%] snap-center first:pl-0 last:pr-4"
          >
            <NewsCard
              {...item}
              featured
              reactions={{ fire: 0, heart: 0, wow: 0 }}
            />
          </motion.div>
        ))}
      </div>
      
      {/* Scroll Indicators */}
      <div className="flex justify-center gap-1.5 mt-3">
        {items.map((_, index) => (
          <div
            key={index}
            className={`h-1 rounded-full transition-all ${
              index === 0 ? "w-4 bg-[#C1070A]" : "w-1 bg-white/20"
            }`}
          />
        ))}
      </div>
    </div>
  )
}


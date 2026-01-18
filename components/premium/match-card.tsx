"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { MapPin, Star } from "lucide-react"
import { cardPress } from "@/lib/animations"
import { LiveBadge } from "./badges"

interface Team {
  name: string
  shortName: string
  isEss?: boolean
  score?: number
}

interface MatchCardProps {
  id: string
  homeTeam: Team
  awayTeam: Team
  competition: string
  date?: string
  time?: string
  venue?: string
  status: "upcoming" | "live" | "finished"
  minute?: string
  href?: string
}

export function MatchCard({
  id,
  homeTeam,
  awayTeam,
  competition,
  date,
  time,
  venue,
  status,
  minute,
  href,
}: MatchCardProps) {
  const isLive = status === "live"
  const isFinished = status === "finished"

  const content = (
    <motion.div
      variants={cardPress}
      initial="initial"
      whileTap="tap"
      className={`premium-card rounded-xl p-4 ${
        isLive ? "ring-1 ring-[#C1070A]/50" : ""
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-micro text-muted-foreground uppercase tracking-wider">
          {competition}
        </span>
        {isLive ? (
          <LiveBadge />
        ) : (
          <span className="text-micro text-muted-foreground/70">
            {isFinished ? "FT" : date}
          </span>
        )}
      </div>

      {/* Teams & Score */}
      <div className="flex items-center justify-between">
        {/* Home Team */}
        <div className="flex flex-col items-center gap-2 flex-1">
          <div className={`relative h-12 w-12 rounded-xl overflow-hidden ${
            homeTeam.isEss ? "bg-white" : "bg-muted"
          }`}>
            {homeTeam.isEss ? (
              <Image 
                src="https://upload.wikimedia.org/wikipedia/fr/thumb/5/52/Blason_%C3%A9toile_du_sahel.svg/1280px-Blason_%C3%A9toile_du_sahel.svg.png"
                alt="ESS Logo"
                fill
                className="object-contain p-1.5"
              />
            ) : (
              <span className="absolute inset-0 flex items-center justify-center text-caption font-bold text-white">{homeTeam.shortName}</span>
            )}
          </div>
          <span className="text-micro text-foreground/70 text-center max-w-[80px] truncate">
            {homeTeam.name}
          </span>
        </div>

        {/* Score / Time */}
        <div className="flex flex-col items-center gap-1 px-4">
          {isLive || isFinished ? (
            <>
              <div className="flex items-center gap-2">
                <span className="text-headline font-bold text-white">{homeTeam.score}</span>
                <span className="text-body text-white/30">-</span>
                <span className="text-headline font-bold text-white">{awayTeam.score}</span>
              </div>
              {isLive && minute && (
                <span className="text-micro text-[#C1070A] font-medium">{minute}</span>
              )}
            </>
          ) : (
            <>
              <span className="text-headline font-bold text-white">{time}</span>
              <span className="text-micro text-muted-foreground/70">Kick-off</span>
            </>
          )}
        </div>

        {/* Away Team */}
        <div className="flex flex-col items-center gap-2 flex-1">
          <div className={`relative h-12 w-12 rounded-xl overflow-hidden ${
            awayTeam.isEss ? "bg-white" : "bg-muted"
          }`}>
            {awayTeam.isEss ? (
              <Image 
                src="https://upload.wikimedia.org/wikipedia/fr/thumb/5/52/Blason_%C3%A9toile_du_sahel.svg/1280px-Blason_%C3%A9toile_du_sahel.svg.png"
                alt="ESS Logo"
                fill
                className="object-contain p-1.5"
              />
            ) : (
              <span className="absolute inset-0 flex items-center justify-center text-caption font-bold text-white">{awayTeam.shortName}</span>
            )}
          </div>
          <span className="text-micro text-foreground/70 text-center max-w-[80px] truncate">
            {awayTeam.name}
          </span>
        </div>
      </div>

      {/* Venue */}
      {venue && (
        <div className="flex items-center justify-center gap-1.5 mt-4 text-micro text-muted-foreground/70">
          <MapPin className="h-3 w-3" />
          <span>{venue}</span>
        </div>
      )}
    </motion.div>
  )

  if (href) {
    return <Link href={href}>{content}</Link>
  }

  return content
}


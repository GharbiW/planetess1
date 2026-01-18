"use client"

import Link from "next/link"
import { LucideIcon } from "lucide-react"
import { motion } from "framer-motion"
import { cardPress } from "@/lib/animations"

interface ActionTileProps {
  icon: LucideIcon
  label: string
  href: string
  badge?: string
  isLive?: boolean
}

export function ActionTile({ icon: Icon, label, href, badge, isLive }: ActionTileProps) {
  return (
    <Link href={href}>
      <motion.div
        variants={cardPress}
        initial="initial"
        whileTap="tap"
        className="premium-card rounded-xl p-4 flex flex-col items-center justify-center gap-2 h-24"
      >
        <div className="relative">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
            <Icon className="h-5 w-5 text-white/80" />
          </div>
          {isLive && (
            <span className="absolute -top-1 -right-1 live-dot live-dot-sm" />
          )}
          {badge && (
            <span className="absolute -top-1 -right-1 px-1.5 py-0.5 rounded text-[8px] font-bold bg-[#C1070A] text-white">
              {badge}
            </span>
          )}
        </div>
        <span className="text-micro text-foreground/70 text-center">{label}</span>
      </motion.div>
    </Link>
  )
}


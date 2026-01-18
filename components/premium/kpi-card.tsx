"use client"

import { LucideIcon } from "lucide-react"
import { motion } from "framer-motion"
import { cardPress } from "@/lib/animations"

interface KpiCardProps {
  icon: LucideIcon
  value: string | number
  label: string
  trend?: "up" | "down" | "neutral"
  className?: string
}

export function KpiCard({ icon: Icon, value, label, trend, className = "" }: KpiCardProps) {
  return (
    <motion.div
      variants={cardPress}
      initial="initial"
      whileTap="tap"
      className={`premium-card rounded-xl p-4 ${className}`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
          <Icon className="h-5 w-5 text-foreground/70" />
        </div>
        {trend && (
          <span className={`text-micro font-medium ${
            trend === "up" ? "text-green-500" : 
            trend === "down" ? "text-[#C1070A]" : 
            "text-muted-foreground"
          }`}>
            {trend === "up" ? "↑" : trend === "down" ? "↓" : "—"}
          </span>
        )}
      </div>
      <div className="text-headline text-foreground mb-1">{value}</div>
      <div className="text-micro text-muted-foreground uppercase tracking-wider">{label}</div>
    </motion.div>
  )
}


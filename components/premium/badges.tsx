"use client"

import { motion } from "framer-motion"
import { pulseLive } from "@/lib/animations"

interface BadgeProps {
  children?: React.ReactNode
  className?: string
}

export function LiveBadge({ className = "" }: BadgeProps) {
  return (
    <div className={`flex items-center gap-1.5 px-2 py-1 rounded-md bg-[#C1070A]/20 ${className}`}>
      <motion.span
        variants={pulseLive}
        initial="initial"
        animate="animate"
        className="w-1.5 h-1.5 rounded-full bg-[#C1070A]"
      />
      <span className="text-micro font-bold text-[#C1070A] uppercase tracking-wider">
        Live
      </span>
    </div>
  )
}

export function PremiumBadge({ className = "" }: BadgeProps) {
  return (
    <div className={`px-2 py-1 rounded-md bg-[#C1070A] ${className}`}>
      <span className="text-micro font-bold text-white uppercase tracking-wider">
        Premium
      </span>
    </div>
  )
}

export function OfficialBadge({ className = "" }: BadgeProps) {
  return (
    <div className={`px-2 py-1 rounded-md bg-muted ${className}`}>
      <span className="text-micro font-medium text-white/80 uppercase tracking-wider">
        Official
      </span>
    </div>
  )
}

export function NewBadge({ className = "" }: BadgeProps) {
  return (
    <div className={`px-1.5 py-0.5 rounded text-[8px] font-bold bg-[#C1070A] text-white ${className}`}>
      NEW
    </div>
  )
}

export function StatusBadge({ 
  status, 
  className = "" 
}: { 
  status: "win" | "draw" | "loss"
  className?: string 
}) {
  const colors = {
    win: "bg-green-500/20 text-green-400",
    draw: "bg-muted text-foreground/60",
    loss: "bg-[#C1070A]/20 text-[#C1070A]",
  }
  
  const labels = {
    win: "W",
    draw: "D",
    loss: "L",
  }
  
  return (
    <div className={`w-6 h-6 rounded flex items-center justify-center ${colors[status]} ${className}`}>
      <span className="text-micro font-bold">{labels[status]}</span>
    </div>
  )
}


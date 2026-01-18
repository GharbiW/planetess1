"use client"

import { motion } from "framer-motion"
import { Dribbble, CircleDot, Target } from "lucide-react"
import { LucideIcon } from "lucide-react"

type Sport = "football" | "handball" | "basketball" | "volleyball"

interface SportSelectorProps {
  value: Sport
  onChange: (sport: Sport) => void
}

const sports: { id: Sport; icon: LucideIcon; label: string }[] = [
  { id: "football", icon: Dribbble, label: "Football" },
  { id: "handball", icon: CircleDot, label: "Handball" },
  { id: "basketball", icon: Target, label: "Basketball" },
  { id: "volleyball", icon: CircleDot, label: "Volleyball" },
]

export function SportSelector({ value, onChange }: SportSelectorProps) {
  return (
    <div className="flex gap-2 overflow-x-auto hide-scrollbar p-1">
      {sports.map((sport) => {
        const Icon = sport.icon
        const isActive = value === sport.id
        
        return (
          <button
            key={sport.id}
            onClick={() => onChange(sport.id)}
            className={`relative flex items-center gap-2 px-4 py-2.5 rounded-xl text-caption font-medium whitespace-nowrap transition-all ${
              isActive 
                ? "text-white" 
                : "text-foreground hover:text-foreground/70"
            }`}
          >
            {isActive && (
              <motion.div
                layoutId="sport-selector-bg"
                className="absolute inset-0 bg-[#C1070A] rounded-xl"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative flex items-center gap-2">
              <Icon className="h-4 w-4" />
              <span>{sport.label}</span>
            </span>
          </button>
        )
      })}
    </div>
  )
}


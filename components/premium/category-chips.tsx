"use client"

import { motion } from "framer-motion"

interface CategoryChipsProps {
  categories: string[]
  value: string
  onChange: (category: string) => void
}

export function CategoryChips({ categories, value, onChange }: CategoryChipsProps) {
  return (
    <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
      {categories.map((category) => {
        const isActive = value === category
        
        return (
          <button
            key={category}
            onClick={() => onChange(category)}
            className={`relative px-4 py-2 rounded-full text-caption font-medium whitespace-nowrap transition-all ${
              isActive 
                ? "text-foreground" 
                : "text-muted-foreground hover:text-foreground/70"
            }`}
          >
            {isActive && (
              <motion.div
                layoutId="category-chip-bg"
                className="absolute inset-0 bg-[#C1070A] rounded-full"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative">{category}</span>
          </button>
        )
      })}
    </div>
  )
}


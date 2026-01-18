"use client"

import { LucideIcon } from "lucide-react"
import { motion } from "framer-motion"
import { scaleIn } from "@/lib/animations"
import { Button } from "@/components/ui/button"

interface EmptyStateProps {
  icon: LucideIcon
  title: string
  description?: string
  actionLabel?: string
  onAction?: () => void
}

export function EmptyState({ 
  icon: Icon, 
  title, 
  description, 
  actionLabel, 
  onAction 
}: EmptyStateProps) {
  return (
    <motion.div
      variants={scaleIn}
      initial="initial"
      animate="animate"
      className="flex flex-col items-center justify-center py-12 px-6 text-center"
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-muted mb-4">
        <Icon className="h-8 w-8 text-white/30" />
      </div>
      <h3 className="text-title text-foreground mb-2">{title}</h3>
      {description && (
        <p className="text-body text-muted-foreground max-w-xs mb-6">{description}</p>
      )}
      {actionLabel && onAction && (
        <Button 
          onClick={onAction}
          className="bg-[#C1070A] hover:bg-[#951013] text-white"
        >
          {actionLabel}
        </Button>
      )}
    </motion.div>
  )
}


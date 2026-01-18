"use client"

import { ReactNode } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowLeft, ArrowRight, Bell } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/lib/language-context"
import { fadeIn } from "@/lib/animations"

interface PremiumPageHeaderProps {
  title?: string
  subtitle?: string
  showBack?: boolean
  backHref?: string
  showNotifications?: boolean
  rightAction?: ReactNode
  transparent?: boolean
}

export function PremiumPageHeader({
  title,
  subtitle,
  showBack = true,
  backHref = "/",
  showNotifications = false,
  rightAction,
  transparent = false,
}: PremiumPageHeaderProps) {
  const { direction } = useLanguage()
  const BackIcon = direction === "rtl" ? ArrowRight : ArrowLeft

  return (
    <motion.header
      initial="initial"
      animate="animate"
      variants={fadeIn}
      className={`sticky top-0 z-50 ${
        transparent 
          ? "bg-transparent" 
          : "surface-overlay border-b border-subtle"
      }`}
    >
      <div className="flex items-center justify-between p-4 h-16">
        <div className="flex items-center gap-3">
          {showBack && (
            <Link href={backHref}>
              <Button 
                size="icon" 
                variant="ghost" 
                className="h-10 w-10 rounded-xl text-foreground/70 hover:text-foreground hover:bg-muted"
              >
                <BackIcon className="h-5 w-5" />
              </Button>
            </Link>
          )}
          {(title || subtitle) && (
            <div>
              {subtitle && (
                <p className="text-micro uppercase tracking-wider text-muted-foreground">
                  {subtitle}
                </p>
              )}
              {title && (
                <h1 className="text-title text-white">{title}</h1>
              )}
            </div>
          )}
        </div>
        
        <div className="flex items-center gap-2">
          {showNotifications && (
            <Button 
              size="icon" 
              variant="ghost" 
              className="relative h-10 w-10 rounded-xl text-foreground/70 hover:text-foreground hover:bg-muted"
            >
              <Bell className="h-5 w-5" />
              <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-[#C1070A]" />
            </Button>
          )}
          {rightAction}
        </div>
      </div>
    </motion.header>
  )
}


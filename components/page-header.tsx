"use client"

import { ReactNode } from "react"
import Link from "next/link"
import { ArrowLeft, ArrowRight, Bell } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/lib/language-context"
import { PremiumBurgerMenu } from "@/components/premium/burger-menu"
import { ThemeToggle } from "@/components/theme-toggle"

interface PageHeaderProps {
  title?: string
  subtitle?: string
  showNotifications?: boolean
  showBack?: boolean
  backHref?: string
  showMenu?: boolean
  rightAction?: ReactNode
  transparent?: boolean
}

export function PageHeader({
  title,
  subtitle,
  showNotifications = true,
  showBack = true,
  backHref = "/",
  showMenu = true,
  rightAction,
  transparent = false,
}: PageHeaderProps) {
  const { direction } = useLanguage()
  const BackIcon = direction === "rtl" ? ArrowRight : ArrowLeft

  return (
    <header 
      className={`sticky top-0 z-50 ${
        transparent 
          ? "bg-transparent" 
          : "bg-background/80 backdrop-blur-md border-b border-border"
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
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">
                  {subtitle}
                </p>
              )}
              {title && (
                <h1 className="text-lg font-bold text-foreground">{title}</h1>
              )}
            </div>
          )}
        </div>
        
        <div className="flex items-center gap-2">
          <ThemeToggle />
          {showNotifications && (
            <Button 
              size="icon" 
              variant="ghost" 
              className="relative h-10 w-10 rounded-xl text-foreground/70 hover:text-foreground hover:bg-muted"
            >
              <Bell className="h-5 w-5" />
              <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-primary" />
            </Button>
          )}
          {rightAction}
          {showMenu && <PremiumBurgerMenu />}
        </div>
      </div>
    </header>
  )
}

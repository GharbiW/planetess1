"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ArrowRight, Bell } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { MenuDrawer } from "@/components/menu-drawer"

interface PageHeaderProps {
  title?: string
  subtitle?: string
  showNotifications?: boolean
  showBack?: boolean
  backHref?: string
  showMenu?: boolean
}

export function PageHeader({
  title,
  subtitle,
  showNotifications = true,
  showBack = true,
  backHref = "/",
  showMenu = true,
}: PageHeaderProps) {
  const { direction } = useLanguage()
  const BackIcon = direction === "rtl" ? ArrowRight : ArrowLeft

  return (
    <header className="sticky top-0 z-50 glass border-b border-border/50">
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          {showBack && (
            <Link href={backHref}>
              <Button size="icon" variant="ghost" className="h-10 w-10 rounded-xl hover:bg-primary/10">
                <BackIcon className="h-5 w-5" />
              </Button>
            </Link>
          )}
          {title && (
            <div>
              {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
              <p className="text-base font-bold">{title}</p>
            </div>
          )}
        </div>
        <div className="flex items-center gap-2">
          {showNotifications && (
            <Button size="icon" variant="ghost" className="relative h-10 w-10 rounded-xl hover:bg-primary/10">
              <Bell className="h-5 w-5" />
              <span className="absolute end-2 top-2 h-2 w-2 rounded-full bg-primary" />
            </Button>
          )}
          {showMenu && <MenuDrawer />}
        </div>
      </div>
    </header>
  )
}

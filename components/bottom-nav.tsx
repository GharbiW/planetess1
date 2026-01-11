"use client"

import { Home, Radio, Users, User } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useLanguage } from "@/lib/language-context"

export function BottomNav() {
  const pathname = usePathname()
  const { t } = useLanguage()

  const navItems = [
    { href: "/home", icon: Home, labelKey: "home" },
    { href: "/tv", icon: Radio, label: "LETOILE TV", hasLive: true },
    { href: "/community", icon: Users, labelKey: "community" },
    { href: "/profile", icon: User, labelKey: "profile" },
  ]

  const isActive = (href: string) => {
    if (href === "/home") return pathname === "/home" || pathname === "/"
    return pathname.startsWith(href)
  }

  return (
    <nav className="fixed bottom-0 start-0 end-0 z-50 glass border-t border-border/50">
      <div className="mx-auto max-w-[430px]">
        <div className="flex items-center justify-around px-2 py-2">
          {navItems.map((item) => {
            const Icon = item.icon
            const active = isActive(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative flex flex-col items-center gap-1 rounded-2xl px-4 py-2 transition-all duration-300 hover:scale-105 active:scale-95 ${
                  active
                    ? "bg-primary/10 text-primary shadow-md"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/80"
                }`}
              >
                <div className="relative">
                  <Icon className={`h-5 w-5 transition-transform duration-300 ${active ? "animate-bounce-soft scale-110" : "group-hover:scale-110"}`} />
                  {item.hasLive && (
                    <span className="absolute -end-1 -top-1 h-2 w-2 rounded-full bg-red-500 animate-pulse-live shadow-lg shadow-red-500/50" />
                  )}
                </div>
                <span className={`text-[10px] font-medium transition-all duration-300 ${active ? "font-semibold" : ""}`}>{item.label || t(item.labelKey)}</span>
              </Link>
            )
          })}
        </div>
        {/* Safe area for iOS */}
        <div className="h-[env(safe-area-inset-bottom)]" />
      </div>
    </nav>
  )
}

"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion } from "framer-motion"
import { Home, Radio, ShoppingBag, Users, User } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

const navItems = [
  { href: "/home", icon: Home, labelKey: "home" },
  { href: "/tv", icon: Radio, label: "TV", hasLive: true },
  { href: "/shop", icon: ShoppingBag, labelKey: "shop" },
  { href: "/community", icon: Users, labelKey: "community" },
  { href: "/profile", icon: User, labelKey: "profile" },
]

export function BottomNav() {
  const pathname = usePathname()
  const { t } = useLanguage()

  const isActive = (href: string) => {
    if (href === "/home") return pathname === "/home" || pathname === "/"
    return pathname.startsWith(href)
  }

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-[100] bg-card border-t border-border">
      <div className="mx-auto max-w-[430px]">
        <div className="flex items-center justify-around px-2 py-2">
          {navItems.map((item) => {
            const Icon = item.icon
            const active = isActive(item.href)
            
            return (
              <Link
                key={item.href}
                href={item.href}
                className="relative flex flex-col items-center gap-1 py-2 px-4"
              >
                <div className="relative">
                  <Icon 
                    className={`h-5 w-5 transition-colors ${
                      active ? "text-[#C1070A]" : "text-muted-foreground"
                    }`}
                  />
                  {item.hasLive && (
                    <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-[#C1070A] animate-pulse-live" />
                  )}
                </div>
                
                <span className={`text-[10px] font-medium transition-colors ${
                  active ? "text-[#C1070A]" : "text-muted-foreground"
                }`}>
                  {item.label || t(item.labelKey)}
                </span>
                
                {/* Active indicator */}
                {active && (
                  <motion.div
                    layoutId="bottom-nav-indicator"
                    className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-[#C1070A] rounded-full"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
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

"use client"

import Link from "next/link"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"

export function MenuDrawer() {
  return (
    <Link href="/menu">
      <Button
        size="icon"
        variant="ghost"
        className="h-10 w-10 rounded-xl text-foreground/70 hover:text-foreground hover:bg-muted"
      >
        <Menu className="h-5 w-5" />
      </Button>
    </Link>
  )
}

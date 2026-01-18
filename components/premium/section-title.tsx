"use client"

import Link from "next/link"
import { ChevronRight, ChevronLeft } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

interface SectionTitleProps {
  title: string
  viewAllHref?: string
  viewAllLabel?: string
  className?: string
}

export function SectionTitle({ 
  title, 
  viewAllHref, 
  viewAllLabel,
  className = "" 
}: SectionTitleProps) {
  const { t, direction } = useLanguage()
  const ChevronIcon = direction === "rtl" ? ChevronLeft : ChevronRight

  return (
    <div className={`flex items-center justify-between ${className}`}>
      <h2 className="text-title text-white">{title}</h2>
      {viewAllHref && (
        <Link 
          href={viewAllHref}
          className="flex items-center gap-1 text-caption text-muted-foreground hover:text-foreground transition-colors"
        >
          <span>{viewAllLabel || t("viewAll") || "View All"}</span>
          <ChevronIcon className="h-4 w-4" />
        </Link>
      )}
    </div>
  )
}


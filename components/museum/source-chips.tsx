"use client"

import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import { ExternalLink } from 'lucide-react'
import type { GuideResponse } from '@/types'

interface SourceChipsProps {
  sources: GuideResponse['sources']
}

export function SourceChips({ sources }: SourceChipsProps) {
  if (!sources || sources.length === 0) {
    return null
  }

  return (
    <div className="mt-4 space-y-2">
      <p className="text-sm font-semibold text-muted-foreground">Sources :</p>
      <div className="flex flex-wrap gap-2">
        {sources.map((source) => (
          <Link key={source.id} href={`/museum/exhibits/${source.id}`}>
            <Badge
              variant="outline"
              className="cursor-pointer hover:bg-accent transition-colors flex items-center gap-1.5"
            >
              <span className="max-w-[200px] truncate">{source.title}</span>
              <ExternalLink className="h-3 w-3 shrink-0" />
            </Badge>
          </Link>
        ))}
      </div>
    </div>
  )
}


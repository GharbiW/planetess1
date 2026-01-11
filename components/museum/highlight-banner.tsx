"use client"

import type { Exhibit } from '@/types'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import Image from 'next/image'
import { Calendar, ArrowRight, Sparkles } from 'lucide-react'

interface HighlightBannerProps {
  exhibit: Exhibit
}

export function HighlightBanner({ exhibit }: HighlightBannerProps) {
  return (
    <Card className="relative overflow-hidden border-0 shadow-xl bg-gradient-to-br from-primary/10 via-primary/5 to-background">
      <div className="absolute top-4 right-4 z-10">
        <Badge variant="secondary" className="flex items-center gap-1.5">
          <Sparkles className="h-3 w-3" />
          Mise en avant du jour
        </Badge>
      </div>

      <div className="grid md:grid-cols-2 gap-6 p-6">
        <div className="relative h-64 md:h-full min-h-[200px] rounded-xl overflow-hidden">
          <Image
            src={exhibit.media.image || '/placeholder.jpg'}
            alt={exhibit.title}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4">
            <Badge variant="secondary" className="mb-2 flex items-center gap-1.5 w-fit">
              <Calendar className="h-3 w-3" />
              {exhibit.year}
            </Badge>
          </div>
        </div>

        <div className="flex flex-col justify-center space-y-4">
          <div>
            <h2 className="text-2xl font-bold mb-2">{exhibit.title}</h2>
            <p className="text-muted-foreground mb-4">{exhibit.shortDesc}</p>
            <p className="text-sm text-muted-foreground line-clamp-3">{exhibit.longDesc}</p>
          </div>

          {exhibit.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {exhibit.tags.slice(0, 4).map((tag) => (
                <Badge key={tag} variant="outline" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>
          )}

          <Link href={`/museum/exhibits/${exhibit.id}`}>
            <Button size="lg" className="w-full md:w-auto rounded-xl">
              Découvrir cette œuvre
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </Card>
  )
}


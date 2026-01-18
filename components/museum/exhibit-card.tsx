"use client"

import type { Exhibit } from '@/types'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import Image from 'next/image'
import { Calendar, Tag } from 'lucide-react'

interface ExhibitCardProps {
  exhibit: Exhibit
  variant?: 'compact' | 'full'
  showTrivia?: boolean
}

export function ExhibitCard({ exhibit, variant = 'full', showTrivia = false }: ExhibitCardProps) {
  const isCompact = variant === 'compact'

  const content = (
    <Card className={`group relative overflow-hidden border-0 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer ${isCompact ? 'h-full' : ''}`}>
      <div className={`relative ${isCompact ? 'h-32' : 'h-48'} w-full overflow-hidden`}>
        <Image
          src={exhibit.media.image || '/placeholder.jpg'}
          alt={exhibit.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <Badge variant="secondary" className="mb-2 flex items-center gap-1 w-fit">
            <Calendar className="h-3 w-3" />
            {exhibit.year}
          </Badge>
          {isCompact && (
            <h3 className="text-sm font-bold text-foreground line-clamp-2">{exhibit.title}</h3>
          )}
        </div>
      </div>
      
      {!isCompact && (
        <>
          <CardHeader className="pb-3">
            <CardTitle className="text-base leading-tight line-clamp-2">{exhibit.title}</CardTitle>
          </CardHeader>
          
          <CardContent>
            <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{exhibit.shortDesc}</p>
            
            <div className="flex flex-wrap gap-2 mb-3">
              {exhibit.tags.slice(0, 3).map((tag) => (
                <Badge key={tag} variant="outline" className="text-xs flex items-center gap-1">
                  <Tag className="h-3 w-3" />
                  {tag}
                </Badge>
              ))}
              {exhibit.tags.length > 3 && (
                <Badge variant="outline" className="text-xs">
                  +{exhibit.tags.length - 3}
                </Badge>
              )}
            </div>

            {showTrivia && exhibit.trivia.length > 0 && (
              <div className="mt-3 pt-3 border-t">
                <p className="text-xs font-semibold mb-2">Saviez-vous que :</p>
                <p className="text-xs text-muted-foreground line-clamp-2">{exhibit.trivia[0]}</p>
              </div>
            )}
          </CardContent>
        </>
      )}
    </Card>
  )

  return (
    <Link href={`/museum/exhibits/${exhibit.id}`}>
      {content}
    </Link>
  )
}


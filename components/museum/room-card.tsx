"use client"

import type { MuseumRoom } from '@/types'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import Image from 'next/image'

interface RoomCardProps {
  room: MuseumRoom
  exhibitCount: number
  onClick?: () => void
}

export function RoomCard({ room, exhibitCount, onClick }: RoomCardProps) {
  const content = (
    <Card className="group relative overflow-hidden border-0 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer h-full">
      <div className="relative h-48 w-full overflow-hidden">
        <Image
          src={room.coverImage || '/placeholder.jpg'}
          alt={room.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <Badge variant="secondary" className="mb-2">
            {exhibitCount} {exhibitCount === 1 ? 'œuvre' : 'œuvres'}
          </Badge>
          <h3 className="text-lg font-bold text-foreground line-clamp-2">{room.title}</h3>
        </div>
      </div>
      
      <CardHeader className="pb-3">
        <CardTitle className="text-base leading-tight line-clamp-2">{room.title}</CardTitle>
      </CardHeader>
      
      <CardContent>
        <p className="text-sm text-muted-foreground line-clamp-3 mb-4">{room.description}</p>
        <Badge variant="outline" className="text-xs">
          {room.theme}
        </Badge>
      </CardContent>
    </Card>
  )

  if (onClick) {
    return <div onClick={onClick}>{content}</div>
  }

  return (
    <Link href={`/museum/rooms/${room.id}`}>
      {content}
    </Link>
  )
}


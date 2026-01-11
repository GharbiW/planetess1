"use client"

import { Trophy, Flame } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { fanProfileRepo } from "@/lib/repo/fanProfile"
import { useEffect, useState } from "react"
import type { FanProfile } from "@/types"

export function PointsBadge() {
  const [profile, setProfile] = useState<FanProfile | null>(null)

  useEffect(() => {
    setProfile(fanProfileRepo.getCurrentProfile())
    
    // Listen for points updates
    const handleStorage = () => {
      setProfile(fanProfileRepo.getCurrentProfile())
    }
    
    window.addEventListener('storage', handleStorage)
    window.addEventListener('pointsUpdated', handleStorage)
    
    return () => {
      window.removeEventListener('storage', handleStorage)
      window.removeEventListener('pointsUpdated', handleStorage)
    }
  }, [])

  if (!profile) return null

  return (
    <Card className="inline-flex items-center gap-3 p-3 border-0 shadow-lg bg-gradient-to-r from-primary/10 to-amber-500/10">
      <div className="flex items-center gap-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary shadow-md">
          <Trophy className="h-5 w-5 text-white" />
        </div>
        <div>
          <p className="text-xs font-medium text-muted-foreground">{profile.rank}</p>
          <p className="text-lg font-bold text-primary">{profile.points.toLocaleString()}</p>
        </div>
      </div>
      
      {profile.streak > 0 && (
        <>
          <div className="h-8 w-px bg-border" />
          <div className="flex items-center gap-1.5">
            <Flame className="h-5 w-5 text-orange-500" />
            <div>
              <p className="text-xs text-muted-foreground">Série</p>
              <p className="text-sm font-bold">{profile.streak} j</p>
            </div>
          </div>
        </>
      )}
    </Card>
  )
}


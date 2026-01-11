"use client"

import { Trophy, CheckCircle } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { ParticipationStats } from "@/types"

interface MilestonesProps {
  stats: ParticipationStats
}

export function Milestones({ stats }: MilestonesProps) {
  const allMilestones = stats.milestones
  const reached = stats.reachedMilestones

  return (
    <Card className="border-0 shadow-md">
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <Trophy className="h-5 w-5" />
          Objectifs de participation
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {allMilestones.map((milestone) => {
            const isReached = reached.includes(milestone)
            const isNext = !isReached && stats.totalVotes < milestone && 
                          (!reached.length || milestone === Math.min(...allMilestones.filter(m => !reached.includes(m))))
            
            return (
              <div key={milestone} className="flex items-center gap-3">
                <div className={`flex h-10 w-10 items-center justify-center rounded-full shrink-0 ${
                  isReached ? 'bg-green-500 text-white' : 'bg-secondary'
                }`}>
                  {isReached ? (
                    <CheckCircle className="h-5 w-5" />
                  ) : (
                    <Trophy className="h-5 w-5" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className={`font-semibold ${isReached ? 'text-green-600' : ''}`}>
                      {milestone.toLocaleString()} votes
                    </span>
                    {isReached && (
                      <Badge variant="secondary" className="text-xs">
                        Atteint!
                      </Badge>
                    )}
                    {isNext && (
                      <Badge variant="outline" className="text-xs">
                        Prochain objectif
                      </Badge>
                    )}
                  </div>
                  {!isReached && (
                    <div className="h-2 bg-secondary rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all duration-500 ${
                          isNext ? 'bg-primary' : 'bg-muted'
                        }`}
                        style={{ 
                          width: `${Math.min((stats.totalVotes / milestone) * 100, 100)}%` 
                        }}
                      />
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
        
        <div className="mt-4 pt-4 border-t text-center">
          <p className="text-2xl font-bold">{stats.totalVotes.toLocaleString()}</p>
          <p className="text-sm text-muted-foreground">
            {stats.totalVotes === 1 ? 'vote' : 'votes'} au total
          </p>
        </div>
      </CardContent>
    </Card>
  )
}



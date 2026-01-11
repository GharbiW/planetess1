"use client"

import { Trophy, Medal, Award, Flame } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { AppShell } from "@/components/fan/app-shell"
import { leaderboardRepo } from "@/lib/repo/leaderboard"
import { fanProfileRepo } from "@/lib/repo/fanProfile"
import { useEffect, useState } from "react"
import type { LeaderboardEntry } from "@/types"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function LeaderboardPage() {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([])
  const [streakLeaderboard, setStreakLeaderboard] = useState<LeaderboardEntry[]>([])
  const [currentUser, setCurrentUser] = useState<LeaderboardEntry | null>(null)

  useEffect(() => {
    const lb = leaderboardRepo.getGlobalLeaderboard(50)
    const streak = leaderboardRepo.getStreakLeaderboard(50)
    const profile = fanProfileRepo.getCurrentProfile()
    
    setLeaderboard(lb)
    setStreakLeaderboard(streak)
    
    const userEntry = lb.find(e => e.userId === profile.userId)
    setCurrentUser(userEntry || null)
  }, [])

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Trophy className="h-5 w-5 text-yellow-500" />
    if (rank === 2) return <Medal className="h-5 w-5 text-gray-400" />
    if (rank === 3) return <Award className="h-5 w-5 text-amber-600" />
    return <span className="text-sm font-bold text-muted-foreground">#{rank}</span>
  }

  const LeaderboardList = ({ entries, type = 'points' }: { entries: LeaderboardEntry[], type?: 'points' | 'streak' }) => (
    <div className="space-y-2">
      {entries.map((entry) => {
        const isCurrentUser = currentUser && entry.userId === currentUser.userId
        
        return (
          <Card
            key={entry.userId}
            className={`p-4 border-0 shadow-sm ${isCurrentUser ? 'ring-2 ring-primary' : ''}`}
          >
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center w-10">
                {getRankIcon(entry.rank)}
              </div>
              
              <Avatar className="h-12 w-12">
                <AvatarImage src={entry.avatar} />
                <AvatarFallback>{entry.username[0]}</AvatarFallback>
              </Avatar>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="font-semibold truncate">{entry.username}</p>
                  {isCurrentUser && (
                    <Badge variant="secondary" className="text-xs">Vous</Badge>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">Niveau {entry.level}</p>
              </div>
              
              <div className="text-right">
                {type === 'points' ? (
                  <>
                    <p className="text-xl font-bold text-primary">{entry.points.toLocaleString()}</p>
                    <p className="text-xs text-muted-foreground">points</p>
                  </>
                ) : (
                  <div className="flex items-center gap-1.5">
                    <Flame className="h-5 w-5 text-orange-500" />
                    <div>
                      <p className="text-xl font-bold">{entry.streak}</p>
                      <p className="text-xs text-muted-foreground">jours</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </Card>
        )
      })}
    </div>
  )

  return (
    <AppShell>
      <div className="min-h-screen bg-gradient-to-b from-background to-secondary/30 pb-24">
        {/* Header */}
        <div className="p-6 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary shadow-xl shadow-primary/25">
            <Trophy className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold mb-2">Classements</h1>
          <p className="text-muted-foreground">
            Comparez vos performances avec la communauté
          </p>
        </div>

        {/* Current User Stats */}
        {currentUser && (
          <div className="px-4 mb-6">
            <Card className="p-5 border-0 bg-gradient-to-r from-primary/10 to-amber-500/10 shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Votre classement</p>
                  <p className="text-3xl font-bold">#{currentUser.rank}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground mb-1">Vos points</p>
                  <p className="text-2xl font-bold text-primary">{currentUser.points.toLocaleString()}</p>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Tabs */}
        <div className="px-4">
          <Tabs defaultValue="points" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-4">
              <TabsTrigger value="points">Par Points</TabsTrigger>
              <TabsTrigger value="streak">Par Série</TabsTrigger>
            </TabsList>
            
            <TabsContent value="points">
              <LeaderboardList entries={leaderboard} type="points" />
            </TabsContent>
            
            <TabsContent value="streak">
              <LeaderboardList entries={streakLeaderboard} type="streak" />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </AppShell>
  )
}


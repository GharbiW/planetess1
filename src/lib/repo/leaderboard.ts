import type { LeaderboardEntry } from '@/types'
import { fanProfileRepo } from './fanProfile'

// Seed leaderboard with fake users for demo
const SEED_USERS: Array<Omit<LeaderboardEntry, 'rank'>> = [
  {
    userId: 'seed-1',
    username: 'BleuLégendaire',
    avatar: '/placeholder-user.jpg',
    points: 2450,
    streak: 45,
    level: 5
  },
  {
    userId: 'seed-2',
    username: 'TactiqueExpert',
    avatar: '/placeholder-user.jpg',
    points: 1980,
    streak: 28,
    level: 4
  },
  {
    userId: 'seed-3',
    username: 'UltraPassionné',
    avatar: '/placeholder-user.jpg',
    points: 1720,
    streak: 35,
    level: 4
  },
  {
    userId: 'seed-4',
    username: 'HistoireOB',
    avatar: '/placeholder-user.jpg',
    points: 1550,
    streak: 21,
    level: 4
  },
  {
    userId: 'seed-5',
    username: 'FanNuméro1',
    avatar: '/placeholder-user.jpg',
    points: 1340,
    streak: 18,
    level: 3
  },
  {
    userId: 'seed-6',
    username: 'SupporterDévoué',
    avatar: '/placeholder-user.jpg',
    points: 1120,
    streak: 25,
    level: 3
  },
  {
    userId: 'seed-7',
    username: 'AnalystePro',
    avatar: '/placeholder-user.jpg',
    points: 980,
    streak: 12,
    level: 3
  },
  {
    userId: 'seed-8',
    username: 'BleuÉternel',
    avatar: '/placeholder-user.jpg',
    points: 850,
    streak: 30,
    level: 3
  },
  {
    userId: 'seed-9',
    username: 'MaestroTactique',
    avatar: '/placeholder-user.jpg',
    points: 720,
    streak: 14,
    level: 2
  },
  {
    userId: 'seed-10',
    username: 'FanEngagé',
    avatar: '/placeholder-user.jpg',
    points: 620,
    streak: 9,
    level: 2
  }
]

export class LeaderboardRepository {
  getGlobalLeaderboard(limit: number = 50): LeaderboardEntry[] {
    const currentUser = fanProfileRepo.getCurrentProfile()
    
    // Combine current user with seeds
    const allUsers: Array<Omit<LeaderboardEntry, 'rank'>> = [
      {
        userId: currentUser.userId,
        username: currentUser.username,
        avatar: currentUser.avatar,
        points: currentUser.points,
        streak: currentUser.streak,
        level: currentUser.level
      },
      ...SEED_USERS
    ]
    
    // Sort by points descending
    allUsers.sort((a, b) => b.points - a.points)
    
    // Add ranks
    const leaderboard: LeaderboardEntry[] = allUsers.slice(0, limit).map((user, index) => ({
      ...user,
      rank: index + 1
    }))
    
    return leaderboard
  }

  getUserRank(): number {
    const leaderboard = this.getGlobalLeaderboard(1000)
    const currentUser = fanProfileRepo.getCurrentProfile()
    const entry = leaderboard.find(e => e.userId === currentUser.userId)
    return entry?.rank || leaderboard.length + 1
  }

  getTopPlayers(count: number = 10): LeaderboardEntry[] {
    return this.getGlobalLeaderboard(count)
  }

  getStreakLeaderboard(limit: number = 10): LeaderboardEntry[] {
    const currentUser = fanProfileRepo.getCurrentProfile()
    
    const allUsers: Array<Omit<LeaderboardEntry, 'rank'>> = [
      {
        userId: currentUser.userId,
        username: currentUser.username,
        avatar: currentUser.avatar,
        points: currentUser.points,
        streak: currentUser.streak,
        level: currentUser.level
      },
      ...SEED_USERS
    ]
    
    // Sort by streak descending
    allUsers.sort((a, b) => b.streak - a.streak)
    
    const leaderboard: LeaderboardEntry[] = allUsers.slice(0, limit).map((user, index) => ({
      ...user,
      rank: index + 1
    }))
    
    return leaderboard
  }
}

export const leaderboardRepo = new LeaderboardRepository()


import { STORAGE_KEYS, FanProfile, Badge } from '@/types'

const DEFAULT_PROFILE: FanProfile = {
  userId: 'local-user',
  username: 'Fan Bleu',
  avatar: '/placeholder-user.jpg',
  points: 0,
  rank: 'Nouveau Supporter',
  streak: 0,
  level: 1,
  badges: [],
  joinedDate: new Date().toISOString()
}

const RANK_THRESHOLDS = [
  { points: 0, rank: 'Nouveau Supporter', level: 1 },
  { points: 100, rank: 'Fan Engagé', level: 2 },
  { points: 500, rank: 'Supporter Passionné', level: 3 },
  { points: 1000, rank: 'Ultra Bleu', level: 4 },
  { points: 2500, rank: 'Légende Vivante', level: 5 }
]

export class FanProfileRepository {
  private getProfile(): FanProfile {
    if (typeof window === 'undefined') return DEFAULT_PROFILE
    
    const stored = localStorage.getItem(STORAGE_KEYS.FAN_PROFILE)
    if (!stored) {
      this.saveProfile(DEFAULT_PROFILE)
      return DEFAULT_PROFILE
    }
    return JSON.parse(stored)
  }

  private saveProfile(profile: FanProfile): void {
    if (typeof window === 'undefined') return
    localStorage.setItem(STORAGE_KEYS.FAN_PROFILE, JSON.stringify(profile))
  }

  getCurrentProfile(): FanProfile {
    return this.getProfile()
  }

  updateProfile(updates: Partial<FanProfile>): FanProfile {
    const current = this.getProfile()
    const updated = { ...current, ...updates }
    this.saveProfile(updated)
    return updated
  }

  addPoints(points: number, reason: string): FanProfile {
    const profile = this.getProfile()
    const newPoints = profile.points + points
    
    // Update rank and level based on new points
    const newRank = this.calculateRank(newPoints)
    
    const updated: FanProfile = {
      ...profile,
      points: newPoints,
      rank: newRank.rank,
      level: newRank.level
    }
    
    this.saveProfile(updated)
    return updated
  }

  private calculateRank(points: number): { rank: string; level: number } {
    for (let i = RANK_THRESHOLDS.length - 1; i >= 0; i--) {
      if (points >= RANK_THRESHOLDS[i].points) {
        return {
          rank: RANK_THRESHOLDS[i].rank,
          level: RANK_THRESHOLDS[i].level
        }
      }
    }
    return RANK_THRESHOLDS[0]
  }

  updateStreak(): FanProfile {
    const profile = this.getProfile()
    const lastVisit = localStorage.getItem(STORAGE_KEYS.LAST_VISIT)
    const today = new Date().toDateString()
    
    let newStreak = profile.streak
    
    if (!lastVisit) {
      newStreak = 1
    } else {
      const lastDate = new Date(lastVisit)
      const daysDiff = Math.floor((new Date(today).getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24))
      
      if (daysDiff === 1) {
        newStreak = profile.streak + 1
      } else if (daysDiff > 1) {
        newStreak = 1
      }
    }
    
    localStorage.setItem(STORAGE_KEYS.LAST_VISIT, today)
    
    return this.updateProfile({ streak: newStreak })
  }

  addBadge(badge: Badge): FanProfile {
    const profile = this.getProfile()
    const exists = profile.badges.some(b => b.id === badge.id)
    
    if (!exists) {
      const updated = {
        ...profile,
        badges: [...profile.badges, badge]
      }
      this.saveProfile(updated)
      return updated
    }
    
    return profile
  }

  setUsername(username: string): FanProfile {
    return this.updateProfile({ username })
  }
}

export const fanProfileRepo = new FanProfileRepository()


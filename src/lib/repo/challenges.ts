import { STORAGE_KEYS, type Challenge } from '@/types'
import { aiEngine } from '../ai/engine'
import { fanProfileRepo } from './fanProfile'

export class ChallengeRepository {
  getCompletedChallenges(): string[] {
    if (typeof window === 'undefined') return []
    const stored = localStorage.getItem(STORAGE_KEYS.COMPLETED_CHALLENGES)
    return stored ? JSON.parse(stored) : []
  }

  isChallengeCompleted(challengeId: string): boolean {
    return this.getCompletedChallenges().includes(challengeId)
  }

  getTodayChallenge(): Challenge & { isCompleted: boolean } {
    const today = new Date()
    const todayStr = today.toISOString().split('T')[0]
    const challenge = aiEngine.generateDailyChallenge(today, fanProfileRepo.getCurrentProfile().level)
    
    // Check if today's challenge is completed
    const completedToday = this.getCompletedChallenges().some(id => id.endsWith(todayStr))
    
    return {
      ...challenge,
      isCompleted: completedToday
    }
  }

  completeChallenge(challengeId: string, earnedPoints: number): void {
    if (typeof window === 'undefined') return
    
    const today = new Date().toISOString().split('T')[0]
    const uniqueId = `${challengeId}-${today}`
    
    const completed = this.getCompletedChallenges()
    
    if (!completed.includes(uniqueId)) {
      completed.push(uniqueId)
      localStorage.setItem(STORAGE_KEYS.COMPLETED_CHALLENGES, JSON.stringify(completed))
      
      // Add points to profile
      fanProfileRepo.addPoints(earnedPoints, `Challenge completed: ${challengeId}`)
      
      // Update streak
      fanProfileRepo.updateStreak()
    }
  }

  getChallengeHistory(): Array<{ date: string; challengeId: string }> {
    const completed = this.getCompletedChallenges()
    return completed.map(id => {
      const parts = id.split('-')
      const date = parts[parts.length - 1]
      const challengeId = parts.slice(0, -1).join('-')
      return { date, challengeId }
    }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  }

  getWeeklyProgress(): {
    completed: number
    total: number
    streak: number
  } {
    const history = this.getChallengeHistory()
    const now = new Date()
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
    
    const thisWeek = history.filter(h =>
      new Date(h.date) >= weekAgo
    )
    
    const profile = fanProfileRepo.getCurrentProfile()
    
    return {
      completed: thisWeek.length,
      total: 7,
      streak: profile.streak
    }
  }
}

export const challengeRepo = new ChallengeRepository()


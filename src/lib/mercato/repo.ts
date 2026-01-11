import mercatoWindows from '@/data/mercatoWindows.json'
import players from '@/data/mercatoPlayers.json'
import candidates from '@/data/mercatoCandidates.json'
import seedVotes from '@/data/seedVotes.json'
import type {
  MercatoWindow,
  MercatoPlayer,
  MercatoCandidate,
  SeedVote,
  UserVote,
  VoteTally,
  ParticipationStats,
  MercatoStatus
} from '@/types'
import { STORAGE_KEYS } from '@/types'

export class MercatoRepository {
  /**
   * Get all mercato windows with auto-calculated status
   */
  getWindows(): MercatoWindow[] {
    const now = new Date()
    
    return (mercatoWindows as MercatoWindow[]).map(window => ({
      ...window,
      status: this.calculateWindowStatus(window.startAt, window.endAt)
    })).sort((a, b) => {
      // Sort: live first, then upcoming, then closed (by end date desc)
      const statusOrder = { live: 0, upcoming: 1, closed: 2 }
      if (statusOrder[a.status] !== statusOrder[b.status]) {
        return statusOrder[a.status] - statusOrder[b.status]
      }
      return new Date(b.endAt).getTime() - new Date(a.endAt).getTime()
    })
  }

  /**
   * Get a specific window by ID
   */
  getWindow(id: string): MercatoWindow | null {
    const window = mercatoWindows.find(w => w.id === id) as MercatoWindow | undefined
    if (!window) return null
    
    return {
      ...window,
      status: this.calculateWindowStatus(window.startAt, window.endAt)
    }
  }

  /**
   * Calculate window status based on current time
   */
  calculateWindowStatus(startAt: string, endAt: string): MercatoStatus {
    const now = new Date()
    const start = new Date(startAt)
    const end = new Date(endAt)
    
    if (now < start) return 'upcoming'
    if (now >= start && now <= end) return 'live'
    return 'closed'
  }

  /**
   * Get candidates (players) for a specific window
   */
  getCandidates(windowId: string): MercatoPlayer[] {
    const candidate = candidates.find(c => c.windowId === windowId) as MercatoCandidate | undefined
    if (!candidate) return []
    
    return candidate.playerIds
      .map(playerId => players.find(p => p.id === playerId) as MercatoPlayer | undefined)
      .filter((p): p is MercatoPlayer => p !== undefined)
  }

  /**
   * Get a specific player by ID
   */
  getPlayer(id: string): MercatoPlayer | null {
    return players.find(p => p.id === id) as MercatoPlayer || null
  }

  /**
   * Get seed votes for a window (base votes from mock data)
   */
  getSeedVotes(windowId: string): SeedVote[] {
    return seedVotes.filter(sv => sv.windowId === windowId) as SeedVote[]
  }

  /**
   * Get all user votes from localStorage
   */
  getUserVotes(): Record<string, UserVote> {
    if (typeof window === 'undefined') return {}
    
    const stored = localStorage.getItem(STORAGE_KEYS.MERCATO_VOTES)
    if (!stored) return {}
    
    try {
      return JSON.parse(stored) as Record<string, UserVote>
    } catch {
      return {}
    }
  }

  /**
   * Get user vote for a specific window
   */
  getUserVote(windowId: string): UserVote | null {
    const votes = this.getUserVotes()
    return votes[windowId] || null
  }

  /**
   * Save user vote (with cooldown check)
   */
  saveUserVote(windowId: string, playerId: string): { success: boolean; message?: string } {
    // Check if window is live
    const window = this.getWindow(windowId)
    if (!window) {
      return { success: false, message: "Fenêtre de mercato introuvable" }
    }

    if (window.status !== 'live') {
      return { success: false, message: "Le mercato n'est pas ouvert pour le moment" }
    }

    // Check cooldown (30 seconds)
    const lastVoteAt = localStorage.getItem(STORAGE_KEYS.MERCATO_LAST_VOTE)
    if (lastVoteAt) {
      const lastVoteTime = new Date(lastVoteAt).getTime()
      const now = Date.now()
      const timeSinceLastVote = (now - lastVoteTime) / 1000 // seconds
      
      if (timeSinceLastVote < 30) {
        const remaining = Math.ceil(30 - timeSinceLastVote)
        return { success: false, message: `Veuillez attendre ${remaining} seconde${remaining > 1 ? 's' : ''} avant de modifier votre vote` }
      }
    }

    // Save vote
    const votes = this.getUserVotes()
    const previousVote = votes[windowId]
    
    votes[windowId] = {
      windowId,
      playerId,
      updatedAt: new Date().toISOString()
    }
    
    localStorage.setItem(STORAGE_KEYS.MERCATO_VOTES, JSON.stringify(votes))
    localStorage.setItem(STORAGE_KEYS.MERCATO_LAST_VOTE, new Date().toISOString())
    
    // Update participation
    this.markParticipation(windowId)
    
    // Trigger event for UI update
    window.dispatchEvent(new Event('mercatoVoteUpdated'))
    
    return { success: true }
  }

  /**
   * Mark user as participated in a window
   */
  markParticipation(windowId: string): void {
    if (typeof window === 'undefined') return
    
    const stored = localStorage.getItem(STORAGE_KEYS.MERCATO_PARTICIPATION)
    const participation: Record<string, boolean> = stored ? JSON.parse(stored) : {}
    
    participation[windowId] = true
    localStorage.setItem(STORAGE_KEYS.MERCATO_PARTICIPATION, JSON.stringify(participation))
  }

  /**
   * Check if user has participated in a window
   */
  hasParticipated(windowId: string): boolean {
    if (typeof window === 'undefined') return false
    
    const stored = localStorage.getItem(STORAGE_KEYS.MERCATO_PARTICIPATION)
    if (!stored) return false
    
    try {
      const participation: Record<string, boolean> = JSON.parse(stored)
      return participation[windowId] === true
    } catch {
      return false
    }
  }

  /**
   * Get live vote tally for a window (seed votes + user votes)
   */
  getLiveTally(windowId: string): VoteTally[] {
    const seedVotesData = this.getSeedVotes(windowId)
    const userVotes = this.getUserVotes()
    
    // Count votes by player
    const voteCounts: Record<string, number> = {}
    
    // Add seed votes
    seedVotesData.forEach(seedVote => {
      voteCounts[seedVote.playerId] = (voteCounts[seedVote.playerId] || 0) + seedVote.votes
    })
    
    // Add user votes from localStorage
    Object.values(userVotes).forEach(vote => {
      if (vote.windowId === windowId) {
        // If user changed vote, we need to handle it properly
        // For MVP: each user vote adds 1 (simple approach)
        voteCounts[vote.playerId] = (voteCounts[vote.playerId] || 0) + 1
      }
    })
    
    // Convert to array and calculate percentages
    const total = Object.values(voteCounts).reduce((sum, count) => sum + count, 0)
    
    const tally: VoteTally[] = Object.entries(voteCounts)
      .map(([playerId, votes]) => ({
        playerId,
        votes,
        percentage: total > 0 ? (votes / total) * 100 : 0
      }))
      .sort((a, b) => b.votes - a.votes)
    
    return tally
  }

  /**
   * Get participation stats for a window
   */
  getParticipation(windowId: string): ParticipationStats {
    const tally = this.getLiveTally(windowId)
    const totalVotes = tally.reduce((sum, t) => sum + t.votes, 0)
    
    // Count unique voters (from localStorage)
    const userVotes = this.getUserVotes()
    const uniqueVoters = Object.keys(userVotes).filter(k => userVotes[k].windowId === windowId).length
    // Add seed votes as "simulated" unique voters (simplified)
    const seedVoters = tally.length > 0 ? Math.floor(totalVotes / 10) : 0 // Rough estimate
    const totalUniqueVoters = uniqueVoters + seedVoters
    
    const milestones = [100, 500, 1000, 5000, 10000, 25000, 50000]
    const reachedMilestones = milestones.filter(m => totalVotes >= m)
    
    return {
      windowId,
      totalVotes,
      uniqueVoters: totalUniqueVoters,
      milestones,
      reachedMilestones
    }
  }

  /**
   * Get current/active window (live first, else next upcoming)
   */
  getCurrentWindow(): MercatoWindow | null {
    const windows = this.getWindows()
    const liveWindow = windows.find(w => w.status === 'live')
    if (liveWindow) return liveWindow
    
    const upcomingWindow = windows.find(w => w.status === 'upcoming')
    if (upcomingWindow) return upcomingWindow
    
    // Return most recent closed window
    return windows.find(w => w.status === 'closed') || null
  }

  /**
   * Get device ID (for basic anti-abuse)
   */
  getDeviceId(): string {
    if (typeof window === 'undefined') return 'default-device'
    
    let deviceId = localStorage.getItem(STORAGE_KEYS.DEVICE_ID)
    if (!deviceId) {
      deviceId = `device-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
      localStorage.setItem(STORAGE_KEYS.DEVICE_ID, deviceId)
    }
    return deviceId
  }

  /**
   * Check if voting is allowed for a window
   */
  canVote(windowId: string): { allowed: boolean; reason?: string } {
    const window = this.getWindow(windowId)
    if (!window) {
      return { allowed: false, reason: "Fenêtre introuvable" }
    }

    if (window.status === 'upcoming') {
      return { allowed: false, reason: "Le mercato n'a pas encore commencé" }
    }

    if (window.status === 'closed') {
      return { allowed: false, reason: "Le mercato est fermé" }
    }

    return { allowed: true }
  }
}

export const mercatoRepo = new MercatoRepository()



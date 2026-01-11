import type { LiveMatch, GameType } from '@/types'
import { STORAGE_KEYS } from '@/types'
import { profileRepo } from './profile'
import { fanProfileRepo } from './fanProfile'

const GAME_ORDER: GameType[] = ['quiz', 'whoPlayer', 'goalDraw', 'puzzle', 'lineup', 'goalScore']
const GAME_TIME_LIMITS: Record<GameType, number> = {
  quiz: 60,
  whoPlayer: 45,
  goalDraw: 90,
  puzzle: 75,
  lineup: 60,
  goalScore: 90
}

export class LiveMatchRepository {
  private getMatches(): LiveMatch[] {
    if (typeof window === 'undefined') return []
    const stored = localStorage.getItem(STORAGE_KEYS.LIVE_MATCHES)
    return stored ? JSON.parse(stored) : []
  }

  private saveMatches(matches: LiveMatch[]): void {
    if (typeof window === 'undefined') return
    localStorage.setItem(STORAGE_KEYS.LIVE_MATCHES, JSON.stringify(matches))
  }

  private getQueue(): string[] {
    if (typeof window === 'undefined') return []
    const stored = localStorage.getItem(STORAGE_KEYS.MATCHMAKING_QUEUE)
    return stored ? JSON.parse(stored) : []
  }

  private saveQueue(queue: string[]): void {
    if (typeof window === 'undefined') return
    localStorage.setItem(STORAGE_KEYS.MATCHMAKING_QUEUE, JSON.stringify(queue))
  }

  createMatch(player1Id: string): LiveMatch {
    // Check if player is already in queue
    const queue = this.getQueue()
    if (queue.length > 0 && queue[0] !== player1Id) {
      // Match found - join existing match
      const otherPlayerId = queue[0]
      queue.shift()
      this.saveQueue(queue)
      
      return this.joinMatch(otherPlayerId, player1Id)
    }

    // Add to queue
    queue.push(player1Id)
    this.saveQueue(queue)

    // Create match in queued state
    const match: LiveMatch = {
      id: `match-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      player1Id,
      player2Id: '', // Will be set when matched
      status: 'queued',
      currentGameIndex: 0,
      games: GAME_ORDER.map(gameType => ({
        gameType,
        timeLimit: GAME_TIME_LIMITS[gameType],
        scores: {
          player1: 0,
          player2: 0
        }
      })),
      totalScores: {
        player1: 0,
        player2: 0
      },
      createdAt: new Date().toISOString()
    }

    const matches = this.getMatches()
    matches.push(match)
    this.saveMatches(matches)

    return match
  }

  private joinMatch(player1Id: string, player2Id: string): LiveMatch {
    const matches = this.getMatches()
    const match = matches.find(m => m.player1Id === player1Id && m.status === 'queued')
    
    if (match) {
      match.player2Id = player2Id
      match.status = 'starting'
      this.saveMatches(matches)
      return match
    }

    // Create new match if not found
    const newMatch: LiveMatch = {
      id: `match-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      player1Id,
      player2Id,
      status: 'starting',
      currentGameIndex: 0,
      games: GAME_ORDER.map(gameType => ({
        gameType,
        timeLimit: GAME_TIME_LIMITS[gameType],
        scores: {
          player1: 0,
          player2: 0
        }
      })),
      totalScores: {
        player1: 0,
        player2: 0
      },
      createdAt: new Date().toISOString()
    }

    matches.push(newMatch)
    this.saveMatches(matches)
    return newMatch
  }

  startMatch(matchId: string): LiveMatch | null {
    const matches = this.getMatches()
    const match = matches.find(m => m.id === matchId)
    
    if (match && match.status === 'starting') {
      match.status = 'active'
      match.games[0].startTime = new Date().toISOString()
      this.saveMatches(matches)
      return match
    }
    
    return null
  }

  updateGameScore(matchId: string, gameIndex: number, player: 'player1' | 'player2', score: number): void {
    const matches = this.getMatches()
    const match = matches.find(m => m.id === matchId)
    
    if (match && match.games[gameIndex]) {
      match.games[gameIndex].scores[player] = score
      match.totalScores[player] = match.games.reduce((total, game) => total + game.scores[player], 0)
      this.saveMatches(matches)
    }
  }

  advanceToNextGame(matchId: string): LiveMatch | null {
    const matches = this.getMatches()
    const match = matches.find(m => m.id === matchId)
    
    if (match) {
      // End current game
      if (match.games[match.currentGameIndex]) {
        match.games[match.currentGameIndex].endTime = new Date().toISOString()
      }
      
      // Move to next game
      if (match.currentGameIndex < match.games.length - 1) {
        match.currentGameIndex++
        match.games[match.currentGameIndex].startTime = new Date().toISOString()
      } else {
        // All games completed
        match.status = 'finished'
        match.finishedAt = new Date().toISOString()
        
        // Determine winner
        if (match.totalScores.player1 > match.totalScores.player2) {
          match.winner = 'player1'
        } else if (match.totalScores.player2 > match.totalScores.player1) {
          match.winner = 'player2'
        } else {
          match.winner = 'draw'
        }
        
        // Award points to winner
        const currentUserId = profileRepo.getCurrentUserId()
        const isPlayer1 = match.player1Id === currentUserId
        const isPlayer2 = match.player2Id === currentUserId
        
        if (match.winner === 'player1' && isPlayer1) {
          fanProfileRepo.addPoints(100, 'Won live match')
        } else if (match.winner === 'player2' && isPlayer2) {
          fanProfileRepo.addPoints(100, 'Won live match')
        } else if (match.winner === 'draw' && (isPlayer1 || isPlayer2)) {
          fanProfileRepo.addPoints(50, 'Draw in live match')
        }
      }
      
      this.saveMatches(matches)
      return match
    }
    
    return null
  }

  getActiveMatch(playerId: string): LiveMatch | null {
    const matches = this.getMatches()
    return matches.find(m => 
      (m.player1Id === playerId || m.player2Id === playerId) &&
      (m.status === 'queued' || m.status === 'starting' || m.status === 'active')
    ) || null
  }

  getMatch(matchId: string): LiveMatch | null {
    const matches = this.getMatches()
    return matches.find(m => m.id === matchId) || null
  }

  pollMatchUpdates(matchId: string, callback: (match: LiveMatch) => void): () => void {
    const poll = () => {
      const match = this.getMatch(matchId)
      if (match) {
        callback(match)
      }
    }

    // Poll every 3 seconds
    const interval = setInterval(poll, 3000)
    poll() // Initial call

    // Return cleanup function
    return () => clearInterval(interval)
  }

  leaveQueue(playerId: string): void {
    const queue = this.getQueue()
    const index = queue.indexOf(playerId)
    if (index > -1) {
      queue.splice(index, 1)
      this.saveQueue(queue)
    }
  }

  abandonMatch(matchId: string, playerId: string): void {
    const matches = this.getMatches()
    const match = matches.find(m => m.id === matchId)
    
    if (match && (match.status === 'queued' || match.status === 'starting' || match.status === 'active')) {
      // If queued, remove from queue
      if (match.status === 'queued') {
        this.leaveQueue(playerId)
      }
      
      // Mark as finished with opponent as winner
      match.status = 'finished'
      match.finishedAt = new Date().toISOString()
      match.winner = match.player1Id === playerId ? 'player2' : 'player1'
      this.saveMatches(matches)
    }
  }

  getMatchHistory(playerId: string, limit: number = 20): LiveMatch[] {
    const matches = this.getMatches()
    return matches
      .filter(m => 
        (m.player1Id === playerId || m.player2Id === playerId) &&
        m.status === 'finished'
      )
      .sort((a, b) => {
        const aTime = a.finishedAt ? new Date(a.finishedAt).getTime() : 0
        const bTime = b.finishedAt ? new Date(b.finishedAt).getTime() : 0
        return bTime - aTime
      })
      .slice(0, limit)
  }
}
}

export const liveMatchRepo = new LiveMatchRepository()


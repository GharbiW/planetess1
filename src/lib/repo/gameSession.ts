import type { GameSession, GameScore, GameMode, GameType, GameStatus } from '@/types'
import { STORAGE_KEYS } from '@/types'
import { profileRepo } from './profile'
import { fanProfileRepo } from './fanProfile'

export class GameSessionRepository {
  private getSessions(): GameSession[] {
    if (typeof window === 'undefined') return []
    const stored = localStorage.getItem(STORAGE_KEYS.GAME_SESSIONS)
    return stored ? JSON.parse(stored) : []
  }

  private saveSessions(sessions: GameSession[]): void {
    if (typeof window === 'undefined') return
    localStorage.setItem(STORAGE_KEYS.GAME_SESSIONS, JSON.stringify(sessions))
  }

  createSession(mode: GameMode, gameType?: GameType): GameSession {
    const userId = profileRepo.getCurrentUserId()
    const session: GameSession = {
      id: `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      mode,
      gameType,
      status: 'waiting',
      player1Id: userId,
      player2Id: mode === 'live1v1' ? undefined : undefined,
      createdAt: new Date().toISOString(),
      scores: {
        player1: {
          gameType: gameType || 'quiz',
          points: 0,
          timeSpent: 0,
          details: {}
        }
      }
    }

    const sessions = this.getSessions()
    sessions.push(session)
    this.saveSessions(sessions)

    return session
  }

  getSession(sessionId: string): GameSession | null {
    const sessions = this.getSessions()
    return sessions.find(s => s.id === sessionId) || null
  }

  updateScore(sessionId: string, score: GameScore, player: 'player1' | 'player2' = 'player1'): void {
    const sessions = this.getSessions()
    const session = sessions.find(s => s.id === sessionId)
    
    if (session) {
      session.scores[player] = score
      session.status = 'playing'
      this.saveSessions(sessions)
    }
  }

  completeSession(sessionId: string): GameSession | null {
    const sessions = this.getSessions()
    const session = sessions.find(s => s.id === sessionId)
    
    if (session) {
      session.status = 'completed'
      session.completedAt = new Date().toISOString()
      
      // Award points to player
      const playerScore = session.scores.player1
      fanProfileRepo.addPoints(playerScore.points, `Game completed: ${session.gameType || 'live1v1'}`)
      
      this.saveSessions(sessions)
      
      // Update game history
      this.addToHistory(session)
      
      return session
    }
    
    return null
  }

  private addToHistory(session: GameSession): void {
    if (typeof window === 'undefined') return
    
    const history = this.getSessionHistory(profileRepo.getCurrentUserId())
    history.unshift({
      sessionId: session.id,
      mode: session.mode,
      gameType: session.gameType,
      score: session.scores.player1.points,
      completedAt: session.completedAt || new Date().toISOString()
    })
    
    // Keep only last 50 sessions
    const limitedHistory = history.slice(0, 50)
    localStorage.setItem(STORAGE_KEYS.GAME_HISTORY, JSON.stringify(limitedHistory))
  }

  getSessionHistory(userId: string): Array<{
    sessionId: string
    mode: GameMode
    gameType?: GameType
    score: number
    completedAt: string
  }> {
    if (typeof window === 'undefined') return []
    const stored = localStorage.getItem(STORAGE_KEYS.GAME_HISTORY)
    return stored ? JSON.parse(stored) : []
  }

  getBestScore(gameType: GameType, userId: string): number {
    const history = this.getSessionHistory(userId)
    const gameSessions = history.filter(h => h.gameType === gameType)
    
    if (gameSessions.length === 0) return 0
    
    const bestSession = gameSessions.reduce((best, current) => 
      current.score > best.score ? current : best
    )
    
    return bestSession.score
  }

  getRecentSessions(userId: string, limit: number = 10): GameSession[] {
    const sessions = this.getSessions()
    return sessions
      .filter(s => s.player1Id === userId && s.status === 'completed')
      .sort((a, b) => {
        const aTime = a.completedAt ? new Date(a.completedAt).getTime() : 0
        const bTime = b.completedAt ? new Date(b.completedAt).getTime() : 0
        return bTime - aTime
      })
      .slice(0, limit)
  }
}

export const gameSessionRepo = new GameSessionRepository()


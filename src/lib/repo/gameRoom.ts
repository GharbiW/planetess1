import quizQuestions from '@/data/games/quiz-questions.json'
import whoPlayerGames from '@/data/games/who-player-games.json'
import goalDrawings from '@/data/games/goal-drawings.json'
import puzzleImages from '@/data/games/puzzle-images.json'
import lineupQuizzes from '@/data/games/lineup-quizzes.json'
import goalScoreLevels from '@/data/games/goal-score-levels.json'
import type {
  QuizChallenge,
  WhoPlayerGame,
  GoalDrawingGame,
  PuzzleGame,
  LineupQuizGame,
  GoalScoringLevel,
  GameType
} from '@/types'

export class GameRoomRepository {
  // Quiz Games
  getQuizQuestions(): QuizChallenge[] {
    return quizQuestions.filter(q => q.type === 'quiz') as QuizChallenge[]
  }

  getRandomQuiz(difficulty?: 'easy' | 'medium' | 'hard'): QuizChallenge | null {
    const questions = difficulty
      ? this.getQuizQuestions().filter(q => q.difficulty === difficulty)
      : this.getQuizQuestions()
    
    if (questions.length === 0) return null
    const randomIndex = Math.floor(Math.random() * questions.length)
    return questions[randomIndex] as QuizChallenge
  }

  // Who's the Player Games
  getWhoPlayerGames(): WhoPlayerGame[] {
    return whoPlayerGames as WhoPlayerGame[]
  }

  getRandomWhoPlayer(difficulty?: 'easy' | 'medium' | 'hard'): WhoPlayerGame | null {
    const games = difficulty
      ? whoPlayerGames.filter(g => g.difficulty === difficulty)
      : whoPlayerGames
    
    if (games.length === 0) return null
    const randomIndex = Math.floor(Math.random() * games.length)
    return games[randomIndex] as WhoPlayerGame
  }

  // Goal Drawing Games
  getGoalDrawings(): GoalDrawingGame[] {
    return goalDrawings as GoalDrawingGame[]
  }

  getRandomGoalDrawing(difficulty?: 'easy' | 'medium' | 'hard'): GoalDrawingGame | null {
    const drawings = difficulty
      ? goalDrawings.filter(d => d.difficulty === difficulty)
      : goalDrawings
    
    if (drawings.length === 0) return null
    const randomIndex = Math.floor(Math.random() * drawings.length)
    return drawings[randomIndex] as GoalDrawingGame
  }

  // Puzzle Games
  getPuzzleGames(): PuzzleGame[] {
    return puzzleImages as PuzzleGame[]
  }

  getRandomPuzzle(difficulty?: 'easy' | 'medium' | 'hard'): PuzzleGame | null {
    const puzzles = difficulty
      ? puzzleImages.filter(p => p.difficulty === difficulty)
      : puzzleImages
    
    if (puzzles.length === 0) return null
    const randomIndex = Math.floor(Math.random() * puzzles.length)
    return puzzles[randomIndex] as PuzzleGame
  }

  // Lineup Quiz Games
  getLineupQuizzes(): LineupQuizGame[] {
    return lineupQuizzes as LineupQuizGame[]
  }

  getRandomLineupQuiz(): LineupQuizGame | null {
    if (lineupQuizzes.length === 0) return null
    const randomIndex = Math.floor(Math.random() * lineupQuizzes.length)
    return lineupQuizzes[randomIndex] as LineupQuizGame
  }

  // Goal Scoring Levels
  getGoalScoreLevels(difficulty?: 'easy' | 'medium' | 'hard'): GoalScoringLevel[] {
    const levels = goalScoreLevels as GoalScoringLevel[]
    return difficulty
      ? levels.filter(l => l.difficulty === difficulty)
      : levels
  }

  getRandomGoalScoreLevel(difficulty?: 'easy' | 'medium' | 'hard'): GoalScoringLevel | null {
    const levels = this.getGoalScoreLevels(difficulty)
    if (levels.length === 0) return null
    const randomIndex = Math.floor(Math.random() * levels.length)
    return levels[randomIndex]
  }

  // Get random game for a specific type
  getRandomGame(gameType: GameType, difficulty?: 'easy' | 'medium' | 'hard'): any {
    switch (gameType) {
      case 'quiz':
        return this.getRandomQuiz(difficulty)
      case 'whoPlayer':
        return this.getRandomWhoPlayer(difficulty)
      case 'goalDraw':
        return this.getRandomGoalDrawing(difficulty)
      case 'puzzle':
        return this.getRandomPuzzle(difficulty)
      case 'lineup':
        return this.getRandomLineupQuiz()
      case 'goalScore':
        return this.getRandomGoalScoreLevel(difficulty)
      default:
        return null
    }
  }
}

export const gameRoomRepo = new GameRoomRepository()


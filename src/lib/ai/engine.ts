import type { Challenge, StoryNode, DeepDiveAnswer, DeepDiveQuery } from '@/types'
import { dataRepo } from '../repo/data'

/**
 * AI Engine - MVP Implementation
 * Uses deterministic logic + templates
 * Can be replaced with actual AI API calls if OPENAI_API_KEY is present
 */

export class AIEngine {
  /**
   * Generate a daily challenge based on date and user profile
   */
  generateDailyChallenge(date: Date, userLevel: number): Challenge {
    // Use deterministic selection based on date
    return dataRepo.getDailyChallengeByDate(date.toISOString())
  }

  /**
   * Generate a story node based on context
   */
  generateStoryNode(chapterId: string, previousChoices: string[]): StoryNode {
    // Template-based story generation
    const templates = this.getStoryTemplates(chapterId)
    const index = previousChoices.length % templates.length
    
    return templates[index]
  }

  private getStoryTemplates(chapterId: string): StoryNode[] {
    // Hardcoded story templates for MVP
    return [
      {
        id: `node-${chapterId}-1`,
        chapterId,
        content: "C'est le jour du match. L'atmosphère dans le vestiaire est électrique. Le capitaine prend la parole...",
        choices: [
          {
            id: 'choice-1',
            text: "Écouter attentivement son discours motivant",
            nextNodeId: `node-${chapterId}-2`,
            consequences: { points: 10 }
          },
          {
            id: 'choice-2',
            text: "Proposer votre propre analyse tactique",
            nextNodeId: `node-${chapterId}-3`,
            consequences: { points: 15, badgeId: 'tactician' }
          }
        ]
      },
      {
        id: `node-${chapterId}-2`,
        chapterId,
        content: "Le match commence. L'équipe applique le plan prévu. À la 30e minute, une occasion se présente...",
        choices: [
          {
            id: 'choice-3',
            text: "Tenter la frappe de loin",
            nextNodeId: null,
            consequences: { points: 20 }
          },
          {
            id: 'choice-4',
            text: "Faire une passe décisive",
            nextNodeId: null,
            consequences: { points: 25, badgeId: 'playmaker' }
          }
        ]
      }
    ]
  }

  /**
   * Moderate forum posts for toxicity
   */
  moderatePost(text: string): { ok: boolean; reasons: string[]; suggestedRewrite?: string } {
    const toxicWords = ['idiot', 'nul', 'pourri', 'débile', 'crétin']
    const reasons: string[] = []
    
    const lowerText = text.toLowerCase()
    let isToxic = false
    
    for (const word of toxicWords) {
      if (lowerText.includes(word)) {
        isToxic = true
        reasons.push(`Langage inapproprié détecté: "${word}"`)
      }
    }
    
    // Check for excessive caps
    const capsRatio = (text.match(/[A-Z]/g) || []).length / text.length
    if (capsRatio > 0.5 && text.length > 20) {
      reasons.push("Utilisation excessive de majuscules (considéré comme agressif)")
    }
    
    if (isToxic || reasons.length > 0) {
      return {
        ok: false,
        reasons,
        suggestedRewrite: this.suggestRewrite(text, toxicWords)
      }
    }
    
    return { ok: true, reasons: [] }
  }

  private suggestRewrite(text: string, toxicWords: string[]): string {
    let rewritten = text
    for (const word of toxicWords) {
      const regex = new RegExp(word, 'gi')
      rewritten = rewritten.replace(regex, '[...]')
    }
    return rewritten + '\n\nSuggestion: Reformulez de manière constructive.'
  }

  /**
   * Explain historical events based on available sources
   */
  explainDeepDive(query: DeepDiveQuery): DeepDiveAnswer {
    const { query: questionText, sources } = query
    
    // Simple keyword matching for MVP
    const keywords = questionText.toLowerCase().split(' ')
    const relevantSources: Array<{ title: string; excerpt: string; id: string }> = []
    
    // Search in exhibits
    const exhibits = dataRepo.getExhibits()
    for (const exhibit of exhibits) {
      const matchScore = keywords.filter(kw =>
        exhibit.title.toLowerCase().includes(kw) ||
        exhibit.longDesc.toLowerCase().includes(kw)
      ).length
      
      if (matchScore > 0) {
        relevantSources.push({
          title: exhibit.title,
          excerpt: exhibit.shortDesc,
          id: exhibit.id
        })
      }
    }
    
    // Search in matches
    const matches = dataRepo.getLegendMatches()
    for (const match of matches) {
      const matchScore = keywords.filter(kw =>
        match.title.toLowerCase().includes(kw) ||
        match.significance.toLowerCase().includes(kw)
      ).length
      
      if (matchScore > 0) {
        relevantSources.push({
          title: match.title,
          excerpt: match.significance,
          id: match.id
        })
      }
    }
    
    // Limit to top 3
    const topSources = relevantSources.slice(0, 3)
    
    // Generate answer
    let answer = "D'après les archives du club:\n\n"
    
    if (topSources.length === 0) {
      answer = "Je n'ai pas trouvé d'informations précises dans les archives pour répondre à cette question. Essayez de reformuler ou d'être plus spécifique."
      return {
        answer,
        sources: [],
        confidence: 0
      }
    }
    
    answer += topSources.map((s, i) =>
      `${i + 1}. **${s.title}**: ${s.excerpt}`
    ).join('\n\n')
    
    answer += '\n\nSources: ' + topSources.map(s => `[${s.title}]`).join(', ')
    
    return {
      answer,
      sources: topSources,
      confidence: Math.min(topSources.length / 3, 1)
    }
  }

  /**
   * Generate fitness tips based on user data
   */
  generateFitnessTip(userLevel: number, recentActivity: string[]): string {
    const tips = [
      "Les joueurs pros s'échauffent toujours 15 minutes avant l'entraînement. Faites de même!",
      "L'hydratation est clé: buvez 500ml d'eau 2h avant l'effort.",
      "Le repos fait partie de l'entraînement: prévoyez 1-2 jours de récupération par semaine.",
      "La mobilité prévient les blessures: 10 minutes d'étirements dynamiques chaque jour.",
      "Progression graduelle: augmentez l'intensité de 10% maximum par semaine.",
      "Le sommeil c'est la récupération: visez 7-9h par nuit comme les pros."
    ]
    
    const index = userLevel % tips.length
    return tips[index]
  }

  /**
   * Simulate match outcome based on team stats
   */
  simulateMatch(teamAPlayers: string[], teamBPlayers: string[], teamATactics: string, teamBTactics: string): {
    scoreA: number
    scoreB: number
    events: Array<{ minute: number; type: string; team: string; description: string }>
  } {
    // Simple simulation based on player count and tactics
    const allPlayers = dataRepo.getPlayerStats()
    
    const teamAStats = teamAPlayers.map(pId =>
      allPlayers.find(p => p.id === pId)
    ).filter(Boolean)
    
    const teamBStats = teamBPlayers.map(pId =>
      allPlayers.find(p => p.id === pId)
    ).filter(Boolean)
    
    const teamAPower = teamAStats.reduce((sum, p) => sum + (p?.overall || 0), 0) / teamAStats.length
    const teamBPower = teamBStats.reduce((sum, p) => sum + (p?.overall || 0), 0) / teamBStats.length
    
    // Tactics modifier
    const tacticsModifier = {
      'offensive': 1.1,
      'balanced': 1.0,
      'defensive': 0.9,
      'counter': 1.05
    }
    
    const finalAPower = teamAPower * (tacticsModifier[teamATactics as keyof typeof tacticsModifier] || 1.0)
    const finalBPower = teamBPower * (tacticsModifier[teamBTactics as keyof typeof tacticsModifier] || 1.0)
    
    // Calculate score with randomness
    const scoreA = Math.max(0, Math.round((finalAPower / 20) + (Math.random() * 2) - 1))
    const scoreB = Math.max(0, Math.round((finalBPower / 20) + (Math.random() * 2) - 1))
    
    // Generate events
    const events: Array<{ minute: number; type: string; team: string; description: string }> = []
    
    for (let i = 0; i < scoreA; i++) {
      events.push({
        minute: Math.floor(Math.random() * 90) + 1,
        type: 'goal',
        team: 'A',
        description: `But de ${teamAPlayers[i % teamAPlayers.length]}!`
      })
    }
    
    for (let i = 0; i < scoreB; i++) {
      events.push({
        minute: Math.floor(Math.random() * 90) + 1,
        type: 'goal',
        team: 'B',
        description: `But de ${teamBPlayers[i % teamBPlayers.length]}!`
      })
    }
    
    // Sort by minute
    events.sort((a, b) => a.minute - b.minute)
    
    return { scoreA, scoreB, events }
  }
}

export const aiEngine = new AIEngine()


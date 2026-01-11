import type { Exhibit, GuideResponse } from '@/types'
import { dataRepo } from '../repo/data'

/**
 * Museum Guide Engine - Local RAG Implementation
 * Uses keyword matching and template-based generation
 * Provides museum-specific guidance for exhibits
 */

export class GuideEngine {
  /**
   * Search for relevant exhibits based on question keywords
   */
  searchSources(question: string, exhibit: Exhibit, allExhibits: Exhibit[]): Exhibit[] {
    // Tokenize question into keywords (remove common words)
    const stopWords = ['le', 'la', 'les', 'un', 'une', 'des', 'de', 'du', 'et', 'ou', 'à', 'par', 'pour', 'avec', 'sur', 'dans', 'est', 'sont', 'était', 'être', 'avoir', 'a', 'as', 'ce', 'cette', 'ces', 'quoi', 'qui', 'que', 'quel', 'quelle', 'comment', 'pourquoi', 'quand', 'où']
    const keywords = question
      .toLowerCase()
      .split(/[\s,\.;:!?]+/)
      .filter(word => word.length > 2 && !stopWords.includes(word))

    // Score exhibits by keyword matches
    const scoredExhibits: Array<{ exhibit: Exhibit; score: number }> = []

    for (const ex of allExhibits) {
      if (ex.id === exhibit.id) continue // Skip current exhibit

      let score = 0

      // Check title
      const titleLower = ex.title.toLowerCase()
      for (const kw of keywords) {
        if (titleLower.includes(kw)) score += 3
      }

      // Check description
      const descLower = ex.longDesc.toLowerCase()
      for (const kw of keywords) {
        if (descLower.includes(kw)) score += 2
      }

      // Check short description
      const shortDescLower = ex.shortDesc.toLowerCase()
      for (const kw of keywords) {
        if (shortDescLower.includes(kw)) score += 1
      }

      // Check tags
      for (const tag of ex.tags) {
        const tagLower = tag.toLowerCase()
        for (const kw of keywords) {
          if (tagLower.includes(kw)) score += 2
        }
      }

      // Check trivia
      for (const trivia of ex.trivia) {
        const triviaLower = trivia.toLowerCase()
        for (const kw of keywords) {
          if (triviaLower.includes(kw)) score += 1
        }
      }

      if (score > 0) {
        scoredExhibits.push({ exhibit: ex, score })
      }
    }

    // Sort by score and return top matches (2-4 exhibits)
    return scoredExhibits
      .sort((a, b) => b.score - a.score)
      .slice(0, 4)
      .map(item => item.exhibit)
  }

  /**
   * Answer a question about an exhibit using matched sources
   */
  answerQuestion(question: string, exhibit: Exhibit, sources: Exhibit[]): GuideResponse {
    const questionLower = question.toLowerCase()

    // Try to match common question patterns
    let answer = ''
    let confidence = 0.7

    // Questions about year/era
    if (questionLower.match(/\b(année|an|années|époque|quand|date|anniversaire)\b/)) {
      answer = `Cette exposition date de ${exhibit.year}. `
      if (sources.length > 0) {
        answer += `Cette période a été marquée par d'autres événements importants du club. `
        const relatedYears = sources.slice(0, 2).map(s => s.year).join(' et ')
        answer += `Par exemple, en ${relatedYears}, le club a vécu des moments historiques similaires.`
      }
      confidence = 0.9
    }
    // Questions about achievements/records
    else if (questionLower.match(/\b(réalisations?|accomplissements?|exploits?|records?|record|performance|statistique)\b/)) {
      answer = exhibit.longDesc + ' '
      if (exhibit.trivia.length > 0) {
        answer += `\n\nFaits marquants : ${exhibit.trivia.slice(0, 2).join(' ; ')}.`
      }
      if (sources.length > 0) {
        answer += `\n\nPour approfondir, je vous invite à explorer d'autres expositions liées, notamment : ${sources.slice(0, 2).map(s => s.title).join(' et ')}.`
      }
      confidence = 0.85
    }
    // Questions about significance/importance
    else if (questionLower.match(/\b(importance|signification|impact|influence|rôle|contribution|apport)\b/)) {
      answer = `Cette exposition est importante car elle représente ${exhibit.shortDesc.toLowerCase()}. `
      answer += exhibit.longDesc
      if (sources.length > 0) {
        answer += `\n\nPour comprendre le contexte plus large, vous pouvez consulter : ${sources.map(s => s.title).join(', ')}.`
      }
      confidence = 0.8
    }
    // Questions about type/category
    else if (questionLower.match(/\b(type|catégorie|genre|sorte|nature|espèce)\b/)) {
      answer = `Cette exposition est de type "${exhibit.type}". `
      answer += `Elle appartient à la salle "${dataRepo.getMuseumRoom(exhibit.roomId)?.title || exhibit.roomId}". `
      answer += `Les tags associés sont : ${exhibit.tags.join(', ')}.`
      confidence = 0.9
    }
    // Questions about tags/themes
    else if (questionLower.match(/\b(thèmes?|tags?|sujets?|domaines?|thématiques?)\b/)) {
      answer = `Cette exposition couvre les thèmes suivants : ${exhibit.tags.join(', ')}. `
      if (sources.length > 0) {
        answer += `\n\nD'autres expositions partagent ces thèmes : ${sources.slice(0, 3).map(s => `${s.title} (${s.tags.slice(0, 2).join(', ')})`).join(' ; ')}.`
      }
      confidence = 0.9
    }
    // General questions - use exhibit description
    else {
      answer = `D'après les archives du musée, ${exhibit.shortDesc.toLowerCase()}. `
      answer += exhibit.longDesc

      // Add relevant trivia
      if (exhibit.trivia.length > 0 && questionLower.length > 10) {
        answer += `\n\nSaviez-vous que : ${exhibit.trivia[0]} ?`
      }

      // Cite specific sources
      if (sources.length > 0) {
        answer += `\n\nInformations complémentaires disponibles dans : ${sources.slice(0, 2).map(s => s.title).join(' et ')}.`
      }

      confidence = 0.7
    }

    // Build sources array for response
    const sourceObjects = sources.map(ex => ({
      id: ex.id,
      title: ex.title,
      excerpt: ex.shortDesc
    }))

    // Also include the current exhibit's sources if available
    if (exhibit.sources && exhibit.sources.length > 0) {
      // Add exhibit's own sources as additional context
      for (const source of exhibit.sources) {
        if (!sourceObjects.find(s => s.title === source)) {
          sourceObjects.push({
            id: exhibit.id,
            title: source,
            excerpt: exhibit.shortDesc
          })
        }
      }
    }

    return {
      answer,
      sources: sourceObjects.slice(0, 5), // Limit to 5 sources
      confidence
    }
  }

  /**
   * Suggest related exhibits based on tag overlap
   */
  suggestRelated(exhibit: Exhibit, allExhibits: Exhibit[]): Exhibit[] {
    if (exhibit.tags.length === 0) {
      // Fallback: same room or similar year
      return allExhibits
        .filter(ex => ex.id !== exhibit.id && (ex.roomId === exhibit.roomId || Math.abs(ex.year - exhibit.year) < 10))
        .slice(0, 4)
    }

    // Score exhibits by tag overlap
    const scoredExhibits: Array<{ exhibit: Exhibit; score: number }> = []

    for (const ex of allExhibits) {
      if (ex.id === exhibit.id) continue

      let score = 0

      // Count matching tags
      for (const tag of exhibit.tags) {
        if (ex.tags.includes(tag)) {
          score += 2
        }
      }

      // Bonus for same room
      if (ex.roomId === exhibit.roomId) {
        score += 1
      }

      // Bonus for similar year (within 10 years)
      if (Math.abs(ex.year - exhibit.year) < 10) {
        score += 1
      }

      // Bonus for same type
      if (ex.type === exhibit.type) {
        score += 1
      }

      if (score > 0) {
        scoredExhibits.push({ exhibit: ex, score })
      }
    }

    // Sort by score and return top 2-4 exhibits
    const topMatches = scoredExhibits
      .sort((a, b) => b.score - a.score)
      .slice(0, 4)
      .map(item => item.exhibit)

    // If we don't have enough matches, add exhibits from same room
    if (topMatches.length < 2) {
      const sameRoomExhibits = allExhibits.filter(
        ex => ex.id !== exhibit.id && 
        ex.roomId === exhibit.roomId && 
        !topMatches.find(m => m.id === ex.id)
      )
      topMatches.push(...sameRoomExhibits.slice(0, 2 - topMatches.length))
    }

    return topMatches.slice(0, 4)
  }

  /**
   * Handle unknown questions with fallback response
   */
  handleUnknownQuestion(exhibit: Exhibit, relatedExhibits: Exhibit[]): GuideResponse {
    return {
      answer: `Je n'ai pas encore cette information précise dans les archives du musée pour cette exposition. Cependant, je peux vous dire que ${exhibit.shortDesc.toLowerCase()}. Pour en savoir plus, je vous invite à explorer les expositions suivantes qui pourraient contenir des éléments de réponse : ${relatedExhibits.slice(0, 2).map(ex => ex.title).join(' et ')}.`,
      sources: relatedExhibits.slice(0, 2).map(ex => ({
        id: ex.id,
        title: ex.title,
        excerpt: ex.shortDesc
      })),
      confidence: 0.3
    }
  }
}

export const guideEngine = new GuideEngine()


import type { Exhibit, MuseumRoom, TourStep } from '@/types'
import { dataRepo } from '@/lib/repo/data'

/**
 * Museum Repository - Museum-specific helper methods
 * Wraps data repository with museum-specific logic
 */

export class MuseumRepository {
  /**
   * Get today's highlight exhibit (deterministic based on day of year)
   */
  getTodayHighlight(): Exhibit | null {
    const exhibits = dataRepo.getExhibits()
    if (exhibits.length === 0) return null

    // Use day of year (1-365) to select exhibit deterministically
    const today = new Date()
    const startOfYear = new Date(today.getFullYear(), 0, 0)
    const dayOfYear = Math.floor((today.getTime() - startOfYear.getTime()) / (1000 * 60 * 60 * 24))
    
    const index = dayOfYear % exhibits.length
    return exhibits[index]
  }

  /**
   * Get exhibits filtered by tag
   */
  getExhibitsByTag(tag: string): Exhibit[] {
    return dataRepo.getExhibits().filter(ex => ex.tags.includes(tag))
  }

  /**
   * Get exhibits filtered by era (year range)
   */
  getExhibitsByEra(startYear: number, endYear: number): Exhibit[] {
    return dataRepo.getExhibits().filter(ex => ex.year >= startYear && ex.year <= endYear)
  }

  /**
   * Get tour order (rooms + exhibits in logical order)
   */
  getTourOrder(): TourStep[] {
    const rooms = dataRepo.getMuseumRooms().sort((a, b) => a.order - b.order)
    const allExhibits = dataRepo.getExhibits()

    const tourSteps: TourStep[] = []
    let stepNumber = 1

    for (const room of rooms) {
      const roomExhibits = allExhibits
        .filter(ex => ex.roomId === room.id)
        .sort((a, b) => a.year - b.year) // Sort by year within room

      for (const exhibit of roomExhibits) {
        tourSteps.push({
          roomId: room.id,
          roomTitle: room.title,
          exhibitId: exhibit.id,
          exhibitTitle: exhibit.title,
          stepNumber: stepNumber++
        })
      }
    }

    return tourSteps
  }

  /**
   * Get related exhibits by tag overlap
   */
  getRelatedExhibits(exhibitId: string, limit: number = 4): Exhibit[] {
    const exhibit = dataRepo.getExhibit(exhibitId)
    if (!exhibit || exhibit.tags.length === 0) {
      // Fallback: same room
      const sameRoomExhibits = dataRepo.getExhibits().filter(
        ex => ex.id !== exhibitId && ex.roomId === exhibit?.roomId
      )
      return sameRoomExhibits.slice(0, limit)
    }

    const allExhibits = dataRepo.getExhibits()
    const scoredExhibits: Array<{ exhibit: Exhibit; score: number }> = []

    for (const ex of allExhibits) {
      if (ex.id === exhibitId) continue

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

    return scoredExhibits
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
      .map(item => item.exhibit)
  }

  /**
   * Get exhibits by room with optional theme filter
   */
  getExhibitsByRoom(roomId: string, theme?: string): Exhibit[] {
    let exhibits = dataRepo.getExhibitsByRoom(roomId)

    if (theme && theme !== 'all') {
      exhibits = exhibits.filter(ex => 
        ex.tags.includes(theme.toLowerCase()) || 
        ex.type === theme.toLowerCase()
      )
    }

    return exhibits
  }

  /**
   * Get min and max years from all exhibits (for eras calculation)
   */
  getEraRange(): { min: number; max: number } {
    const exhibits = dataRepo.getExhibits()
    if (exhibits.length === 0) {
      return { min: 1925, max: 2025 }
    }

    const years = exhibits.map(ex => ex.year)
    return {
      min: Math.min(...years),
      max: Math.max(...years)
    }
  }

  /**
   * Get rooms by theme
   */
  getRoomsByTheme(theme: string): MuseumRoom[] {
    if (theme === 'all') {
      return dataRepo.getMuseumRooms()
    }

    // Filter rooms by theme (using room theme field or exhibits in room)
    const allRooms = dataRepo.getMuseumRooms()
    const themeLower = theme.toLowerCase()

    return allRooms.filter(room => {
      // Check room theme
      if (room.theme.toLowerCase().includes(themeLower)) {
        return true
      }

      // Check if room has exhibits with this tag
      const roomExhibits = dataRepo.getExhibitsByRoom(room.id)
      return roomExhibits.some(ex => 
        ex.tags.some(tag => tag.toLowerCase().includes(themeLower)) ||
        ex.type.toLowerCase().includes(themeLower)
      )
    })
  }

  /**
   * Get exhibit count by room
   */
  getExhibitCountByRoom(roomId: string): number {
    return dataRepo.getExhibitsByRoom(roomId).length
  }

  /**
   * Search exhibits by query
   */
  searchExhibits(query: string): Exhibit[] {
    const queryLower = query.toLowerCase()
    const keywords = queryLower.split(/\s+/).filter(kw => kw.length > 2)

    const allExhibits = dataRepo.getExhibits()
    const scoredExhibits: Array<{ exhibit: Exhibit; score: number }> = []

    for (const exhibit of allExhibits) {
      let score = 0

      for (const kw of keywords) {
        if (exhibit.title.toLowerCase().includes(kw)) score += 3
        if (exhibit.shortDesc.toLowerCase().includes(kw)) score += 2
        if (exhibit.longDesc.toLowerCase().includes(kw)) score += 1
        if (exhibit.tags.some(tag => tag.toLowerCase().includes(kw))) score += 2
        if (exhibit.type.toLowerCase().includes(kw)) score += 1
      }

      if (score > 0) {
        scoredExhibits.push({ exhibit, score })
      }
    }

    return scoredExhibits
      .sort((a, b) => b.score - a.score)
      .map(item => item.exhibit)
  }
}

export const museumRepo = new MuseumRepository()


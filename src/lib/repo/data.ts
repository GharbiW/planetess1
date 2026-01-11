import clubProfile from '@/data/clubProfile.json'
import museumRooms from '@/data/museumRooms.json'
import exhibits from '@/data/exhibits.json'
import legendsMatches from '@/data/legendsMatches.json'
import dailyChallenges from '@/data/dailyChallenges.json'
import playerRoutines from '@/data/playerRoutines.json'
import statsPlayers from '@/data/statsPlayers.json'
import communitySeed from '@/data/communitySeed.json'

import type {
  ClubProfile,
  MuseumRoom,
  Exhibit,
  LegendMatch,
  Challenge,
  PlayerRoutine,
  PlayerStats,
  CommunityPost
} from '@/types'

export class DataRepository {
  getClubProfile(): ClubProfile {
    return clubProfile as ClubProfile
  }

  getMuseumRooms(): MuseumRoom[] {
    return museumRooms as MuseumRoom[]
  }

  getMuseumRoom(id: string): MuseumRoom | null {
    return museumRooms.find(room => room.id === id) as MuseumRoom || null
  }

  getExhibits(): Exhibit[] {
    return exhibits as Exhibit[]
  }

  getExhibitsByRoom(roomId: string): Exhibit[] {
    return exhibits.filter(ex => ex.roomId === roomId) as Exhibit[]
  }

  getExhibit(id: string): Exhibit | null {
    return exhibits.find(ex => ex.id === id) as Exhibit || null
  }

  getLegendMatches(): LegendMatch[] {
    return legendsMatches as LegendMatch[]
  }

  getLegendMatch(id: string): LegendMatch | null {
    return legendsMatches.find(m => m.id === id) as LegendMatch || null
  }

  getDailyChallenges(): Challenge[] {
    return dailyChallenges as Challenge[]
  }

  getDailyChallengeByDate(date: string): Challenge {
    // Déterministe: utilise le jour de l'année pour choisir un défi
    const dayOfYear = this.getDayOfYear(new Date(date))
    const challenges = dailyChallenges as Challenge[]
    const index = dayOfYear % challenges.length
    return challenges[index]
  }

  private getDayOfYear(date: Date): number {
    const start = new Date(date.getFullYear(), 0, 0)
    const diff = date.getTime() - start.getTime()
    const oneDay = 1000 * 60 * 60 * 24
    return Math.floor(diff / oneDay)
  }

  getPlayerRoutines(): PlayerRoutine[] {
    return playerRoutines as PlayerRoutine[]
  }

  getPlayerRoutine(id: string): PlayerRoutine | null {
    return playerRoutines.find(r => r.id === id) as PlayerRoutine || null
  }

  getPlayerStats(): PlayerStats[] {
    return statsPlayers as PlayerStats[]
  }

  getCommunityPosts(): CommunityPost[] {
    return communitySeed as CommunityPost[]
  }

  searchExhibits(query: string, tags?: string[]): Exhibit[] {
    let results = exhibits as Exhibit[]
    
    if (query) {
      const lowerQuery = query.toLowerCase()
      results = results.filter(ex =>
        ex.title.toLowerCase().includes(lowerQuery) ||
        ex.shortDesc.toLowerCase().includes(lowerQuery) ||
        ex.longDesc.toLowerCase().includes(lowerQuery)
      )
    }
    
    if (tags && tags.length > 0) {
      results = results.filter(ex =>
        tags.some(tag => ex.tags.includes(tag))
      )
    }
    
    return results
  }

  getTimelineEvents(): Array<{
    date: string
    title: string
    type: 'match' | 'exhibit' | 'room'
    id: string
  }> {
    const events: Array<{
      date: string
      title: string
      type: 'match' | 'exhibit' | 'room'
      id: string
    }> = []
    
    // Add matches
    legendsMatches.forEach(match => {
      events.push({
        date: match.date,
        title: match.title,
        type: 'match',
        id: match.id
      })
    })
    
    // Add exhibits
    exhibits.forEach(exhibit => {
      events.push({
        date: `${exhibit.year}-01-01`,
        title: exhibit.title,
        type: 'exhibit',
        id: exhibit.id
      })
    })
    
    // Sort by date
    events.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    
    return events
  }
}

export const dataRepo = new DataRepository()


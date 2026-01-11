import stadiums from '@/data/stadiums.json'
import upcomingMatches from '@/data/upcomingMatches.json'
import rdvPoints from '@/data/rdvPoints.json'
import transitTemplates from '@/data/transitTemplates.json'
import type {
  Stadium,
  Match,
  RdvPoint,
  TransitTemplate,
  CarpoolPost,
  CarpoolBooking
} from '@/types'
import { STORAGE_KEYS } from '@/types'

export class GoStadiumRepository {
  getStadiums(): Stadium[] {
    return stadiums as Stadium[]
  }

  getStadium(id: string): Stadium | null {
    return stadiums.find(s => s.id === id) as Stadium || null
  }

  getUpcomingMatches(): Match[] {
    return upcomingMatches as Match[]
  }

  getMatch(id: string): Match | null {
    return upcomingMatches.find(m => m.id === id) as Match || null
  }

  getMatchesByStadium(stadiumId: string): Match[] {
    return upcomingMatches.filter(m => m.stadiumId === stadiumId) as Match[]
  }

  getRdvPoints(): RdvPoint[] {
    return rdvPoints as RdvPoint[]
  }

  getRdvPointsByZone(zone: string): RdvPoint[] {
    return rdvPoints.filter(p => p.zone === zone) as RdvPoint[]
  }

  getRdvPoint(id: string): RdvPoint | null {
    return rdvPoints.find(p => p.id === id) as RdvPoint || null
  }

  getTransitTemplate(stadiumId: string, originZone: string): TransitTemplate | null {
    return transitTemplates.find(
      t => t.stadiumId === stadiumId && t.originZone === originZone
    ) as TransitTemplate || null
  }

  getTransitTemplatesByStadium(stadiumId: string): TransitTemplate[] {
    return transitTemplates.filter(t => t.stadiumId === stadiumId) as TransitTemplate[]
  }

  // Carpool Posts (stored in localStorage for MVP)
  getCarpoolPosts(matchId?: string): CarpoolPost[] {
    if (typeof window === 'undefined') return []
    
    const stored = localStorage.getItem(STORAGE_KEYS.CARPOOL_POSTS)
    if (!stored) return []
    
    try {
      const posts = JSON.parse(stored) as CarpoolPost[]
      if (matchId) {
        return posts.filter(p => p.matchId === matchId && p.status === 'active')
      }
      return posts.filter(p => p.status === 'active')
    } catch {
      return []
    }
  }

  getCarpoolPost(id: string): CarpoolPost | null {
    const posts = this.getCarpoolPosts()
    return posts.find(p => p.id === id) || null
  }

  createCarpoolPost(post: Omit<CarpoolPost, 'id' | 'createdAt' | 'seatsTaken'>): CarpoolPost {
    const posts = this.getCarpoolPosts()
    const newPost: CarpoolPost = {
      ...post,
      id: `carpool-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date().toISOString(),
      seatsTaken: 0
    }
    
    posts.push(newPost)
    localStorage.setItem(STORAGE_KEYS.CARPOOL_POSTS, JSON.stringify(posts))
    return newPost
  }

  updateCarpoolPost(id: string, updates: Partial<CarpoolPost>): CarpoolPost | null {
    const posts = this.getCarpoolPosts()
    const index = posts.findIndex(p => p.id === id)
    if (index === -1) return null
    
    posts[index] = { ...posts[index], ...updates }
    localStorage.setItem(STORAGE_KEYS.CARPOOL_POSTS, JSON.stringify(posts))
    return posts[index]
  }

  // Carpool Bookings
  getBookings(postId?: string): CarpoolBooking[] {
    if (typeof window === 'undefined') return []
    
    const stored = localStorage.getItem(STORAGE_KEYS.CARPOOL_BOOKINGS)
    if (!stored) return []
    
    try {
      const bookings = JSON.parse(stored) as CarpoolBooking[]
      if (postId) {
        return bookings.filter(b => b.postId === postId)
      }
      return bookings
    } catch {
      return []
    }
  }

  createBooking(booking: Omit<CarpoolBooking, 'id' | 'createdAt'>): CarpoolBooking {
    const bookings = this.getBookings()
    const newBooking: CarpoolBooking = {
      ...booking,
      id: `booking-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date().toISOString()
    }
    
    bookings.push(newBooking)
    localStorage.setItem(STORAGE_KEYS.CARPOOL_BOOKINGS, JSON.stringify(bookings))
    return newBooking
  }

  updateBooking(id: string, updates: Partial<CarpoolBooking>): CarpoolBooking | null {
    const bookings = this.getBookings()
    const index = bookings.findIndex(b => b.id === id)
    if (index === -1) return null
    
    bookings[index] = { ...bookings[index], ...updates }
    localStorage.setItem(STORAGE_KEYS.CARPOOL_BOOKINGS, JSON.stringify(bookings))
    return bookings[index]
  }

  // Matching logic
  findMatchingPosts(matchId: string, userPost: CarpoolPost): CarpoolPost[] {
    const allPosts = this.getCarpoolPosts(matchId)
    
    // Filter out the user's own post
    const otherPosts = allPosts.filter(p => p.id !== userPost.id)
    
    // Simple matching: opposite type, similar time, compatible preferences
    return otherPosts.filter(post => {
      // Must be opposite type
      if (post.type === userPost.type) return false
      
      // Time compatibility (within 30 minutes)
      const userTime = new Date(userPost.departTime).getTime()
      const postTime = new Date(post.departTime).getTime()
      const timeDiff = Math.abs(userTime - postTime) / (1000 * 60) // minutes
      if (timeDiff > 30) return false
      
      // Zone compatibility (same zone or nearby)
      if (userPost.fromIsRdvPoint && post.fromIsRdvPoint) {
        // Both using RDV points - check if same zone
        const userZone = this.getRdvPoint(userPost.rdvPointId || '')?.zone
        const postZone = this.getRdvPoint(post.rdvPointId || '')?.zone
        if (userZone && postZone && userZone !== postZone) {
          // Different zones but could still match if close
          return true // Allow for now, can be refined
        }
      }
      
      // Seat availability
      if (post.type === 'offer') {
        const availableSeats = post.seats - post.seatsTaken
        if (availableSeats < userPost.seats) return false
      } else {
        if (userPost.seats < post.seats) return false
      }
      
      // Preference compatibility (basic)
      if (userPost.preferences.smoking === 'forbidden' && post.preferences.smoking === 'allowed') {
        return false
      }
      if (userPost.preferences.smoking === 'allowed' && post.preferences.smoking === 'forbidden') {
        return false
      }
      
      return true
    })
  }

  // Get zones for a city
  getZonesForCity(city: string): string[] {
    const points = this.getRdvPoints()
    const zones = new Set<string>()
    points.forEach(p => {
      if (p.city === city) {
        zones.add(p.zone)
      }
    })
    return Array.from(zones)
  }
}

export const goStadiumRepo = new GoStadiumRepository()


import type { MercatoDonation, MercatoCrowdfunding, MercatoWindow } from '@/types'
import { STORAGE_KEYS } from '@/types'
import { mercatoRepo } from './repo'

export class MercatoDonationRepository {
  private readonly TARGET_AMOUNT = 1000000 // 1 million euros
  private readonly SEED_DONATIONS: MercatoDonation[] = [
    {
      id: 'seed-1',
      windowId: 'summer-2025',
      userId: 'fan-1',
      userName: 'Jean Dupont',
      amount: 5000,
      createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
      isAnonymous: false
    },
    {
      id: 'seed-2',
      windowId: 'summer-2025',
      userId: 'fan-2',
      userName: 'Marie Martin',
      amount: 2500,
      createdAt: new Date(Date.now() - 86400000).toISOString(),
      isAnonymous: false
    },
    {
      id: 'seed-3',
      windowId: 'summer-2025',
      userId: 'fan-3',
      userName: 'Pierre Bernard',
      amount: 1000,
      createdAt: new Date(Date.now() - 3600000).toISOString(),
      isAnonymous: false
    },
    {
      id: 'seed-4',
      windowId: 'summer-2025',
      userId: 'fan-4',
      amount: 500,
      createdAt: new Date(Date.now() - 1800000).toISOString(),
      isAnonymous: true
    }
  ]

  /**
   * Get all donations from localStorage
   */
  private getDonations(): MercatoDonation[] {
    if (typeof window === 'undefined') return []
    
    const stored = localStorage.getItem(STORAGE_KEYS.MERCATO_DONATIONS)
    if (!stored) return []
    
    try {
      return JSON.parse(stored) as MercatoDonation[]
    } catch {
      return []
    }
  }

  /**
   * Save donations to localStorage
   */
  private saveDonations(donations: MercatoDonation[]): void {
    if (typeof window === 'undefined') return
    localStorage.setItem(STORAGE_KEYS.MERCATO_DONATIONS, JSON.stringify(donations))
  }

  /**
   * Get all donations for a window (including seed donations for demo)
   */
  getWindowDonations(windowId: string): MercatoDonation[] {
    const localDonations = this.getDonations()
    const windowDonations = localDonations.filter(d => d.windowId === windowId)
    
    // Add seed donations for demo purposes (only for summer-2025)
    if (windowId === 'summer-2025') {
      const seedDonations = this.SEED_DONATIONS.filter(d => d.windowId === windowId)
      return [...windowDonations, ...seedDonations].sort((a, b) => 
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )
    }
    
    return windowDonations.sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
  }

  /**
   * Add a new donation
   */
  addDonation(windowId: string, amount: number, options?: {
    userName?: string
    playerId?: string
    message?: string
    isAnonymous?: boolean
  }): { success: boolean; donation?: MercatoDonation; message?: string } {
    if (amount <= 0) {
      return { success: false, message: "Le montant doit être supérieur à 0" }
    }

    if (amount > 100000) {
      return { success: false, message: "Le montant maximum par don est de 100,000€" }
    }

    const window = mercatoRepo.getWindow(windowId)
    if (!window) {
      return { success: false, message: "Fenêtre de mercato introuvable" }
    }

    // Only allow donations during live windows
    if (window.status !== 'live') {
      return { success: false, message: "Les dons ne sont possibles que pendant une fenêtre active" }
    }

    const deviceId = mercatoRepo.getDeviceId()
    const donations = this.getDonations()
    
    const newDonation: MercatoDonation = {
      id: `donation-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      windowId,
      userId: deviceId,
      userName: options?.isAnonymous ? undefined : (options?.userName || 'Fan Anonyme'),
      amount,
      playerId: options?.playerId,
      message: options?.message,
      createdAt: new Date().toISOString(),
      isAnonymous: options?.isAnonymous || false
    }

    donations.push(newDonation)
    this.saveDonations(donations)
    
    // Trigger update event
    if (typeof globalThis !== 'undefined' && globalThis.window) {
      globalThis.window.dispatchEvent(new Event('mercatoDonationUpdated'))
    }

    return { success: true, donation: newDonation }
  }

  /**
   * Get crowdfunding stats for a window
   */
  getCrowdfundingStats(windowId: string, window?: MercatoWindow): MercatoCrowdfunding {
    const donations = this.getWindowDonations(windowId)
    const totalAmount = donations.reduce((sum, d) => sum + d.amount, 0)
    
    // Count unique donors
    const uniqueDonors = new Set(donations.map(d => d.userId)).size
    
    // Get recent donations (last 10)
    const recentDonations = donations.slice(0, 10)
    
    // Get top donors
    const donorTotals = new Map<string, { userId: string; userName?: string; totalAmount: number; isAnonymous: boolean }>()
    donations.forEach(donation => {
      const existing = donorTotals.get(donation.userId)
      if (existing) {
        existing.totalAmount += donation.amount
        if (!existing.isAnonymous && donation.userName) {
          existing.userName = donation.userName
        }
        existing.isAnonymous = existing.isAnonymous && donation.isAnonymous
      } else {
        donorTotals.set(donation.userId, {
          userId: donation.userId,
          userName: donation.userName,
          totalAmount: donation.amount,
          isAnonymous: donation.isAnonymous || false
        })
      }
    })
    
    const topDonors = Array.from(donorTotals.values())
      .sort((a, b) => b.totalAmount - a.totalAmount)
      .slice(0, 10)

    return {
      windowId,
      targetAmount: this.TARGET_AMOUNT,
      currentAmount: totalAmount,
      donorCount: uniqueDonors,
      startDate: window?.startAt || new Date().toISOString(),
      endDate: window?.endAt || new Date().toISOString(),
      recentDonations,
      topDonors
    }
  }

  /**
   * Get donation progress percentage
   */
  getProgressPercentage(windowId: string): number {
    const stats = this.getCrowdfundingStats(windowId)
    return Math.min((stats.currentAmount / stats.targetAmount) * 100, 100)
  }

  /**
   * Get amount remaining to reach target
   */
  getRemainingAmount(windowId: string): number {
    const stats = this.getCrowdfundingStats(windowId)
    return Math.max(0, stats.targetAmount - stats.currentAmount)
  }

  /**
   * Check if target is reached
   */
  isTargetReached(windowId: string): boolean {
    const stats = this.getCrowdfundingStats(windowId)
    return stats.currentAmount >= stats.targetAmount
  }
}

export const donationRepo = new MercatoDonationRepository()



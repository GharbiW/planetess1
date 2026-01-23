"use client"

import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { 
  Heart, 
  Target, 
  Clock, 
  Users, 
  Trophy,
  Star,
  Zap,
  Gift,
  TrendingUp,
  Phone,
  Hash,
  Delete,
  Check,
  Sparkles,
  Medal,
  Crown,
  Shield,
  Flame,
  ChevronRight,
  History,
  Award,
  GraduationCap,
  Dumbbell,
  Bus,
  Shirt,
  HeartHandshake,
  X
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { PageHeader } from "@/components/page-header"
import { BottomNav } from "@/components/bottom-nav"
import { useLanguage } from "@/lib/language-context"
import { staggerContainer, staggerItem, cardPress } from "@/lib/animations"

// Campaign types
const campaignsData = [
  {
    id: "1",
    title: "Équipements Centre de Formation",
    description: "Nouveaux équipements sportifs pour les jeunes talents de l'académie ESS. Balles, cônes, filets, et matériel d'entraînement moderne pour former les futures stars.",
    icon: GraduationCap,
    target: 15000,
    raised: 11250,
    donors: 234,
    endDate: new Date(Date.now() + 12 * 24 * 60 * 60 * 1000),
    category: "Formation",
    color: "#3B82F6",
    urgent: false,
    image: "https://images.unsplash.com/photo-1526232761682-d26e03ac148e?w=800&q=80",
    recentDonors: [
      { name: "Ahmed_ESS", amount: 50, time: "Il y a 10 min" },
      { name: "NejmFan", amount: 100, time: "Il y a 25 min" },
      { name: "RedStar", amount: 25, time: "Il y a 1h" },
    ]
  },
  {
    id: "2",
    title: "Bus de Déplacement",
    description: "Contribution pour le nouveau bus de l'équipe première. Un bus moderne et confortable pour les déplacements de nos joueurs dans les meilleures conditions.",
    icon: Bus,
    target: 50000,
    raised: 38500,
    donors: 512,
    endDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
    category: "Transport",
    color: "#C1070A",
    urgent: true,
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800&q=80",
    recentDonors: [
      { name: "LegendESS", amount: 500, time: "Il y a 5 min" },
      { name: "SousseFan", amount: 200, time: "Il y a 15 min" },
      { name: "ESSForever", amount: 100, time: "Il y a 30 min" },
    ]
  },
  {
    id: "3",
    title: "Salle de Musculation",
    description: "Modernisation de la salle de musculation du club. Nouveaux appareils de dernière génération pour optimiser la préparation physique de nos athlètes.",
    icon: Dumbbell,
    target: 25000,
    raised: 8750,
    donors: 156,
    endDate: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000),
    category: "Infrastructure",
    color: "#10B981",
    urgent: false,
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80",
    recentDonors: [
      { name: "FitnessFan", amount: 75, time: "Il y a 2h" },
      { name: "ESSPride", amount: 50, time: "Il y a 3h" },
    ]
  },
  {
    id: "4",
    title: "Maillots Équipe Espoirs",
    description: "Nouveaux maillots pour l'équipe espoirs saison 2026. Offrez à nos jeunes talents la fierté de porter les couleurs de l'Étoile.",
    icon: Shirt,
    target: 5000,
    raised: 4200,
    donors: 89,
    endDate: new Date(Date.now() + 8 * 24 * 60 * 60 * 1000),
    category: "Équipement",
    color: "#F59E0B",
    urgent: false,
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80",
    recentDonors: [
      { name: "JerseyLover", amount: 30, time: "Il y a 45 min" },
      { name: "NejmYouth", amount: 50, time: "Il y a 1h" },
    ]
  },
]

// Calculate days left helper
function getDaysLeft(endDate: Date): number {
  const diff = endDate.getTime() - Date.now()
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)))
}

// Donor levels
const donorLevels = [
  { min: 0, max: 49, name: "Supporter", icon: Heart, color: "#94A3B8" },
  { min: 50, max: 199, name: "Fan Engagé", icon: Star, color: "#3B82F6" },
  { min: 200, max: 499, name: "Étoile Bronze", icon: Medal, color: "#CD7F32" },
  { min: 500, max: 999, name: "Étoile Argent", icon: Shield, color: "#C0C0C0" },
  { min: 1000, max: 4999, name: "Étoile Or", icon: Crown, color: "#FFD700" },
  { min: 5000, max: Infinity, name: "Légende", icon: Trophy, color: "#C1070A" },
]

// Recent donations feed
const recentDonations = [
  { user: "Ahmed_ESS", amount: 100, campaign: "Bus de Déplacement", time: "Il y a 2 min", avatar: "A" },
  { user: "NejmFan92", amount: 50, campaign: "Centre de Formation", time: "Il y a 5 min", avatar: "N" },
  { user: "RedStar_TN", amount: 250, campaign: "Bus de Déplacement", time: "Il y a 8 min", avatar: "R" },
  { user: "SousseFan", amount: 25, campaign: "Maillots Espoirs", time: "Il y a 12 min", avatar: "S" },
  { user: "ESSForever", amount: 500, campaign: "Salle de Musculation", time: "Il y a 15 min", avatar: "E" },
]

// Top donors
const topDonors = [
  { rank: 1, user: "LegendESS", total: 2500, donations: 12, level: "Étoile Or" },
  { rank: 2, user: "NejmPride", total: 1800, donations: 8, level: "Étoile Or" },
  { rank: 3, user: "RedWhite25", total: 1200, donations: 15, level: "Étoile Or" },
  { rank: 4, user: "SahelFan", total: 850, donations: 6, level: "Étoile Argent" },
  { rank: 5, user: "ESS1925", total: 650, donations: 4, level: "Étoile Argent" },
]

function formatTimeRemaining(days: number): string {
  if (days <= 0) return "Terminé"
  if (days === 1) return "1 jour restant"
  return `${days} jours restants`
}

// Countdown timer interface
interface CountdownTime {
  days: number
  hours: number
  minutes: number
  seconds: number
}

function calculateCountdown(endDate: Date): CountdownTime {
  const diff = Math.max(0, endDate.getTime() - Date.now())
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((diff % (1000 * 60)) / 1000)
  }
}

function getDonorLevel(amount: number) {
  return donorLevels.find(level => amount >= level.min && amount <= level.max) || donorLevels[0]
}

export default function DonationsPage() {
  const { t, direction } = useLanguage()
  const [campaigns, setCampaigns] = useState(campaignsData)
  const [selectedCampaign, setSelectedCampaign] = useState<typeof campaignsData[0] | null>(null)
  const [showCampaignDetail, setShowCampaignDetail] = useState(false)
  const [showPhoneInterface, setShowPhoneInterface] = useState(false)
  const [phoneInput, setPhoneInput] = useState("")
  const [donationAmount, setDonationAmount] = useState(0)
  const [customAmount, setCustomAmount] = useState("")
  const [showSuccess, setShowSuccess] = useState(false)
  const [activeTab, setActiveTab] = useState<"campaigns" | "leaderboard" | "impact">("campaigns")
  const [liveFeed, setLiveFeed] = useState(recentDonations)
  const [countdown, setCountdown] = useState<CountdownTime>({ days: 0, hours: 0, minutes: 0, seconds: 0 })
  const audioRef = useRef<HTMLAudioElement | null>(null)

  // Update countdown for selected campaign
  useEffect(() => {
    if (selectedCampaign && showCampaignDetail) {
      const timer = setInterval(() => {
        setCountdown(calculateCountdown(selectedCampaign.endDate))
      }, 1000)
      return () => clearInterval(timer)
    }
  }, [selectedCampaign, showCampaignDetail])

  // Simulate live donations
  useEffect(() => {
    const interval = setInterval(() => {
      const randomDonor = {
        user: `Fan${Math.floor(Math.random() * 1000)}`,
        amount: [10, 25, 50, 100, 200][Math.floor(Math.random() * 5)],
        campaign: campaigns[Math.floor(Math.random() * campaigns.length)].title,
        time: "À l'instant",
        avatar: String.fromCharCode(65 + Math.floor(Math.random() * 26))
      }
      setLiveFeed(prev => [randomDonor, ...prev.slice(0, 4)])
    }, 15000)
    return () => clearInterval(interval)
  }, [campaigns])

  const handlePhoneKey = (key: string) => {
    if (key === "delete") {
      setPhoneInput(prev => prev.slice(0, -1))
    } else if (key === "call") {
      // Parse the phone input *1925*amount#
      const match = phoneInput.match(/\*1925\*(\d+)#/)
      if (match) {
        const amount = parseInt(match[1])
        if (amount >= 5) {
          processDonation(amount)
        }
      }
    } else {
      if (phoneInput.length < 15) {
        setPhoneInput(prev => prev + key)
      }
    }
  }

  const quickDonate = (amount: number) => {
    setPhoneInput(`*1925*${amount}#`)
  }

  const openCampaignDetail = (campaign: typeof campaignsData[0]) => {
    setSelectedCampaign(campaign)
    setCountdown(calculateCountdown(campaign.endDate))
    setShowCampaignDetail(true)
    setCustomAmount("")
  }

  const processDonation = (amount: number) => {
    setDonationAmount(amount)
    
    // Update campaign raised amount
    if (selectedCampaign) {
      setCampaigns(prev => prev.map(c => {
        if (c.id === selectedCampaign.id) {
          return { ...c, raised: c.raised + amount, donors: c.donors + 1 }
        }
        return c
      }))
    }
    
    setShowSuccess(true)
    setTimeout(() => {
      setShowSuccess(false)
      setShowPhoneInterface(false)
      setShowCampaignDetail(false)
      setPhoneInput("")
      setCustomAmount("")
    }, 3000)
  }

  const directDonate = (amount: number) => {
    if (amount >= 5) {
      processDonation(amount)
    }
  }

  const totalRaised = campaigns.reduce((sum, c) => sum + c.raised, 0)
  const totalDonors = campaigns.reduce((sum, c) => sum + c.donors, 0)

  return (
    <div className="min-h-screen bg-background pb-24">
      <PageHeader title="Donations" showBack />

      <div className="p-4 space-y-4">
        {/* Hero Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="premium-card rounded-2xl p-5 bg-gradient-to-br from-[#C1070A]/20 via-background to-[#C1070A]/10 border border-[#C1070A]/30 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#C1070A]/10 rounded-full blur-3xl" />
          <div className="relative">
            <div className="flex items-center gap-4 mb-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#C1070A] to-[#951013] shadow-lg shadow-[#C1070A]/30">
                <HeartHandshake className="h-8 w-8 !text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-foreground">Soutenez l'Étoile</h2>
                <p className="text-xs text-muted-foreground">Chaque contribution compte</p>
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-3">
              <div className="text-center p-3 rounded-xl bg-background/50">
                <p className="text-2xl font-bold text-[#C1070A]">{(totalRaised / 1000).toFixed(1)}K</p>
                <p className="text-[10px] text-muted-foreground">DNT Collectés</p>
              </div>
              <div className="text-center p-3 rounded-xl bg-background/50">
                <p className="text-2xl font-bold text-foreground">{totalDonors}</p>
                <p className="text-[10px] text-muted-foreground">Donateurs</p>
              </div>
              <div className="text-center p-3 rounded-xl bg-background/50">
                <p className="text-2xl font-bold text-foreground">{campaigns.length}</p>
                <p className="text-[10px] text-muted-foreground">Campagnes</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Phone Donation CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Button
            onClick={() => setShowPhoneInterface(true)}
            className="w-full h-14 rounded-2xl bg-gradient-to-r from-[#C1070A] to-[#951013] hover:from-[#951013] hover:to-[#C1070A] !text-white shadow-lg shadow-[#C1070A]/30"
          >
            <Phone className="h-5 w-5 mr-3 !text-white" />
            <span className="text-base font-semibold !text-white">Donner via *1925*montant#</span>
          </Button>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-2 p-1 rounded-xl bg-muted">
          {[
            { id: "campaigns", label: "Campagnes", icon: Target },
            { id: "leaderboard", label: "Top Donateurs", icon: Trophy },
            { id: "impact", label: "Impact", icon: Sparkles },
          ].map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-xs font-medium transition-all ${
                  isActive
                    ? "bg-[#C1070A] !text-white shadow-md"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Icon className={`h-3.5 w-3.5 ${isActive ? "!text-white" : ""}`} />
                {tab.label}
              </button>
            )
          })}
        </div>

        {/* Campaigns Tab */}
        {activeTab === "campaigns" && (
          <motion.div
            className="space-y-3"
            variants={staggerContainer}
            initial="initial"
            animate="animate"
          >
            {/* Urgent Campaign */}
            {campaigns.filter(c => c.urgent).map((campaign) => {
              const Icon = campaign.icon
              const progress = (campaign.raised / campaign.target) * 100
              const daysLeft = getDaysLeft(campaign.endDate)
              return (
                <motion.div key={campaign.id} variants={staggerItem}>
                  <motion.div
                    variants={cardPress}
                    whileTap="tap"
                    onClick={() => openCampaignDetail(campaign)}
                    className="premium-card rounded-xl overflow-hidden cursor-pointer border-2 border-[#C1070A]/50 relative"
                  >
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#C1070A] via-orange-500 to-[#C1070A] animate-pulse" />
                    <div className="p-4">
                      <div className="flex items-start gap-3 mb-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl" style={{ backgroundColor: `${campaign.color}20` }}>
                          <Icon className="h-6 w-6" style={{ color: campaign.color }} />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#C1070A] !text-white flex items-center gap-1">
                              <Flame className="h-3 w-3 !text-white" />
                              URGENT
                            </span>
                            <span className="text-[10px] text-muted-foreground">{campaign.category}</span>
                          </div>
                          <h3 className="text-sm font-bold text-foreground">{campaign.title}</h3>
                        </div>
                      </div>
                      
                      <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{campaign.description}</p>
                      
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold text-foreground">{campaign.raised.toLocaleString()} DNT</span>
                          <span className="text-muted-foreground">sur {campaign.target.toLocaleString()} DNT</span>
                        </div>
                        <Progress value={progress} className="h-2" />
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                            <Users className="h-3 w-3" />
                            <span>{campaign.donors} donateurs</span>
                          </div>
                          <div className="flex items-center gap-1 text-[10px] text-[#C1070A] font-semibold">
                            <Clock className="h-3 w-3" />
                            <span>{formatTimeRemaining(daysLeft)}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              )
            })}

            {/* Other Campaigns */}
            {campaigns.filter(c => !c.urgent).map((campaign) => {
              const Icon = campaign.icon
              const progress = (campaign.raised / campaign.target) * 100
              const daysLeft = getDaysLeft(campaign.endDate)
              return (
                <motion.div key={campaign.id} variants={staggerItem}>
                  <motion.div
                    variants={cardPress}
                    whileTap="tap"
                    onClick={() => openCampaignDetail(campaign)}
                    className="premium-card rounded-xl overflow-hidden cursor-pointer"
                  >
                    <div className="p-4">
                      <div className="flex items-start gap-3 mb-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ backgroundColor: `${campaign.color}20` }}>
                          <Icon className="h-5 w-5" style={{ color: campaign.color }} />
                        </div>
                        <div className="flex-1">
                          <span className="text-[10px] text-muted-foreground">{campaign.category}</span>
                          <h3 className="text-sm font-semibold text-foreground">{campaign.title}</h3>
                        </div>
                        <ChevronRight className="h-5 w-5 text-muted-foreground" />
                      </div>
                      
                      <div className="space-y-2">
                        <Progress value={progress} className="h-1.5" />
                        <div className="flex items-center justify-between text-[10px]">
                          <span className="font-semibold text-foreground">{Math.round(progress)}% atteint</span>
                          <span className="text-muted-foreground">{formatTimeRemaining(daysLeft)}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              )
            })}

            {/* Live Feed */}
            <div className="mt-6">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <h3 className="text-sm font-bold text-foreground">Donations en direct</h3>
              </div>
              <div className="space-y-2">
                {liveFeed.slice(0, 3).map((donation, index) => (
                  <motion.div
                    key={`${donation.user}-${index}`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-center gap-3 p-3 rounded-xl bg-muted/50"
                  >
                    <div className="w-8 h-8 rounded-full bg-[#C1070A]/20 flex items-center justify-center text-xs font-bold text-[#C1070A]">
                      {donation.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-foreground truncate">
                        <span className="font-bold">{donation.user}</span> a donné
                      </p>
                      <p className="text-[10px] text-muted-foreground truncate">{donation.campaign}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-[#C1070A]">{donation.amount} DNT</p>
                      <p className="text-[10px] text-muted-foreground">{donation.time}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Leaderboard Tab */}
        {activeTab === "leaderboard" && (
          <motion.div
            className="space-y-4"
            variants={staggerContainer}
            initial="initial"
            animate="animate"
          >
            {/* Top 3 Podium */}
            <div className="flex items-end justify-center gap-2 py-4">
              {/* 2nd Place */}
              <motion.div variants={staggerItem} className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center mb-2 shadow-lg">
                  <span className="text-xl font-bold !text-white">2</span>
                </div>
                <p className="text-xs font-semibold text-foreground">{topDonors[1].user}</p>
                <p className="text-[10px] text-muted-foreground">{topDonors[1].total} DNT</p>
                <div className="h-16 w-20 mt-2 rounded-t-lg bg-gradient-to-b from-gray-300 to-gray-400" />
              </motion.div>
              
              {/* 1st Place */}
              <motion.div variants={staggerItem} className="flex flex-col items-center -mt-4">
                <Crown className="h-6 w-6 text-yellow-500 mb-1" />
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center mb-2 shadow-lg shadow-yellow-500/30">
                  <span className="text-2xl font-bold !text-white">1</span>
                </div>
                <p className="text-sm font-bold text-foreground">{topDonors[0].user}</p>
                <p className="text-xs text-[#C1070A] font-semibold">{topDonors[0].total} DNT</p>
                <div className="h-24 w-24 mt-2 rounded-t-lg bg-gradient-to-b from-yellow-400 to-yellow-600" />
              </motion.div>
              
              {/* 3rd Place */}
              <motion.div variants={staggerItem} className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-600 to-amber-800 flex items-center justify-center mb-2 shadow-lg">
                  <span className="text-xl font-bold !text-white">3</span>
                </div>
                <p className="text-xs font-semibold text-foreground">{topDonors[2].user}</p>
                <p className="text-[10px] text-muted-foreground">{topDonors[2].total} DNT</p>
                <div className="h-12 w-20 mt-2 rounded-t-lg bg-gradient-to-b from-amber-600 to-amber-800" />
              </motion.div>
            </div>

            {/* Rest of Leaderboard */}
            <div className="space-y-2">
              {topDonors.slice(3).map((donor, index) => (
                <motion.div
                  key={donor.user}
                  variants={staggerItem}
                  className="flex items-center gap-3 p-3 rounded-xl bg-muted/50"
                >
                  <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-sm font-bold text-muted-foreground">
                    {donor.rank}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-foreground">{donor.user}</p>
                    <p className="text-[10px] text-muted-foreground">{donor.donations} donations • {donor.level}</p>
                  </div>
                  <p className="text-sm font-bold text-foreground">{donor.total} DNT</p>
                </motion.div>
              ))}
            </div>

            {/* Donor Levels */}
            <div className="mt-6">
              <h3 className="text-sm font-bold text-foreground mb-3">Niveaux de Donateur</h3>
              <div className="grid grid-cols-2 gap-2">
                {donorLevels.map((level) => {
                  const Icon = level.icon
                  return (
                    <div
                      key={level.name}
                      className="flex items-center gap-2 p-3 rounded-xl bg-muted/50"
                    >
                      <Icon className="h-5 w-5" style={{ color: level.color }} />
                      <div>
                        <p className="text-xs font-semibold text-foreground">{level.name}</p>
                        <p className="text-[10px] text-muted-foreground">
                          {level.max === Infinity ? `${level.min}+ DNT` : `${level.min}-${level.max} DNT`}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </motion.div>
        )}

        {/* Impact Tab */}
        {activeTab === "impact" && (
          <motion.div
            className="space-y-4"
            variants={staggerContainer}
            initial="initial"
            animate="animate"
          >
            {/* Impact Stories */}
            <motion.div variants={staggerItem} className="premium-card rounded-xl overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80"
                alt="Impact"
                className="w-full h-32 object-cover"
              />
              <div className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Check className="h-4 w-4 text-green-500" />
                  <span className="text-[10px] font-semibold text-green-500 uppercase">Objectif Atteint</span>
                </div>
                <h3 className="text-sm font-bold text-foreground mb-1">Maillots Équipe Junior 2025</h3>
                <p className="text-xs text-muted-foreground mb-3">
                  Grâce à vos dons, 45 jeunes joueurs ont reçu leurs nouveaux maillots pour la saison.
                </p>
                <div className="flex items-center justify-between text-[10px] text-muted-foreground">
                  <span>8,500 DNT collectés</span>
                  <span>156 donateurs</span>
                </div>
              </div>
            </motion.div>

            <motion.div variants={staggerItem} className="premium-card rounded-xl overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1526232761682-d26e03ac148e?w=800&q=80"
                alt="Impact"
                className="w-full h-32 object-cover"
              />
              <div className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Check className="h-4 w-4 text-green-500" />
                  <span className="text-[10px] font-semibold text-green-500 uppercase">Objectif Atteint</span>
                </div>
                <h3 className="text-sm font-bold text-foreground mb-1">Rénovation Vestiaires</h3>
                <p className="text-xs text-muted-foreground mb-3">
                  Les vestiaires du centre de formation ont été entièrement rénovés grâce à la communauté ESS.
                </p>
                <div className="flex items-center justify-between text-[10px] text-muted-foreground">
                  <span>22,000 DNT collectés</span>
                  <span>312 donateurs</span>
                </div>
              </div>
            </motion.div>

            {/* Total Impact */}
            <motion.div variants={staggerItem} className="premium-card rounded-xl p-4 bg-gradient-to-r from-green-500/20 to-transparent border border-green-500/30">
              <div className="flex items-center gap-3 mb-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-500">
                  <Award className="h-6 w-6 !text-white" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-foreground">Impact Total</h3>
                  <p className="text-xs text-muted-foreground">Depuis le lancement</p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="text-center">
                  <p className="text-xl font-bold text-green-500">85K</p>
                  <p className="text-[10px] text-muted-foreground">DNT Collectés</p>
                </div>
                <div className="text-center">
                  <p className="text-xl font-bold text-foreground">12</p>
                  <p className="text-[10px] text-muted-foreground">Projets Financés</p>
                </div>
                <div className="text-center">
                  <p className="text-xl font-bold text-foreground">1.2K</p>
                  <p className="text-[10px] text-muted-foreground">Donateurs</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>

      {/* Campaign Detail Modal */}
      <AnimatePresence>
        {showCampaignDetail && selectedCampaign && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end justify-center"
            onClick={() => setShowCampaignDetail(false)}
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[430px] max-h-[85vh] bg-card rounded-t-3xl overflow-hidden"
            >
              {/* Header Image */}
              <div className="relative h-32">
                <img
                  src={selectedCampaign.image}
                  alt={selectedCampaign.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                <button
                  onClick={() => setShowCampaignDetail(false)}
                  className="absolute top-3 right-3 p-2 rounded-full bg-black/50 backdrop-blur-sm"
                >
                  <X className="h-4 w-4 !text-white" />
                </button>
                {selectedCampaign.urgent && (
                  <div className="absolute top-3 left-3 flex items-center gap-1 px-2 py-1 rounded-lg bg-[#C1070A]">
                    <Flame className="h-3 w-3 !text-white" />
                    <span className="text-[10px] font-bold !text-white">URGENT</span>
                  </div>
                )}
              </div>

              {/* Scrollable Content */}
              <div className="overflow-y-auto max-h-[calc(85vh-128px-140px)] p-4 space-y-4">
                {/* Title & Description */}
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <selectedCampaign.icon className="h-5 w-5" style={{ color: selectedCampaign.color }} />
                    <span className="text-[10px] text-muted-foreground uppercase">{selectedCampaign.category}</span>
                  </div>
                  <h2 className="text-lg font-bold text-foreground mb-2">{selectedCampaign.title}</h2>
                  <p className="text-xs text-muted-foreground">{selectedCampaign.description}</p>
                </div>

                {/* Interactive Countdown */}
                <div className="p-4 rounded-2xl bg-gradient-to-br from-[#C1070A]/20 to-background border border-[#C1070A]/30">
                  <div className="flex items-center justify-center gap-1 mb-2">
                    <Clock className="h-4 w-4 text-[#C1070A]" />
                    <span className="text-xs font-semibold text-muted-foreground">Temps restant</span>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {[
                      { value: countdown.days, label: "Jours" },
                      { value: countdown.hours, label: "Heures" },
                      { value: countdown.minutes, label: "Min" },
                      { value: countdown.seconds, label: "Sec" },
                    ].map((item, index) => (
                      <div key={item.label} className="text-center">
                        <motion.div
                          key={item.value}
                          initial={{ scale: 1.1 }}
                          animate={{ scale: 1 }}
                          className="h-14 rounded-xl bg-background flex items-center justify-center border border-border"
                        >
                          <span className="text-2xl font-bold text-foreground font-mono">
                            {String(item.value).padStart(2, '0')}
                          </span>
                        </motion.div>
                        <span className="text-[10px] text-muted-foreground mt-1">{item.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Progress */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xl font-bold text-[#C1070A]">{selectedCampaign.raised.toLocaleString()} DNT</p>
                      <p className="text-[10px] text-muted-foreground">sur {selectedCampaign.target.toLocaleString()} DNT</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-foreground">{Math.round((selectedCampaign.raised / selectedCampaign.target) * 100)}%</p>
                      <p className="text-[10px] text-muted-foreground">atteint</p>
                    </div>
                  </div>
                  <Progress value={(selectedCampaign.raised / selectedCampaign.target) * 100} className="h-3" />
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Users className="h-3 w-3" />
                      <span>{selectedCampaign.donors} donateurs</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Target className="h-3 w-3" />
                      <span>{(selectedCampaign.target - selectedCampaign.raised).toLocaleString()} DNT restants</span>
                    </div>
                  </div>
                </div>

                {/* Quick Donation Amounts */}
                <div>
                  <p className="text-xs font-semibold text-foreground mb-2">Choisissez un montant</p>
                  <div className="grid grid-cols-4 gap-2">
                    {[10, 25, 50, 100].map((amount) => (
                      <button
                        key={amount}
                        onClick={() => directDonate(amount)}
                        className="py-3 rounded-xl bg-muted hover:bg-[#C1070A]/20 border border-transparent hover:border-[#C1070A]/50 transition-all text-sm font-bold text-foreground"
                      >
                        {amount} DNT
                      </button>
                    ))}
                  </div>
                  <div className="grid grid-cols-3 gap-2 mt-2">
                    {[200, 500, 1000].map((amount) => (
                      <button
                        key={amount}
                        onClick={() => directDonate(amount)}
                        className="py-3 rounded-xl bg-muted hover:bg-[#C1070A]/20 border border-transparent hover:border-[#C1070A]/50 transition-all text-sm font-bold text-foreground"
                      >
                        {amount} DNT
                      </button>
                    ))}
                  </div>
                </div>

                {/* Custom Amount */}
                <div>
                  <p className="text-xs font-semibold text-foreground mb-2">Ou entrez un montant personnalisé</p>
                  <div className="flex gap-2">
                    <div className="flex-1 relative">
                      <input
                        type="number"
                        value={customAmount}
                        onChange={(e) => setCustomAmount(e.target.value)}
                        placeholder="Montant"
                        className="w-full h-12 px-4 rounded-xl bg-muted border border-border text-foreground text-center font-bold focus:outline-none focus:border-[#C1070A]"
                      />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">DNT</span>
                    </div>
                    <button
                      onClick={() => customAmount && directDonate(parseInt(customAmount))}
                      disabled={!customAmount || parseInt(customAmount) < 5}
                      className="px-6 h-12 rounded-xl bg-[#C1070A] !text-white font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <span className="!text-white">Donner</span>
                    </button>
                  </div>
                  <p className="text-[10px] text-muted-foreground mt-1 text-center">Minimum 5 DNT</p>
                </div>

                {/* Recent Donors */}
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <History className="h-3.5 w-3.5 text-muted-foreground" />
                    <p className="text-xs font-semibold text-foreground">Derniers donateurs</p>
                  </div>
                  <div className="space-y-2">
                    {selectedCampaign.recentDonors.map((donor, index) => (
                      <div key={index} className="flex items-center gap-3 p-2 rounded-lg bg-muted/50">
                        <div className="w-8 h-8 rounded-full bg-[#C1070A]/20 flex items-center justify-center text-xs font-bold text-[#C1070A]">
                          {donor.name.charAt(0)}
                        </div>
                        <div className="flex-1">
                          <p className="text-xs font-medium text-foreground">{donor.name}</p>
                          <p className="text-[10px] text-muted-foreground">{donor.time}</p>
                        </div>
                        <p className="text-sm font-bold text-[#C1070A]">{donor.amount} DNT</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer - Phone Donation */}
              <div className="p-4 border-t border-border bg-background/80">
                <Button
                  onClick={() => {
                    setShowCampaignDetail(false)
                    setShowPhoneInterface(true)
                  }}
                  className="w-full h-12 rounded-xl bg-gradient-to-r from-[#C1070A] to-[#951013] !text-white font-semibold"
                >
                  <Phone className="h-4 w-4 mr-2 !text-white" />
                  <span className="!text-white">Donner via *1925*montant#</span>
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Phone Interface Modal */}
      <AnimatePresence>
        {showPhoneInterface && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end justify-center"
            onClick={() => setShowPhoneInterface(false)}
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[430px] bg-card rounded-t-3xl p-6 pb-8"
            >
              {/* Close Button */}
              <button
                onClick={() => setShowPhoneInterface(false)}
                className="absolute top-4 right-4 p-2 rounded-full bg-muted"
              >
                <X className="h-4 w-4 text-muted-foreground" />
              </button>

              {/* Phone Display */}
              <div className="text-center mb-6">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Phone className="h-5 w-5 text-[#C1070A]" />
                  <span className="text-sm font-semibold text-muted-foreground">Donation ESS</span>
                </div>
                <div className="h-16 rounded-xl bg-muted flex items-center justify-center px-4">
                  <span className="text-2xl font-mono font-bold text-foreground tracking-wider">
                    {phoneInput || "*1925*___#"}
                  </span>
                </div>
                <p className="text-[10px] text-muted-foreground mt-2">
                  Composez *1925*montant# pour donner
                </p>
              </div>

              {/* Quick Amounts */}
              <div className="grid grid-cols-4 gap-2 mb-4">
                {[10, 25, 50, 100].map((amount) => (
                  <button
                    key={amount}
                    onClick={() => quickDonate(amount)}
                    className="py-3 rounded-xl bg-[#C1070A]/10 text-[#C1070A] font-bold text-sm hover:bg-[#C1070A]/20 transition-colors"
                  >
                    {amount} DNT
                  </button>
                ))}
              </div>

              {/* Phone Keypad */}
              <div className="grid grid-cols-3 gap-2">
                {["1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0", "#"].map((key) => (
                  <button
                    key={key}
                    onClick={() => handlePhoneKey(key)}
                    className="h-14 rounded-xl bg-muted text-foreground text-xl font-semibold hover:bg-muted/80 active:scale-95 transition-all"
                  >
                    {key}
                  </button>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 mt-4">
                <button
                  onClick={() => handlePhoneKey("delete")}
                  className="flex-1 h-14 rounded-xl bg-muted flex items-center justify-center gap-2 text-muted-foreground"
                >
                  <Delete className="h-5 w-5" />
                  <span className="text-sm font-medium">Effacer</span>
                </button>
                <button
                  onClick={() => handlePhoneKey("call")}
                  className="flex-1 h-14 rounded-xl bg-gradient-to-r from-green-500 to-green-600 flex items-center justify-center gap-2 !text-white shadow-lg shadow-green-500/30"
                >
                  <Heart className="h-5 w-5 !text-white" />
                  <span className="text-sm font-bold !text-white">Donner</span>
                </button>
              </div>

              {/* Selected Campaign */}
              {selectedCampaign && (
                <div className="mt-4 p-3 rounded-xl bg-muted/50 flex items-center gap-3">
                  <selectedCampaign.icon className="h-5 w-5" style={{ color: selectedCampaign.color }} />
                  <div className="flex-1">
                    <p className="text-xs font-semibold text-foreground">{selectedCampaign.title}</p>
                    <p className="text-[10px] text-muted-foreground">Campagne sélectionnée</p>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Success Toast */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 50 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
          >
            <div className="bg-card rounded-3xl p-8 text-center max-w-[300px] shadow-2xl">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="w-20 h-20 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-green-500/30"
              >
                <Check className="h-10 w-10 !text-white" />
              </motion.div>
              <h3 className="text-xl font-bold text-foreground mb-2">Merci!</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Votre don de <span className="font-bold text-[#C1070A]">{donationAmount} DNT</span> a été enregistré
              </p>
              <div className="flex items-center justify-center gap-2">
                <Heart className="h-4 w-4 text-[#C1070A] fill-[#C1070A]" />
                <span className="text-xs text-muted-foreground">Yalla Nejm!</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <BottomNav />
    </div>
  )
}

"use client"

import { useState, useEffect, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { 
  ChevronLeft, 
  ChevronRight, 
  Calendar, 
  CircleDot, 
  Target, 
  Dribbble, 
  Star, 
  MapPin,
  Clock,
  Flame,
  Heart,
  Sparkles,
  Bookmark,
  MessageCircle,
  TrendingUp,
  X,
  Trophy,
  Users,
  Zap,
  Shield,
  Footprints,
  Goal,
  Timer,
  TrendingDown,
  Award,
  Flag,
  Ruler,
  Weight,
  Cake
} from "lucide-react"
import { AnimatePresence } from "framer-motion"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BottomNav } from "@/components/bottom-nav"
import { PageHeader } from "@/components/page-header"
import { useLanguage } from "@/lib/language-context"
import { staggerContainer, staggerItem, cardPress } from "@/lib/animations"

type SportSection = "football" | "handball" | "basketball" | "volleyball"
type MatchTab = "upcoming" | "results" | "standings"
type ViewTab = "players" | "staff"

const sports = [
  { id: "football" as SportSection, icon: Dribbble, label: "Football" },
  { id: "handball" as SportSection, icon: CircleDot, label: "Handball" },
  { id: "basketball" as SportSection, icon: Target, label: "Basketball" },
  { id: "volleyball" as SportSection, icon: CircleDot, label: "Volleyball" },
]

// Mock data
const mockMatches = {
  football: {
    upcoming: [
      { id: "ess-css-live", date: "Today", time: "78'", home: "ESS", away: "CSS", homeScore: 3, awayScore: 1, status: "live", competition: "Ligue 1", venue: "Stade Olympique de Sousse" },
      { id: "1", date: "Jan 15", time: "20:00", home: "ESS", away: "CA", competition: "Ligue 1", venue: "Stade Olympique" },
      { id: "2", date: "Jan 22", time: "18:00", home: "EST", away: "ESS", competition: "Ligue 1", venue: "Stade de Radès" },
    ],
    results: [
      { id: "4", date: "Jan 8", home: "ESS", away: "USM", homeScore: 2, awayScore: 1, competition: "Ligue 1" },
      { id: "5", date: "Jan 1", home: "ST", away: "ESS", homeScore: 0, awayScore: 3, competition: "Ligue 1" },
    ],
    standings: [
      { pos: 1, team: "Espérance ST", pts: 36, form: ["W", "W", "D", "W", "W"] },
      { pos: 2, team: "Club Africain", pts: 33, form: ["W", "L", "W", "W", "D"] },
      { pos: 3, team: "Étoile du Sahel", pts: 31, form: ["W", "W", "D", "W", "L"], isESS: true },
      { pos: 4, team: "CS Sfaxien", pts: 28, form: ["D", "W", "L", "W", "W"] },
      { pos: 5, team: "US Monastir", pts: 26, form: ["L", "D", "W", "D", "W"] },
    ],
  },
  handball: { upcoming: [], results: [], standings: [] },
  basketball: { upcoming: [], results: [], standings: [] },
  volleyball: { upcoming: [], results: [], standings: [] },
}

// Helper function to get flag emoji from nationality
const getFlag = (nationality: string): string => {
  const flags: Record<string, string> = {
    "Tunisie": "🇹🇳",
    "Tunisia": "🇹🇳",
    "Algérie": "🇩🇿",
    "Algeria": "🇩🇿",
    "Kenya": "🇰🇪",
    "Nigeria": "🇳🇬",
    "Sénégal": "🇸🇳",
    "Senegal": "🇸🇳",
    "Mali": "🇲🇱",
    "Côte d'Ivoire": "🇨🇮",
    "Libye": "🇱🇾",
    "Libya": "🇱🇾",
    "France": "🇫🇷",
  }
  return flags[nationality] || "🌐"
}

// Player with advanced stats (SofaScore/Transfermarkt style)
interface PlayerStats {
  id: number
  name: string
  number: number
  position: string
  positionFull: string
  image: string
  nationality: string
  flag: string
  age: number
  height: string
  weight: string
  foot: string
  marketValue: string
  contractUntil: string
  rating: number
  seasonStats: {
    appearances: number
    goals: number
    assists: number
    minutes: number
    yellowCards: number
    redCards: number
    cleanSheets?: number
    saves?: number
  }
  performanceStats: {
    shooting?: number
    passing: number
    dribbling?: number
    defending: number
    physical: number
    pace?: number
    vision?: number
    positioning: number
  }
  lastMatches: Array<{
    opponent: string
    rating: number
    goals?: number
    assists?: number
    minutes: number
  }>
}

const mockPlayers: Record<string, Record<string, PlayerStats[]>> = {
  football: {
    goalkeepers: [
      { 
        id: 1, 
        name: "Sabri Ben Hessen", 
        number: 32, 
        position: "GK",
        positionFull: "Gardien de but",
        image: "https://i.postimg.cc/BQ7YTb2B/Ahmed-Missaoui.png",
        nationality: "Tunisia",
        flag: getFlag("Tunisia"),
        age: 29,
        height: "1.85m",
        weight: "82kg",
        foot: "Right",
        marketValue: "400 K €",
        contractUntil: "2028",
        rating: 7.4,
        seasonStats: {
          appearances: 20,
          goals: 0,
          assists: 0,
          minutes: 1800,
          yellowCards: 1,
          redCards: 0,
          cleanSheets: 9,
          saves: 58
        },
        performanceStats: {
          passing: 74,
          defending: 48,
          physical: 80,
          positioning: 87,
          vision: 70
        },
        lastMatches: [
          { opponent: "CSS", rating: 7.9, minutes: 90 },
          { opponent: "USM", rating: 7.3, minutes: 90 },
          { opponent: "ST", rating: 8.2, minutes: 90 },
          { opponent: "CA", rating: 7.0, minutes: 90 },
          { opponent: "EST", rating: 7.6, minutes: 90 }
        ]
      },
      { 
        id: 2, 
        name: "Raed Gazzeh", 
        number: 16, 
        position: "GK",
        positionFull: "Gardien de but",
        image: "https://i.postimg.cc/BQ7YTb2B/Ahmed-Missaoui.png",
        nationality: "Tunisia",
        flag: getFlag("Tunisia"),
        age: 22,
        height: "1.83m",
        weight: "78kg",
        foot: "Right",
        marketValue: "100 K €",
        contractUntil: "2028",
        rating: 6.8,
        seasonStats: {
          appearances: 5,
          goals: 0,
          assists: 0,
          minutes: 450,
          yellowCards: 0,
          redCards: 0,
          cleanSheets: 2,
          saves: 18
        },
        performanceStats: {
          passing: 68,
          defending: 42,
          physical: 75,
          positioning: 80,
          vision: 65
        },
        lastMatches: [
          { opponent: "ASS", rating: 7.1, minutes: 90 },
          { opponent: "CA", rating: 6.5, minutes: 90 },
          { opponent: "USM", rating: 7.0, minutes: 90 },
        ]
      },
      { 
        id: 3, 
        name: "Mohamed Rayane Landolsi", 
        number: 0, 
        position: "GK",
        positionFull: "Gardien de but",
        image: "https://i.postimg.cc/BQ7YTb2B/Ahmed-Missaoui.png",
        nationality: "Tunisia",
        flag: getFlag("Tunisia"),
        age: 21,
        height: "1.80m",
        weight: "75kg",
        foot: "Right",
        marketValue: "-",
        contractUntil: "-",
        rating: 6.5,
        seasonStats: {
          appearances: 0,
          goals: 0,
          assists: 0,
          minutes: 0,
          yellowCards: 0,
          redCards: 0,
          cleanSheets: 0,
          saves: 0
        },
        performanceStats: {
          passing: 65,
          defending: 40,
          physical: 72,
          positioning: 75,
          vision: 62
        },
        lastMatches: []
      },
    ],
    defenders: [
      // Central Defenders
      { 
        id: 4, 
        name: "Alphonce Omija", 
        number: 2, 
        position: "CB",
        positionFull: "Défenseur central",
        image: "https://i.postimg.cc/yYpQmx0X/Salim-Manai.png",
        nationality: "Kenya",
        flag: getFlag("Kenya"),
        age: 23,
        height: "1.87m",
        weight: "80kg",
        foot: "Right",
        marketValue: "300 K €",
        contractUntil: "2028",
        rating: 7.3,
        seasonStats: {
          appearances: 18,
          goals: 1,
          assists: 0,
          minutes: 1620,
          yellowCards: 3,
          redCards: 0
        },
        performanceStats: {
          shooting: 48,
          passing: 70,
          dribbling: 42,
          defending: 84,
          physical: 82,
          pace: 68,
          positioning: 80
        },
        lastMatches: [
          { opponent: "CSS", rating: 7.7, minutes: 90 },
          { opponent: "USM", rating: 7.2, minutes: 90 },
          { opponent: "ST", rating: 7.5, minutes: 90 }
        ]
      },
      { 
        id: 5, 
        name: "Nassim Hnid", 
        number: 5, 
        position: "CB",
        positionFull: "Défenseur central",
        image: "https://i.postimg.cc/yYpQmx0X/Salim-Manai.png",
        nationality: "Tunisia",
        flag: getFlag("Tunisia"),
        age: 28,
        height: "1.88m",
        weight: "82kg",
        foot: "Right",
        marketValue: "300 K €",
        contractUntil: "2026",
        rating: 7.5,
        seasonStats: {
          appearances: 19,
          goals: 2,
          assists: 1,
          minutes: 1710,
          yellowCards: 4,
          redCards: 0
        },
        performanceStats: {
          shooting: 50,
          passing: 72,
          dribbling: 44,
          defending: 86,
          physical: 83,
          pace: 66,
          positioning: 83
        },
        lastMatches: [
          { opponent: "CSS", rating: 8.1, goals: 1, minutes: 90 },
          { opponent: "USM", rating: 7.3, minutes: 90 },
          { opponent: "ST", rating: 7.6, minutes: 90 }
        ]
      },
      { 
        id: 6, 
        name: "Houssem Dagdoug", 
        number: 33, 
        position: "CB",
        positionFull: "Défenseur central",
        image: "https://i.postimg.cc/yYpQmx0X/Salim-Manai.png",
        nationality: "Tunisia",
        flag: getFlag("Tunisia"),
        age: 27,
        height: "1.86m",
        weight: "81kg",
        foot: "Left",
        marketValue: "300 K €",
        contractUntil: "2027",
        rating: 7.4,
        seasonStats: {
          appearances: 17,
          goals: 1,
          assists: 0,
          minutes: 1530,
          yellowCards: 3,
          redCards: 0
        },
        performanceStats: {
          shooting: 49,
          passing: 69,
          dribbling: 43,
          defending: 85,
          physical: 81,
          pace: 67,
          positioning: 81
        },
        lastMatches: [
          { opponent: "CSS", rating: 7.8, minutes: 90 },
          { opponent: "USM", rating: 7.1, minutes: 90 },
          { opponent: "CA", rating: 7.5, minutes: 90 }
        ]
      },
      { 
        id: 7, 
        name: "Zied Boughattas", 
        number: 15, 
        position: "CB",
        positionFull: "Défenseur central",
        image: "https://i.postimg.cc/yYpQmx0X/Salim-Manai.png",
        nationality: "Tunisia",
        flag: getFlag("Tunisia"),
        age: 35,
        height: "1.89m",
        weight: "85kg",
        foot: "Right",
        marketValue: "75 K €",
        contractUntil: "2026",
        rating: 7.1,
        seasonStats: {
          appearances: 12,
          goals: 0,
          assists: 1,
          minutes: 1080,
          yellowCards: 2,
          redCards: 0
        },
        performanceStats: {
          shooting: 45,
          passing: 65,
          dribbling: 38,
          defending: 82,
          physical: 79,
          pace: 58,
          positioning: 78
        },
        lastMatches: [
          { opponent: "ST", rating: 7.0, minutes: 90 },
          { opponent: "USM", rating: 7.2, minutes: 90 }
        ]
      },
      // Left Backs
      { 
        id: 8, 
        name: "Ghofrane Naouali", 
        number: 3, 
        position: "LB",
        positionFull: "Arrière gauche",
        image: "https://i.postimg.cc/ncSR4rqk/Karim-Toumi.png",
        nationality: "Tunisia",
        flag: getFlag("Tunisia"),
        age: 26,
        height: "1.77m",
        weight: "72kg",
        foot: "Left",
        marketValue: "250 K €",
        contractUntil: "2026",
        rating: 7.2,
        seasonStats: {
          appearances: 16,
          goals: 0,
          assists: 3,
          minutes: 1440,
          yellowCards: 2,
          redCards: 0
        },
        performanceStats: {
          shooting: 52,
          passing: 74,
          dribbling: 70,
          defending: 76,
          physical: 73,
          pace: 80,
          positioning: 72
        },
        lastMatches: [
          { opponent: "CSS", rating: 7.5, assists: 1, minutes: 90 },
          { opponent: "USM", rating: 7.0, minutes: 90 },
          { opponent: "ST", rating: 7.3, minutes: 90 }
        ]
      },
      { 
        id: 9, 
        name: "Najeh Ferjani", 
        number: 21, 
        position: "LB",
        positionFull: "Arrière gauche",
        image: "https://i.postimg.cc/ncSR4rqk/Karim-Toumi.png",
        nationality: "Tunisia",
        flag: getFlag("Tunisia"),
        age: 26,
        height: "1.76m",
        weight: "71kg",
        foot: "Left",
        marketValue: "250 K €",
        contractUntil: "2028",
        rating: 7.1,
        seasonStats: {
          appearances: 14,
          goals: 0,
          assists: 2,
          minutes: 1260,
          yellowCards: 2,
          redCards: 0
        },
        performanceStats: {
          shooting: 50,
          passing: 72,
          dribbling: 68,
          defending: 75,
          physical: 72,
          pace: 78,
          positioning: 71
        },
        lastMatches: [
          { opponent: "CA", rating: 7.2, minutes: 90 },
          { opponent: "EST", rating: 6.9, minutes: 90 }
        ]
      },
      // Right Backs
      { 
        id: 10, 
        name: "Salaheddine Ghedamsi", 
        number: 26, 
        position: "RB",
        positionFull: "Arrière droit",
        image: "https://i.postimg.cc/ncSR4rqk/Karim-Toumi.png",
        nationality: "Tunisia",
        flag: getFlag("Tunisia"),
        age: 27,
        height: "1.78m",
        weight: "73kg",
        foot: "Right",
        marketValue: "350 K €",
        contractUntil: "-",
        rating: 7.4,
        seasonStats: {
          appearances: 17,
          goals: 1,
          assists: 4,
          minutes: 1530,
          yellowCards: 3,
          redCards: 0
        },
        performanceStats: {
          shooting: 56,
          passing: 76,
          dribbling: 72,
          defending: 78,
          physical: 75,
          pace: 82,
          positioning: 74
        },
        lastMatches: [
          { opponent: "CSS", rating: 7.6, assists: 1, minutes: 90 },
          { opponent: "USM", rating: 7.1, minutes: 90 },
          { opponent: "ST", rating: 7.8, minutes: 90 }
        ]
      },
      { 
        id: 11, 
        name: "Ahmed Horchani", 
        number: 0, 
        position: "RB",
        positionFull: "Arrière droit",
        image: "https://i.postimg.cc/ncSR4rqk/Karim-Toumi.png",
        nationality: "Tunisia",
        flag: getFlag("Tunisia"),
        age: 24,
        height: "1.76m",
        weight: "70kg",
        foot: "Right",
        marketValue: "250 K €",
        contractUntil: "2028",
        rating: 7.0,
        seasonStats: {
          appearances: 13,
          goals: 0,
          assists: 2,
          minutes: 1170,
          yellowCards: 2,
          redCards: 0
        },
        performanceStats: {
          shooting: 54,
          passing: 74,
          dribbling: 70,
          defending: 76,
          physical: 73,
          pace: 79,
          positioning: 72
        },
        lastMatches: [
          { opponent: "CA", rating: 7.1, minutes: 90 },
          { opponent: "EST", rating: 6.8, minutes: 90 }
        ]
      },
      { 
        id: 12, 
        name: "Slim Khadhraoui", 
        number: 27, 
        position: "RB",
        positionFull: "Arrière droit",
        image: "https://i.postimg.cc/ncSR4rqk/Karim-Toumi.png",
        nationality: "Tunisia",
        flag: getFlag("Tunisia"),
        age: 19,
        height: "1.75m",
        weight: "68kg",
        foot: "Right",
        marketValue: "75 K €",
        contractUntil: "-",
        rating: 6.8,
        seasonStats: {
          appearances: 8,
          goals: 0,
          assists: 1,
          minutes: 720,
          yellowCards: 1,
          redCards: 0
        },
        performanceStats: {
          shooting: 52,
          passing: 70,
          dribbling: 68,
          defending: 72,
          physical: 70,
          pace: 77,
          positioning: 69
        },
        lastMatches: [
          { opponent: "ASS", rating: 6.9, minutes: 90 }
        ]
      },
    ],
    midfielders: [
      // Defensive Midfielders
      { 
        id: 13, 
        name: "Cedrik Gbo", 
        number: 6, 
        position: "DM",
        positionFull: "Milieu défensif",
        image: "https://i.postimg.cc/v8JDcLKF/boujaafer.jpg",
        nationality: "Côte d'Ivoire",
        flag: getFlag("Côte d'Ivoire"),
        age: 23,
        height: "1.82m",
        weight: "78kg",
        foot: "Right",
        marketValue: "400 K €",
        contractUntil: "-",
        rating: 7.5,
        seasonStats: { appearances: 19, goals: 2, assists: 1, minutes: 1710, yellowCards: 4, redCards: 0 },
        performanceStats: { shooting: 58, passing: 78, dribbling: 65, defending: 82, physical: 80, pace: 68, vision: 75, positioning: 76 },
        lastMatches: [
          { opponent: "CSS", rating: 7.8, minutes: 90 },
          { opponent: "USM", rating: 7.3, minutes: 90 },
          { opponent: "ST", rating: 7.6, minutes: 90 }
        ]
      },
      { 
        id: 14, 
        name: "Mokhles Chouchane", 
        number: 12, 
        position: "DM",
        positionFull: "Milieu défensif",
        image: "https://i.postimg.cc/v8JDcLKF/boujaafer.jpg",
        nationality: "Tunisia",
        flag: getFlag("Tunisia"),
        age: 22,
        height: "1.80m",
        weight: "75kg",
        foot: "Right",
        marketValue: "150 K €",
        contractUntil: "-",
        rating: 7.0,
        seasonStats: { appearances: 14, goals: 1, assists: 2, minutes: 1260, yellowCards: 3, redCards: 0 },
        performanceStats: { shooting: 55, passing: 74, dribbling: 62, defending: 78, physical: 76, pace: 65, vision: 72, positioning: 73 },
        lastMatches: [
          { opponent: "CSS", rating: 7.2, minutes: 90 },
          { opponent: "CA", rating: 6.9, minutes: 90 }
        ]
      },
      { 
        id: 15, 
        name: "Zineddine Benahmed", 
        number: 0, 
        position: "DM",
        positionFull: "Milieu défensif",
        image: "https://i.postimg.cc/v8JDcLKF/boujaafer.jpg",
        nationality: "Algeria",
        flag: getFlag("Algeria"),
        age: 21,
        height: "1.79m",
        weight: "74kg",
        foot: "Right",
        marketValue: "100 K €",
        contractUntil: "-",
        rating: 6.8,
        seasonStats: { appearances: 8, goals: 0, assists: 1, minutes: 720, yellowCards: 1, redCards: 0 },
        performanceStats: { shooting: 52, passing: 72, dribbling: 60, defending: 75, physical: 74, pace: 63, vision: 70, positioning: 71 },
        lastMatches: [
          { opponent: "ASS", rating: 6.8, minutes: 90 }
        ]
      },
      { 
        id: 16, 
        name: "Mohamed Amine Ben Amor", 
        number: 29, 
        position: "DM",
        positionFull: "Milieu défensif",
        image: "https://i.postimg.cc/v8JDcLKF/boujaafer.jpg",
        nationality: "Tunisia",
        flag: getFlag("Tunisia"),
        age: 33,
        height: "1.83m",
        weight: "80kg",
        foot: "Right",
        marketValue: "25 K €",
        contractUntil: "2026",
        rating: 6.9,
        seasonStats: { appearances: 10, goals: 0, assists: 1, minutes: 900, yellowCards: 2, redCards: 0 },
        performanceStats: { shooting: 50, passing: 70, dribbling: 58, defending: 77, physical: 78, pace: 60, vision: 68, positioning: 70 },
        lastMatches: [
          { opponent: "CA", rating: 6.9, minutes: 90 }
        ]
      },
      // Central Midfielders
      { 
        id: 17, 
        name: "Mohamed Hedi Bouslama", 
        number: 19, 
        position: "CM",
        positionFull: "Milieu central",
        image: "https://i.postimg.cc/v8JDcLKF/boujaafer.jpg",
        nationality: "Tunisia",
        flag: getFlag("Tunisia"),
        age: 19,
        height: "1.77m",
        weight: "72kg",
        foot: "Right",
        marketValue: "175 K €",
        contractUntil: "2028",
        rating: 7.1,
        seasonStats: { appearances: 15, goals: 2, assists: 3, minutes: 1350, yellowCards: 2, redCards: 0 },
        performanceStats: { shooting: 62, passing: 76, dribbling: 70, defending: 65, physical: 72, pace: 70, vision: 74, positioning: 72 },
        lastMatches: [
          { opponent: "CSS", rating: 7.3, assists: 1, minutes: 90 },
          { opponent: "USM", rating: 6.9, minutes: 85 }
        ]
      },
      { 
        id: 18, 
        name: "Adem Ouertani", 
        number: 23, 
        position: "CM",
        positionFull: "Milieu central",
        image: "https://i.postimg.cc/v8JDcLKF/boujaafer.jpg",
        nationality: "Tunisia",
        flag: getFlag("Tunisia"),
        age: 22,
        height: "1.76m",
        weight: "71kg",
        foot: "Right",
        marketValue: "75 K €",
        contractUntil: "2028",
        rating: 6.9,
        seasonStats: { appearances: 12, goals: 1, assists: 2, minutes: 1080, yellowCards: 2, redCards: 0 },
        performanceStats: { shooting: 60, passing: 74, dribbling: 68, defending: 64, physical: 71, pace: 69, vision: 72, positioning: 70 },
        lastMatches: [
          { opponent: "ST", rating: 7.0, minutes: 90 }
        ]
      },
      { 
        id: 19, 
        name: "Mohamed Aziz Jebali", 
        number: 8, 
        position: "CM",
        positionFull: "Milieu central",
        image: "https://i.postimg.cc/v8JDcLKF/boujaafer.jpg",
        nationality: "Tunisia",
        flag: getFlag("Tunisia"),
        age: 24,
        height: "1.75m",
        weight: "70kg",
        foot: "Right",
        marketValue: "25 K €",
        contractUntil: "-",
        rating: 6.7,
        seasonStats: { appearances: 9, goals: 1, assists: 1, minutes: 810, yellowCards: 1, redCards: 0 },
        performanceStats: { shooting: 58, passing: 72, dribbling: 66, defending: 63, physical: 70, pace: 67, vision: 70, positioning: 68 },
        lastMatches: [
          { opponent: "ASS", rating: 6.8, minutes: 90 }
        ]
      },
      { 
        id: 20, 
        name: "Mohamed Amine Jebali", 
        number: 23, 
        position: "CM",
        positionFull: "Milieu central",
        image: "https://i.postimg.cc/v8JDcLKF/boujaafer.jpg",
        nationality: "Tunisia",
        flag: getFlag("Tunisia"),
        age: 23,
        height: "1.74m",
        weight: "69kg",
        foot: "Right",
        marketValue: "25 K €",
        contractUntil: "-",
        rating: 6.7,
        seasonStats: { appearances: 8, goals: 0, assists: 2, minutes: 720, yellowCards: 1, redCards: 0 },
        performanceStats: { shooting: 57, passing: 71, dribbling: 65, defending: 62, physical: 69, pace: 66, vision: 69, positioning: 67 },
        lastMatches: [
          { opponent: "CA", rating: 6.7, minutes: 90 }
        ]
      },
      // Attacking Midfielders
      { 
        id: 21, 
        name: "Fedi Ben Choug", 
        number: 25, 
        position: "AM",
        positionFull: "Milieu offensif",
        image: "https://i.postimg.cc/v8JDcLKF/boujaafer.jpg",
        nationality: "Tunisia/France",
        flag: getFlag("France"),
        age: 30,
        height: "1.76m",
        weight: "71kg",
        foot: "Right",
        marketValue: "400 K €",
        contractUntil: "2026",
        rating: 7.7,
        seasonStats: { appearances: 16, goals: 5, assists: 7, minutes: 1440, yellowCards: 2, redCards: 0 },
        performanceStats: { shooting: 76, passing: 84, dribbling: 80, defending: 44, physical: 68, pace: 73, vision: 86, positioning: 82 },
        lastMatches: [
          { opponent: "CSS", rating: 8.4, goals: 1, assists: 1, minutes: 90 },
          { opponent: "USM", rating: 7.8, assists: 1, minutes: 85 }
        ]
      },
      { 
        id: 22, 
        name: "Noor Aldeen Al-Qulaib", 
        number: 8, 
        position: "AM",
        positionFull: "Milieu offensif",
        image: "https://i.postimg.cc/v8JDcLKF/boujaafer.jpg",
        nationality: "Libya",
        flag: getFlag("Libya"),
        age: 24,
        height: "1.74m",
        weight: "70kg",
        foot: "Left",
        marketValue: "100 K €",
        contractUntil: "2027",
        rating: 7.2,
        seasonStats: { appearances: 13, goals: 3, assists: 4, minutes: 1170, yellowCards: 1, redCards: 0 },
        performanceStats: { shooting: 72, passing: 78, dribbling: 75, defending: 40, physical: 65, pace: 70, vision: 80, positioning: 76 },
        lastMatches: [
          { opponent: "CSS", rating: 7.6, goals: 1, minutes: 90 },
          { opponent: "ST", rating: 7.1, assists: 1, minutes: 85 }
        ]
      },
      { 
        id: 23, 
        name: "Gideon Uche Goodlad", 
        number: 37, 
        position: "AM",
        positionFull: "Milieu offensif",
        image: "https://i.postimg.cc/v8JDcLKF/boujaafer.jpg",
        nationality: "Nigeria",
        flag: getFlag("Nigeria"),
        age: 21,
        height: "1.75m",
        weight: "70kg",
        foot: "Right",
        marketValue: "75 K €",
        contractUntil: "2028",
        rating: 7.0,
        seasonStats: { appearances: 11, goals: 2, assists: 3, minutes: 990, yellowCards: 1, redCards: 0 },
        performanceStats: { shooting: 70, passing: 76, dribbling: 73, defending: 38, physical: 67, pace: 72, vision: 78, positioning: 74 },
        lastMatches: [
          { opponent: "CA", rating: 7.2, assists: 1, minutes: 90 },
          { opponent: "EST", rating: 6.9, minutes: 75 }
        ]
      },
    ],
    forwards: [
      // Wingers - Left
      { 
        id: 24, 
        name: "Mohamed Rayane Anane", 
        number: 30, 
        position: "LW",
        positionFull: "Ailier gauche",
        image: "https://i.postimg.cc/BQ7YTb2B/Ahmed-Missaoui.png",
        nationality: "Tunisia",
        flag: getFlag("Tunisia"),
        age: 19,
        height: "1.74m",
        weight: "68kg",
        foot: "Left",
        marketValue: "350 K €",
        contractUntil: "-",
        rating: 7.3,
        seasonStats: { appearances: 17, goals: 4, assists: 5, minutes: 1530, yellowCards: 1, redCards: 0 },
        performanceStats: { shooting: 72, passing: 74, dribbling: 82, defending: 36, physical: 68, pace: 85, vision: 72, positioning: 76 },
        lastMatches: [
          { opponent: "CSS", rating: 7.8, assists: 1, minutes: 90 },
          { opponent: "USM", rating: 7.1, goals: 1, minutes: 90 }
        ]
      },
      { 
        id: 25, 
        name: "Maher Ben Seghaier", 
        number: 0, 
        position: "LW",
        positionFull: "Ailier gauche",
        image: "https://i.postimg.cc/BQ7YTb2B/Ahmed-Missaoui.png",
        nationality: "Tunisia",
        flag: getFlag("Tunisia"),
        age: 29,
        height: "1.76m",
        weight: "70kg",
        foot: "Left",
        marketValue: "25 K €",
        contractUntil: "2027",
        rating: 6.8,
        seasonStats: { appearances: 9, goals: 1, assists: 2, minutes: 810, yellowCards: 1, redCards: 0 },
        performanceStats: { shooting: 68, passing: 70, dribbling: 75, defending: 34, physical: 66, pace: 78, vision: 68, positioning: 70 },
        lastMatches: [
          { opponent: "CA", rating: 6.9, minutes: 90 }
        ]
      },
      { 
        id: 26, 
        name: "Oumar Bah", 
        number: 31, 
        position: "LW",
        positionFull: "Ailier gauche",
        image: "https://i.postimg.cc/BQ7YTb2B/Ahmed-Missaoui.png",
        nationality: "Mali",
        flag: getFlag("Mali"),
        age: 22,
        height: "1.75m",
        weight: "69kg",
        foot: "Left",
        marketValue: "-",
        contractUntil: "-",
        rating: 6.9,
        seasonStats: { appearances: 7, goals: 1, assists: 1, minutes: 630, yellowCards: 0, redCards: 0 },
        performanceStats: { shooting: 69, passing: 71, dribbling: 76, defending: 33, physical: 67, pace: 80, vision: 69, positioning: 71 },
        lastMatches: [
          { opponent: "ASS", rating: 6.8, minutes: 90 }
        ]
      },
      // Wingers - Right
      { 
        id: 27, 
        name: "Cristo", 
        number: 18, 
        position: "RW",
        positionFull: "Ailier droit",
        image: "https://i.postimg.cc/BQ7YTb2B/Ahmed-Missaoui.png",
        nationality: "Tunisia",
        flag: getFlag("Tunisia"),
        age: 22,
        height: "1.75m",
        weight: "70kg",
        foot: "Right",
        marketValue: "600 K €",
        contractUntil: "2026",
        rating: 7.6,
        seasonStats: { appearances: 18, goals: 6, assists: 6, minutes: 1620, yellowCards: 2, redCards: 0 },
        performanceStats: { shooting: 78, passing: 76, dribbling: 84, defending: 38, physical: 70, pace: 86, vision: 75, positioning: 80 },
        lastMatches: [
          { opponent: "CSS", rating: 8.1, goals: 1, assists: 1, minutes: 90 },
          { opponent: "USM", rating: 7.5, goals: 1, minutes: 90 }
        ]
      },
      { 
        id: 28, 
        name: "Nizar Smichi", 
        number: 21, 
        position: "RW",
        positionFull: "Ailier droit",
        image: "https://i.postimg.cc/BQ7YTb2B/Ahmed-Missaoui.png",
        nationality: "Tunisia",
        flag: getFlag("Tunisia"),
        age: 25,
        height: "1.74m",
        weight: "69kg",
        foot: "Right",
        marketValue: "175 K €",
        contractUntil: "2027",
        rating: 7.2,
        seasonStats: { appearances: 15, goals: 3, assists: 4, minutes: 1350, yellowCards: 2, redCards: 0 },
        performanceStats: { shooting: 74, passing: 75, dribbling: 80, defending: 36, physical: 69, pace: 82, vision: 73, positioning: 77 },
        lastMatches: [
          { opponent: "ST", rating: 7.6, assists: 1, minutes: 90 },
          { opponent: "CA", rating: 7.0, minutes: 85 }
        ]
      },
      // Strikers
      { 
        id: 29, 
        name: "Moussa Senghor", 
        number: 11, 
        position: "ST",
        positionFull: "Avant-centre",
        image: "https://i.postimg.cc/BQ7YTb2B/Ahmed-Missaoui.png",
        nationality: "Senegal",
        flag: getFlag("Senegal"),
        age: 20,
        height: "1.82m",
        weight: "76kg",
        foot: "Right",
        marketValue: "175 K €",
        contractUntil: "2030",
        rating: 7.4,
        seasonStats: { appearances: 16, goals: 8, assists: 2, minutes: 1440, yellowCards: 1, redCards: 0 },
        performanceStats: { shooting: 82, passing: 68, dribbling: 72, defending: 32, physical: 76, pace: 78, vision: 70, positioning: 85 },
        lastMatches: [
          { opponent: "CSS", rating: 8.2, goals: 2, minutes: 90 },
          { opponent: "USM", rating: 7.5, goals: 1, minutes: 90 }
        ]
      },
      { 
        id: 30, 
        name: "Mohamed Saïd Benmazouz", 
        number: 7, 
        position: "ST",
        positionFull: "Avant-centre",
        image: "https://i.postimg.cc/BQ7YTb2B/Ahmed-Missaoui.png",
        nationality: "Algeria",
        flag: getFlag("Algeria"),
        age: 21,
        height: "1.81m",
        weight: "75kg",
        foot: "Right",
        marketValue: "125 K €",
        contractUntil: "2027",
        rating: 7.1,
        seasonStats: { appearances: 14, goals: 5, assists: 3, minutes: 1260, yellowCards: 2, redCards: 0 },
        performanceStats: { shooting: 79, passing: 70, dribbling: 74, defending: 33, physical: 74, pace: 75, vision: 72, positioning: 82 },
        lastMatches: [
          { opponent: "ST", rating: 7.8, goals: 1, minutes: 90 },
          { opponent: "CA", rating: 7.0, minutes: 80 }
        ]
      },
      { 
        id: 31, 
        name: "Mohamed Yassine Chaabani", 
        number: 9, 
        position: "ST",
        positionFull: "Avant-centre",
        image: "https://i.postimg.cc/BQ7YTb2B/Ahmed-Missaoui.png",
        nationality: "Tunisia",
        flag: getFlag("Tunisia"),
        age: 18,
        height: "1.79m",
        weight: "73kg",
        foot: "Right",
        marketValue: "100 K €",
        contractUntil: "2030",
        rating: 6.9,
        seasonStats: { appearances: 10, goals: 3, assists: 1, minutes: 900, yellowCards: 1, redCards: 0 },
        performanceStats: { shooting: 75, passing: 66, dribbling: 70, defending: 30, physical: 72, pace: 73, vision: 68, positioning: 78 },
        lastMatches: [
          { opponent: "ASS", rating: 7.1, goals: 1, minutes: 90 },
          { opponent: "EST", rating: 6.7, minutes: 70 }
        ]
      },
    ],
  },
  handball: { goalkeepers: [], defenders: [], midfielders: [], forwards: [] },
  basketball: { goalkeepers: [], defenders: [], midfielders: [], forwards: [] },
  volleyball: { goalkeepers: [], defenders: [], midfielders: [], forwards: [] },
}

const newsCategories = ["All", "Official", "Matchday", "Training", "Mercato", "Community"]

const mockNews = [
  { 
    id: "1", 
    title: "ESS secures crucial victory against CSS in derby clash",
    excerpt: "A dominant performance saw the team claim all three points in front of 25,000 fans.",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80",
    category: "Matchday",
    readingTime: 4,
    commentCount: 45,
    reactions: { fire: 234, heart: 156, wow: 89 },
    featured: true,
    date: "2h ago"
  },
  { 
    id: "2", 
    title: "New signing arrives: Cedrik Gbo joins the squad",
    excerpt: "The talented midfielder has signed a three-year contract with the club.",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&q=80",
    category: "Mercato",
    readingTime: 3,
    commentCount: 89,
    reactions: { fire: 456, heart: 234, wow: 123 },
    featured: true,
    date: "5h ago"
  },
  { 
    id: "3", 
    title: "Training session highlights: Team prepares for upcoming fixtures",
    excerpt: "Coach reviews tactics ahead of busy schedule.",
    image: "https://images.unsplash.com/photo-1551958219-acbc608c6377?w=800&q=80",
    category: "Training",
    readingTime: 2,
    commentCount: 12,
    reactions: { fire: 45, heart: 67, wow: 23 },
    featured: false,
    date: "1d ago"
  },
  { 
    id: "4", 
    title: "Official: Match schedule updated for February",
    excerpt: "Check out the new dates for all upcoming fixtures.",
    image: "https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=800&q=80",
    category: "Official",
    readingTime: 2,
    commentCount: 8,
    reactions: { fire: 23, heart: 45, wow: 12 },
    featured: false,
    date: "2d ago"
  },
]

function ClubPageContent() {
  const { t, direction } = useLanguage()
  const searchParams = useSearchParams()
  const sportParam = searchParams.get("sport") as SportSection | null
  const tabParam = searchParams.get("tab")

  const [activeSport, setActiveSport] = useState<SportSection>(sportParam || "football")
  const [activeMainTab, setActiveMainTab] = useState<"matches" | "effectif" | "news">(
    tabParam === "matches" ? "matches" : tabParam === "effectif" ? "effectif" : "matches"
  )
  const [activeMatchTab, setActiveMatchTab] = useState<MatchTab>("upcoming")
  const [selectedNewsCategory, setSelectedNewsCategory] = useState("All")
  const [bookmarkedNews, setBookmarkedNews] = useState<string[]>([])
  const [selectedPlayer, setSelectedPlayer] = useState<PlayerStats | null>(null)

  const ChevronIcon = direction === "rtl" ? ChevronLeft : ChevronRight
  const matches = mockMatches[activeSport]
  const players = mockPlayers[activeSport]

  const featuredNews = mockNews.filter(n => n.featured)
  const filteredNews = selectedNewsCategory === "All" 
    ? mockNews 
    : mockNews.filter(n => n.category === selectedNewsCategory)

  const toggleBookmark = (id: string) => {
    setBookmarkedNews(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    )
  }

  // Get ESS standing
  const essStanding = matches.standings?.find(s => s.isESS)

  return (
    <div className="min-h-screen bg-background pb-24 relative overflow-x-hidden">
      <PageHeader title={t("club") || "Club"} showBack />

      {/* Sport Selector */}
      <div className="px-4 py-3">
        <div className="flex gap-2 overflow-x-auto hide-scrollbar">
          {sports.map((sport) => {
            const Icon = sport.icon
            const isActive = activeSport === sport.id
            return (
              <button
                key={sport.id}
                onClick={() => setActiveSport(sport.id)}
                className={`relative flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
                  isActive ? "bg-[#C1070A] text-white" : "text-foreground hover:text-foreground/70"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="sport-bg"
                    className="absolute inset-0 bg-[#C1070A] rounded-xl z-0"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <Icon className="h-4 w-4" />
                  <span>{sport.label}</span>
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Quick Stats Bar */}
      {essStanding && (
        <div className="px-4 mb-4">
          <div className="premium-card rounded-xl p-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#C1070A]">
                <TrendingUp className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-[10px] text-muted-foreground uppercase">Position</p>
                <p className="text-lg font-bold text-foreground">#{essStanding.pos}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-muted-foreground uppercase">Points</p>
              <p className="text-lg font-bold text-foreground">{essStanding.pts}</p>
            </div>
            <div className="flex gap-1">
              {essStanding.form?.map((result, i) => (
                <span
                  key={i}
                  className={`w-5 h-5 rounded flex items-center justify-center text-[10px] font-bold ${
                    result === "W" ? "bg-green-500/20 text-green-400" :
                    result === "D" ? "bg-muted text-foreground/60" :
                    "bg-[#C1070A]/20 text-[#C1070A]"
                  }`}
                >
                  {result}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Main Tabs */}
      <div className="px-4">
        <Tabs value={activeMainTab} onValueChange={(v) => setActiveMainTab(v as any)}>
          <TabsList className="grid w-full grid-cols-3 rounded-xl bg-muted p-1 h-11">
            <TabsTrigger 
              value="matches" 
              className="rounded-lg text-xs data-[state=active]:bg-[#C1070A] data-[state=active]:text-white"
            >
              {t("matches")}
            </TabsTrigger>
            <TabsTrigger 
              value="effectif" 
              className="rounded-lg text-xs data-[state=active]:bg-[#C1070A] data-[state=active]:text-white"
            >
              {t("squad")}
            </TabsTrigger>
            <TabsTrigger 
              value="news" 
              className="rounded-lg text-xs data-[state=active]:bg-[#C1070A] data-[state=active]:text-white"
            >
              {t("news") || "News"}
            </TabsTrigger>
          </TabsList>

          {/* MATCHES TAB */}
          <TabsContent value="matches" className="mt-4 space-y-4">
            {/* Match Sub-tabs */}
            <div className="flex gap-1 rounded-xl bg-muted p-1">
              {(["upcoming", "results", "standings"] as MatchTab[]).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveMatchTab(tab)}
                  className={`flex-1 rounded-lg py-2 text-xs font-medium transition-all ${
                    activeMatchTab === tab 
                      ? "bg-muted text-foreground" 
                      : "text-muted-foreground hover:text-foreground/70"
                  }`}
                >
                  {t(tab)}
                </button>
              ))}
            </div>

            {/* Match Content */}
            <motion.div 
              className="space-y-3"
              variants={staggerContainer}
              initial="initial"
              animate="animate"
            >
              {activeMatchTab === "upcoming" && matches.upcoming?.map((match: any) => (
                <motion.div key={match.id} variants={staggerItem}>
                  <Link href={`/match/${match.id}`}>
                    <motion.div
                      variants={cardPress}
                      whileTap="tap"
                      className={`premium-card rounded-xl p-4 ${
                        match.status === "live" ? "ring-1 ring-[#C1070A]/50" : ""
                      }`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[10px] text-muted-foreground uppercase">{match.competition}</span>
                        {match.status === "live" ? (
                          <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-[#C1070A]/20">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#C1070A] animate-pulse-live" />
                            <span className="text-[10px] font-bold text-[#C1070A]">LIVE</span>
                          </div>
                        ) : (
                          <span className="text-[10px] text-muted-foreground/70">{match.date}</span>
                        )}
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex flex-col items-center gap-2 flex-1">
                          <div className={`relative h-12 w-12 rounded-xl overflow-hidden ${
                            match.home === "ESS" ? "bg-white" : "bg-muted"
                          }`}>
                            {match.home === "ESS" ? (
                              <Image 
                                src="https://upload.wikimedia.org/wikipedia/fr/thumb/5/52/Blason_%C3%A9toile_du_sahel.svg/1280px-Blason_%C3%A9toile_du_sahel.svg.png"
                                alt="ESS Logo"
                                fill
                                className="object-contain p-1.5"
                              />
                            ) : (
                              <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-foreground">{match.home}</span>
                            )}
                          </div>
                          <span className="text-[10px] text-foreground/70">{match.home}</span>
                        </div>

                        <div className="flex flex-col items-center gap-1 px-4">
                          {match.status === "live" ? (
                            <>
                              <div className="flex items-center gap-2">
                                <span className="text-2xl font-bold text-foreground">{match.homeScore}</span>
                                <span className="text-lg text-muted-foreground">-</span>
                                <span className="text-2xl font-bold text-foreground">{match.awayScore}</span>
                              </div>
                              <span className="text-[10px] text-[#C1070A] font-medium">{match.time}</span>
                            </>
                          ) : (
                            <>
                              <span className="text-xl font-bold text-foreground">{match.time}</span>
                              <span className="text-[10px] text-muted-foreground/70">Kick-off</span>
                            </>
                          )}
                        </div>

                        <div className="flex flex-col items-center gap-2 flex-1">
                          <div className={`relative h-12 w-12 rounded-xl overflow-hidden ${
                            match.away === "ESS" ? "bg-white" : "bg-muted"
                          }`}>
                            {match.away === "ESS" ? (
                              <Image 
                                src="https://upload.wikimedia.org/wikipedia/fr/thumb/5/52/Blason_%C3%A9toile_du_sahel.svg/1280px-Blason_%C3%A9toile_du_sahel.svg.png"
                                alt="ESS Logo"
                                fill
                                className="object-contain p-1.5"
                              />
                            ) : (
                              <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-foreground">{match.away}</span>
                            )}
                          </div>
                          <span className="text-[10px] text-foreground/70">{match.away}</span>
                        </div>
                      </div>

                      {match.venue && (
                        <div className="flex items-center justify-center gap-1.5 mt-3 text-[10px] text-muted-foreground/70">
                          <MapPin className="h-3 w-3 icon-adaptive" />
                          <span>{match.venue}</span>
                        </div>
                      )}
                    </motion.div>
                  </Link>
                </motion.div>
              ))}

              {activeMatchTab === "results" && matches.results?.map((match: any) => {
                const essWon = (match.home === "ESS" && match.homeScore > match.awayScore) ||
                              (match.away === "ESS" && match.awayScore > match.homeScore)
                const isDraw = match.homeScore === match.awayScore
                
                return (
                  <motion.div key={match.id} variants={staggerItem}>
                    <motion.div
                      variants={cardPress}
                      whileTap="tap"
                      className="premium-card rounded-xl p-4"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[10px] text-muted-foreground uppercase">{match.competition}</span>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${
                          essWon ? "bg-green-500/20 text-green-400" :
                          isDraw ? "bg-muted text-foreground/60" :
                          "bg-[#C1070A]/20 text-[#C1070A]"
                        }`}>
                          {essWon ? "W" : isDraw ? "D" : "L"}
                        </span>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex flex-col items-center gap-2 flex-1">
                          <div className={`relative h-10 w-10 rounded-lg overflow-hidden ${
                            match.home === "ESS" ? "bg-white" : "bg-muted"
                          }`}>
                            {match.home === "ESS" ? (
                              <Image 
                                src="https://upload.wikimedia.org/wikipedia/fr/thumb/5/52/Blason_%C3%A9toile_du_sahel.svg/1280px-Blason_%C3%A9toile_du_sahel.svg.png"
                                alt="ESS Logo"
                                fill
                                className="object-contain p-1"
                              />
                            ) : (
                              <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-foreground">{match.home}</span>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-2 px-4">
                          <span className="text-xl font-bold text-foreground">{match.homeScore}</span>
                          <span className="text-lg text-muted-foreground">-</span>
                          <span className="text-xl font-bold text-foreground">{match.awayScore}</span>
                        </div>

                        <div className="flex flex-col items-center gap-2 flex-1">
                          <div className={`relative h-10 w-10 rounded-lg overflow-hidden ${
                            match.away === "ESS" ? "bg-white" : "bg-muted"
                          }`}>
                            {match.away === "ESS" ? (
                              <Image 
                                src="https://upload.wikimedia.org/wikipedia/fr/thumb/5/52/Blason_%C3%A9toile_du_sahel.svg/1280px-Blason_%C3%A9toile_du_sahel.svg.png"
                                alt="ESS Logo"
                                fill
                                className="object-contain p-1"
                              />
                            ) : (
                              <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-foreground">{match.away}</span>
                            )}
                          </div>
                        </div>
                      </div>

                      <p className="text-[10px] text-muted-foreground/70 text-center mt-2">{match.date}</p>
                    </motion.div>
                  </motion.div>
                )
              })}

              {activeMatchTab === "standings" && (
                <div className="premium-card rounded-xl overflow-hidden">
                  <div className="grid grid-cols-[auto_1fr_auto_auto] gap-4 p-3 border-b border-border text-[10px] text-muted-foreground">
                    <span>#</span>
                    <span>Team</span>
                    <span>PTS</span>
                    <span>Form</span>
                  </div>
                  {matches.standings?.map((team: any) => (
                    <div 
                      key={team.pos}
                      className={`grid grid-cols-[auto_1fr_auto_auto] gap-4 p-3 border-b border-white/5 ${
                        team.isESS ? "bg-[#C1070A]/10" : ""
                      }`}
                    >
                      <span className={`text-xs font-bold ${team.isESS ? "text-[#C1070A]" : "text-foreground/70"}`}>
                        {team.pos}
                      </span>
                      <span className={`text-xs font-medium ${team.isESS ? "text-foreground" : "text-white/80"}`}>
                        {team.team}
                      </span>
                      <span className="text-xs font-bold text-foreground">{team.pts}</span>
                      <div className="flex gap-0.5">
                        {team.form?.map((r: string, i: number) => (
                          <span
                            key={i}
                            className={`w-4 h-4 rounded flex items-center justify-center text-[8px] font-bold ${
                              r === "W" ? "bg-green-500/20 text-green-400" :
                              r === "D" ? "bg-muted text-foreground/60" :
                              "bg-[#C1070A]/20 text-[#C1070A]"
                            }`}
                          >
                            {r}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </TabsContent>

          {/* SQUAD TAB */}
          <TabsContent value="effectif" className="mt-4 space-y-6">
            {Object.entries(players).map(([position, playersList]) => {
              if (!playersList || playersList.length === 0) return null
              return (
                <div key={position}>
                  <h3 className="text-xs text-muted-foreground uppercase tracking-wider mb-3">
                    {position}
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    {playersList.map((player) => (
                      <motion.button
                        key={player.id}
                        variants={cardPress}
                        whileTap="tap"
                        onClick={() => setSelectedPlayer(player)}
                        className="premium-card rounded-xl p-3 flex items-center gap-3 text-left w-full"
                      >
                        <div className="relative flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-[#C1070A]/20 to-transparent overflow-hidden">
                          <img 
                            src={player.image} 
                            alt={player.name}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              (e.target as HTMLImageElement).style.display = 'none'
                            }}
                          />
                          <span className="absolute inset-0 flex items-center justify-center text-lg font-bold text-white/30">
                            {player.number}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold text-foreground truncate">{player.name}</p>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] text-muted-foreground">{player.position}</span>
                            <span className="flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-green-500/20 text-[10px] font-bold text-green-400">
                              {player.rating.toFixed(1)}
                            </span>
                          </div>
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </div>
              )
            })}
          </TabsContent>

          {/* NEWS TAB - Interactive */}
          <TabsContent value="news" className="mt-4 space-y-4">
            {/* Featured Carousel */}
            <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-2 -mx-4 px-4">
              {featuredNews.map((news, index) => (
                <Link key={news.id} href={`/club/news/${news.id}`} className="flex-shrink-0 w-[85%]">
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="relative aspect-[16/10] rounded-xl overflow-hidden"
                  >
                    <img
                      src={news.image}
                      alt={news.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                    
                    <div className="absolute top-3 left-3">
                      <span className="px-2 py-1 rounded-md bg-[#C1070A] text-[10px] text-white font-medium">
                        {news.category}
                      </span>
                    </div>
                    
                    <div className="absolute bottom-0 left-0 right-0 p-4 news-overlay-text">
                      <h3 className="text-sm font-semibold text-white mb-2 line-clamp-2">{news.title}</h3>
                      <div className="flex items-center gap-3 text-[10px] text-white/80">
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3 text-white/80" />
                          <span>{news.readingTime} min</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MessageCircle className="h-3 w-3 text-white/80" />
                          <span>{news.commentCount}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>

            {/* Category Chips */}
            <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
              {newsCategories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedNewsCategory(category)}
                  className={`relative px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                    selectedNewsCategory === category 
                      ? "text-foreground" 
                      : "text-muted-foreground hover:text-foreground/70"
                  }`}
                >
                  {selectedNewsCategory === category && (
                    <motion.div
                      layoutId="category-chip"
                      className="absolute inset-0 bg-[#C1070A] rounded-full"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative">{category}</span>
                </button>
              ))}
            </div>

            {/* News Cards */}
            <motion.div 
              className="space-y-3"
              variants={staggerContainer}
              initial="initial"
              animate="animate"
            >
              {filteredNews.map((news) => (
                <motion.div key={news.id} variants={staggerItem}>
                  <Link href={`/club/news/${news.id}`}>
                    <motion.div
                      variants={cardPress}
                      whileTap="tap"
                      className="premium-card rounded-xl overflow-hidden"
                    >
                      <div className="relative h-40">
                        <img
                          src={news.image}
                          alt={news.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-2 left-2">
                          <span className="px-2 py-0.5 rounded bg-muted backdrop-blur-sm text-[10px] text-foreground">
                            {news.category}
                          </span>
                        </div>
                      </div>
                      
                      <div className="p-4">
                        <h3 className="text-sm font-semibold text-foreground mb-2 line-clamp-2">{news.title}</h3>
                        <p className="text-xs text-muted-foreground line-clamp-2 mb-3">{news.excerpt}</p>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3 text-[10px] text-muted-foreground/70">
                            <div className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              <span>{news.readingTime} min</span>
                            </div>
                            <span>{news.date}</span>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <button 
                              onClick={(e) => { e.preventDefault(); }}
                              className="flex items-center gap-1 text-[10px] text-muted-foreground/70 hover:text-orange-400"
                            >
                              <Flame className="h-3.5 w-3.5" />
                              {news.reactions.fire > 0 && <span>{news.reactions.fire}</span>}
                            </button>
                            <button 
                              onClick={(e) => { e.preventDefault(); }}
                              className="flex items-center gap-1 text-[10px] text-muted-foreground/70 hover:text-red-400"
                            >
                              <Heart className="h-3.5 w-3.5" />
                              {news.reactions.heart > 0 && <span>{news.reactions.heart}</span>}
                            </button>
                            <button
                              onClick={(e) => { 
                                e.preventDefault(); 
                                toggleBookmark(news.id);
                              }}
                              className={`ml-2 ${
                                bookmarkedNews.includes(news.id) 
                                  ? "text-[#C1070A]" 
                                  : "text-muted-foreground/70 hover:text-white"
                              }`}
                            >
                              <Bookmark className={`h-4 w-4 ${bookmarkedNews.includes(news.id) ? "fill-current" : ""}`} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Player Stats Modal */}
      <AnimatePresence>
        {selectedPlayer && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 bg-background/95"
            style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25 }}
              className="absolute inset-0 bg-card overflow-hidden flex flex-col"
            >
              {/* Header with player photo */}
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-b from-[#C1070A]/30 to-transparent" />
                <div className="flex items-center justify-between p-4 relative z-10">
                  <button
                    onClick={() => setSelectedPlayer(null)}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-background/50"
                  >
                    <X className="h-5 w-5 text-foreground" />
                  </button>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{selectedPlayer.flag}</span>
                    <span className="text-xs text-foreground/70">{selectedPlayer.nationality}</span>
                  </div>
                </div>
                
                {/* Player Info Card */}
                <div className="px-4 pb-4 relative z-10">
                  <div className="flex items-end gap-4">
                    <div className="relative">
                      <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-[#C1070A] to-[#951013] overflow-hidden">
                        <img 
                          src={selectedPlayer.image} 
                          alt={selectedPlayer.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-lg bg-[#C1070A] flex items-center justify-center">
                        <span className="text-lg font-bold text-white">{selectedPlayer.number}</span>
                      </div>
                    </div>
                    <div className="flex-1 pb-2">
                      <h2 className="text-xl font-bold text-foreground">{selectedPlayer.name}</h2>
                      <p className="text-sm text-foreground/60">{selectedPlayer.positionFull}</p>
                      <div className="flex items-center gap-3 mt-2">
                        <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-green-500/20">
                          <Star className="h-3.5 w-3.5 text-green-400 fill-green-400" />
                          <span className="text-sm font-bold text-green-400">{selectedPlayer.rating.toFixed(1)}</span>
                        </div>
                        <span className="text-xs text-[#C1070A] font-medium">{selectedPlayer.marketValue}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Scrollable Content */}
              <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-4">
                {/* Player Info Grid */}
                <div className="grid grid-cols-4 gap-2">
                  <div className="premium-card rounded-xl p-3 text-center">
                    <Cake className="h-4 w-4 text-muted-foreground/70 mx-auto mb-1" />
                    <p className="text-sm font-bold text-foreground">{selectedPlayer.age}</p>
                    <p className="text-[10px] text-muted-foreground/70">Age</p>
                  </div>
                  <div className="premium-card rounded-xl p-3 text-center">
                    <Ruler className="h-4 w-4 text-muted-foreground/70 mx-auto mb-1" />
                    <p className="text-sm font-bold text-foreground">{selectedPlayer.height}</p>
                    <p className="text-[10px] text-muted-foreground/70">Taille</p>
                  </div>
                  <div className="premium-card rounded-xl p-3 text-center">
                    <Weight className="h-4 w-4 text-muted-foreground/70 mx-auto mb-1" />
                    <p className="text-sm font-bold text-foreground">{selectedPlayer.weight}</p>
                    <p className="text-[10px] text-muted-foreground/70">Poids</p>
                  </div>
                  <div className="premium-card rounded-xl p-3 text-center">
                    <Footprints className="h-4 w-4 text-muted-foreground/70 mx-auto mb-1" />
                    <p className="text-sm font-bold text-foreground">{selectedPlayer.foot}</p>
                    <p className="text-[10px] text-muted-foreground/70">Pied</p>
                  </div>
                </div>

                {/* Season Stats */}
                <div className="premium-card rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-4">
                    <Trophy className="h-4 w-4 text-[#C1070A]" />
                    <h3 className="text-sm font-semibold text-foreground">Saison 2024/25</h3>
                  </div>
                  <div className="grid grid-cols-4 gap-3">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-foreground">{selectedPlayer.seasonStats.appearances}</p>
                      <p className="text-[10px] text-muted-foreground">Matchs</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-green-400">{selectedPlayer.seasonStats.goals}</p>
                      <p className="text-[10px] text-muted-foreground">Buts</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-blue-400">{selectedPlayer.seasonStats.assists}</p>
                      <p className="text-[10px] text-muted-foreground">Passes D.</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-foreground">{selectedPlayer.seasonStats.minutes}'</p>
                      <p className="text-[10px] text-muted-foreground">Minutes</p>
                    </div>
                  </div>
                  
                  {/* Additional Stats Row */}
                  <div className="flex items-center justify-center gap-6 mt-4 pt-4 border-t border-border">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-5 rounded-sm bg-yellow-400" />
                      <span className="text-xs text-foreground">{selectedPlayer.seasonStats.yellowCards}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-5 rounded-sm bg-red-500" />
                      <span className="text-xs text-foreground">{selectedPlayer.seasonStats.redCards}</span>
                    </div>
                    {selectedPlayer.seasonStats.cleanSheets !== undefined && (
                      <div className="flex items-center gap-2">
                        <Shield className="h-4 w-4 text-blue-400" />
                        <span className="text-xs text-foreground">{selectedPlayer.seasonStats.cleanSheets} CS</span>
                      </div>
                    )}
                    {selectedPlayer.seasonStats.saves !== undefined && (
                      <div className="flex items-center gap-2">
                        <Zap className="h-4 w-4 text-purple-400" />
                        <span className="text-xs text-foreground">{selectedPlayer.seasonStats.saves} Saves</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Performance Stats (Radar-like bars) */}
                <div className="premium-card rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-4">
                    <Zap className="h-4 w-4 text-[#C1070A]" />
                    <h3 className="text-sm font-semibold text-foreground">Performance</h3>
                  </div>
                  <div className="space-y-3">
                    {selectedPlayer.performanceStats.shooting !== undefined && (
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-foreground/60">Tir</span>
                          <span className="text-xs font-bold text-foreground">{selectedPlayer.performanceStats.shooting}</span>
                        </div>
                        <Progress value={selectedPlayer.performanceStats.shooting} className="h-2 bg-muted" />
                      </div>
                    )}
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-foreground/60">Passe</span>
                        <span className="text-xs font-bold text-foreground">{selectedPlayer.performanceStats.passing}</span>
                      </div>
                      <Progress value={selectedPlayer.performanceStats.passing} className="h-2 bg-muted" />
                    </div>
                    {selectedPlayer.performanceStats.dribbling !== undefined && (
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-foreground/60">Dribble</span>
                          <span className="text-xs font-bold text-foreground">{selectedPlayer.performanceStats.dribbling}</span>
                        </div>
                        <Progress value={selectedPlayer.performanceStats.dribbling} className="h-2 bg-muted" />
                      </div>
                    )}
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-foreground/60">Défense</span>
                        <span className="text-xs font-bold text-foreground">{selectedPlayer.performanceStats.defending}</span>
                      </div>
                      <Progress value={selectedPlayer.performanceStats.defending} className="h-2 bg-muted" />
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-foreground/60">Physique</span>
                        <span className="text-xs font-bold text-foreground">{selectedPlayer.performanceStats.physical}</span>
                      </div>
                      <Progress value={selectedPlayer.performanceStats.physical} className="h-2 bg-muted" />
                    </div>
                    {selectedPlayer.performanceStats.pace !== undefined && (
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-foreground/60">Vitesse</span>
                          <span className="text-xs font-bold text-foreground">{selectedPlayer.performanceStats.pace}</span>
                        </div>
                        <Progress value={selectedPlayer.performanceStats.pace} className="h-2 bg-muted" />
                      </div>
                    )}
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-foreground/60">Positionnement</span>
                        <span className="text-xs font-bold text-foreground">{selectedPlayer.performanceStats.positioning}</span>
                      </div>
                      <Progress value={selectedPlayer.performanceStats.positioning} className="h-2 bg-muted" />
                    </div>
                    {selectedPlayer.performanceStats.vision !== undefined && (
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-foreground/60">Vision</span>
                          <span className="text-xs font-bold text-foreground">{selectedPlayer.performanceStats.vision}</span>
                        </div>
                        <Progress value={selectedPlayer.performanceStats.vision} className="h-2 bg-muted" />
                      </div>
                    )}
                  </div>
                </div>

                {/* Last Matches */}
                <div className="premium-card rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-4">
                    <Calendar className="h-4 w-4 text-[#C1070A]" />
                    <h3 className="text-sm font-semibold text-foreground">Derniers Matchs</h3>
                  </div>
                  <div className="space-y-2">
                    {selectedPlayer.lastMatches.map((match, index) => (
                      <div 
                        key={index}
                        className="flex items-center justify-between p-3 rounded-lg bg-muted"
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-xs text-muted-foreground">vs</span>
                          <span className="text-xs font-medium text-white">{match.opponent}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          {match.goals !== undefined && match.goals > 0 && (
                            <div className="flex items-center gap-1 px-2 py-0.5 rounded bg-green-500/20">
                              <Goal className="h-3 w-3 text-green-400" />
                              <span className="text-[10px] font-bold text-green-400">{match.goals}</span>
                            </div>
                          )}
                          {match.assists !== undefined && match.assists > 0 && (
                            <div className="flex items-center gap-1 px-2 py-0.5 rounded bg-blue-500/20">
                              <Users className="h-3 w-3 text-blue-400" />
                              <span className="text-[10px] font-bold text-blue-400">{match.assists}</span>
                            </div>
                          )}
                          <div className="flex items-center gap-1">
                            <Timer className="h-3 w-3 text-muted-foreground/70" />
                            <span className="text-[10px] text-muted-foreground">{match.minutes}'</span>
                          </div>
                          <span className={`px-2 py-0.5 rounded text-xs font-bold ${
                            match.rating >= 8 ? "bg-green-500/20 text-green-400" :
                            match.rating >= 7 ? "bg-yellow-500/20 text-yellow-400" :
                            "bg-red-500/20 text-red-400"
                          }`}>
                            {match.rating.toFixed(1)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Contract Info */}
                <div className="premium-card rounded-xl p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Award className="h-5 w-5 text-[#C1070A]" />
                      <div>
                        <p className="text-xs text-muted-foreground">Valeur Marchande</p>
                        <p className="text-lg font-bold text-foreground">{selectedPlayer.marketValue}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">Contrat jusqu'à</p>
                      <p className="text-lg font-bold text-foreground">{selectedPlayer.contractUntil}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <BottomNav />
    </div>
  )
}

export default function ClubPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[#C1070A] border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <ClubPageContent />
    </Suspense>
  )
}

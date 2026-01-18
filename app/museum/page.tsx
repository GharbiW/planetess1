"use client"

import { useState, useRef } from "react"
import Link from "next/link"
import { motion, AnimatePresence, useInView } from "framer-motion"
import { 
  Trophy, 
  Calendar, 
  Star, 
  ChevronRight, 
  ChevronLeft,
  BookOpen,
  Box,
  Globe,
  Eye,
  X,
  Sparkles,
  Medal,
  Flag,
  Users,
  MapPin,
  Crown,
  Scroll,
  Clock,
  Award
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { PageHeader } from "@/components/page-header"
import { BottomNav } from "@/components/bottom-nav"
import { useLanguage } from "@/lib/language-context"

// Eras with real history
const eras = [
  {
    id: "1925-1931",
    period: "1925-1931",
    title: "L'Apprentissage",
    subtitle: "Les débuts d'une légende",
    events: [
      { year: "1925", title: "Fondation", desc: "Le 11 mai, l'Étoile Sportive du Sahel est fondée à Sousse" },
      { year: "1926", title: "Affiliation", desc: "Ali Laârbi devient président, affiliation à la Ligue de Tunisie" },
      { year: "1930", title: "Premier Titre", desc: "Champion régional, barrages victorieux contre La Gafsienne et CS Gabésien" },
      { year: "1931", title: "Promotion", desc: "Accession en division d'honneur, plus jamais de rétrogradation" },
    ]
  },
  {
    id: "1931-1946",
    period: "1931-1946",
    title: "Fondations",
    subtitle: "Construction et perturbations",
    events: [
      { year: "1932", title: "Titre District", desc: "Champion du district avec 31 buts en 14 matchs" },
      { year: "1934", title: "Professionnalisation", desc: "Premier entraîneur diplômé: Mohamed Boudhina" },
      { year: "1937", title: "Demi-Finale", desc: "Première demi-finale de Coupe de Tunisie" },
      { year: "1939", title: "Finale", desc: "Première finale de Coupe de Tunisie" },
      { year: "1942", title: "Guerre", desc: "Compétitions perturbées, critérium Centre-Sud" },
    ]
  },
  {
    id: "1947-1961",
    period: "1947-1961",
    title: "L'Âge d'Or",
    subtitle: "Premiers titres nationaux",
    events: [
      { year: "1950", title: "1er Championnat", desc: "Premier titre de Champion de Tunisie, Habib Mougou meilleur buteur (20 buts)" },
      { year: "1958", title: "2ème Championnat", desc: "Deuxième titre, Mougou co-meilleur buteur (28 buts)" },
      { year: "1959", title: "1ère Coupe", desc: "Première Coupe de Tunisie après deux matchs contre l'ES Tunis" },
      { year: "1961", title: "Dissolution", desc: "Club dissous après incidents, suspendu par le Président de la République" },
    ]
  },
  {
    id: "1962-1978",
    period: "1962-1978",
    title: "L'Art et la Manière",
    subtitle: "Style et domination",
    events: [
      { year: "1963", title: "Retour Triomphal", desc: "Champion et vainqueur de la Coupe après un an de dissolution" },
      { year: "1966", title: "Titre", desc: "Champion de Tunisie, Akid et Kedadi 17 buts chacun" },
      { year: "1972", title: "Titre", desc: "Champion sous Abdelmajid Chetali" },
      { year: "1973", title: "Coupe Maghreb", desc: "Vainqueur de la Coupe du Maghreb des clubs champions" },
      { year: "1975", title: "Double Coupe", desc: "Coupe de Tunisie + Coupe du Maghreb des vainqueurs" },
    ]
  },
  {
    id: "1980-2000",
    period: "1980-2010",
    title: "Conquête Africaine",
    subtitle: "Domination continentale",
    events: [
      { year: "1986", title: "Double", desc: "Champion et Supercoupe de Tunisie" },
      { year: "1995", title: "Coupe CAF", desc: "Première Coupe de la CAF" },
      { year: "1997", title: "C2 Africaine", desc: "Coupe d'Afrique des vainqueurs de coupe + Championnat" },
      { year: "1999", title: "2ème Coupe CAF", desc: "Deuxième Coupe de la CAF" },
      { year: "2003", title: "C2 Africaine", desc: "Deuxième Coupe d'Afrique des vainqueurs de coupe" },
    ]
  },
  {
    id: "2000-2025",
    period: "2007-2025",
    title: "L'Ère Mondiale",
    subtitle: "Au sommet de l'Afrique",
    events: [
      { year: "2007", title: "Ligue des Champions", desc: "Premier club tunisien champion d'Afrique nouvelle formule" },
      { year: "2007", title: "Coupe du Monde", desc: "Demi-finale face à Boca Juniors, victoire vs Pachuca" },
      { year: "2015", title: "Meilleur Club", desc: "Élu meilleur club africain par l'IFFHS, 36ème mondial" },
      { year: "2019", title: "Coupe Arabe", desc: "Vainqueur de la Coupe arabe des clubs champions" },
      { year: "2023", title: "11ème Titre", desc: "Onzième titre de Champion de Tunisie" },
    ]
  },
]

// Palmarès data
const palmares = {
  national: [
    { title: "Championnat de Tunisie", count: 11, icon: Trophy },
    { title: "Coupe de Tunisie", count: 10, icon: Award },
    { title: "Supercoupe de Tunisie", count: 3, icon: Medal },
    { title: "Coupe de la Ligue", count: 1, icon: Star },
  ],
  international: [
    { title: "Ligue des Champions CAF", count: 1, icon: Crown },
    { title: "Coupe de la Confédération", count: 2, icon: Trophy },
    { title: "Coupe de la CAF", count: 2, icon: Trophy },
    { title: "C2 Africaine", count: 2, icon: Medal },
    { title: "Supercoupe CAF", count: 2, icon: Star },
    { title: "Coupe Arabe Champions", count: 1, icon: Flag },
  ]
}

// Legends data
const legends = [
  { name: "Habib Mougou", role: "Attaquant", stat: "421 matchs, 156 buts", era: "1942-1961", highlight: "Recordman absolu" },
  { name: "Tarak Dhiab", role: "Attaquant", stat: "Ballon d'Or Tunisien", era: "1970-1985", highlight: "Génie du football" },
  { name: "Othman Jenayah", role: "Attaquant", stat: "Président d'honneur", era: "1965-1978", highlight: "Meilleur joueur 1970" },
  { name: "Abdelmajid Chetali", role: "Milieu/Coach", stat: "3 titres coach", era: "1960-1978", highlight: "L'architecte" },
  { name: "Raouf Ben Aziza", role: "Attaquant", stat: "3x Meilleur buteur", era: "1973-1982", highlight: "Meilleur joueur 1978" },
  { name: "Amine Chermiti", role: "Attaquant", stat: "Héros 2007", era: "2004-2008", highlight: "Meilleur joueur CAF" },
]

// Key stats
const keyStats = [
  { value: "100", label: "Années", suffix: "" },
  { value: "35", label: "Trophées", suffix: "+" },
  { value: "11", label: "Championnats", suffix: "" },
  { value: "9", label: "Titres CAF", suffix: "" },
]

export default function MuseumPage() {
  const { direction } = useLanguage()
  const ChevronIcon = direction === "rtl" ? ChevronLeft : ChevronRight
  const [selectedEra, setSelectedEra] = useState<string | null>(null)
  const [showVirtualVisit, setShowVirtualVisit] = useState(false)
  const [activeTab, setActiveTab] = useState<"histoire" | "palmares" | "legendes">("histoire")
  
  const heroRef = useRef(null)
  const isHeroInView = useInView(heroRef, { once: true })

  return (
    <div className="min-h-screen bg-background pb-24">
      <PageHeader title="Musée Virtuel" showBack />

      <div className="p-4 space-y-6">
        
        {/* Minimal Hero */}
        <motion.div
          ref={heroRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden"
        >
          {/* Main Card */}
          <div className="museum-hero-card rounded-2xl p-6 relative overflow-hidden">
            {/* Subtle Pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-current transform translate-x-10 -translate-y-10" />
              <div className="absolute bottom-0 left-0 w-32 h-32 rounded-full bg-current transform -translate-x-8 translate-y-8" />
            </div>
            
            <div className="relative z-10">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full museum-badge mb-4">
                <Sparkles className="h-3.5 w-3.5" />
                <span className="text-xs font-semibold">CENTENAIRE 1925-2025</span>
              </div>
              
              {/* Title */}
              <h1 className="text-3xl font-black museum-hero-title mb-2">
                ÉTOILE DU SAHEL
              </h1>
              <p className="text-sm museum-hero-subtitle mb-6">
                Un siècle de passion, de gloire et d'histoire
              </p>
              
              {/* Stats Row */}
              <div className="grid grid-cols-4 gap-3 mb-6">
                {keyStats.map((stat, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + idx * 0.1 }}
                    className="text-center"
                  >
                    <p className="text-2xl font-black museum-stat-value">
                      {stat.value}<span className="text-lg">{stat.suffix}</span>
                    </p>
                    <p className="text-[10px] museum-stat-label uppercase tracking-wider">{stat.label}</p>
                  </motion.div>
                ))}
              </div>

              {/* Virtual Visit Button */}
              <motion.button
                onClick={() => setShowVirtualVisit(true)}
                whileTap={{ scale: 0.98 }}
                className="w-full py-3.5 rounded-xl museum-cta-button flex items-center justify-center gap-3 font-semibold text-sm"
              >
                <Box className="h-4 w-4" />
                <span>Visite Virtuelle 3D</span>
                <Eye className="h-4 w-4" />
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Tab Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex gap-2"
        >
          {[
            { id: "histoire", label: "Histoire", icon: Scroll },
            { id: "palmares", label: "Palmarès", icon: Trophy },
            { id: "legendes", label: "Légendes", icon: Star },
          ].map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex-1 py-3 px-4 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all ${
                  activeTab === tab.id
                    ? "bg-[#C1070A] text-white"
                    : "museum-tab-inactive"
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            )
          })}
        </motion.div>

        {/* Content based on active tab */}
        <AnimatePresence mode="wait">
          {activeTab === "histoire" && (
            <motion.div
              key="histoire"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-4"
            >
              {/* Era Cards */}
              {eras.map((era, eraIdx) => (
                <motion.div
                  key={era.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: eraIdx * 0.05 }}
                  className="museum-era-card rounded-xl overflow-hidden"
                >
                  <button
                    onClick={() => setSelectedEra(selectedEra === era.id ? null : era.id)}
                    className="w-full p-4 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-xl bg-[#C1070A] flex items-center justify-center flex-shrink-0">
                        <span className="text-xs font-bold text-center leading-tight museum-red-bg-text">
                          {era.period.split("-")[0]}<br/>
                          <span className="text-[10px] opacity-80">{era.period.split("-")[1]}</span>
                        </span>
                      </div>
                      <div className="text-left">
                        <h3 className="text-sm font-bold museum-text-primary">{era.title}</h3>
                        <p className="text-xs museum-text-secondary">{era.subtitle}</p>
                      </div>
                    </div>
                    <motion.div
                      animate={{ rotate: selectedEra === era.id ? 90 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronIcon className="h-5 w-5 museum-text-muted" />
                    </motion.div>
                  </button>
                  
                  <AnimatePresence>
                    {selectedEra === era.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 pb-4 space-y-3">
                          <div className="h-px museum-divider" />
                          {era.events.map((event, idx) => (
                            <motion.div
                              key={idx}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: idx * 0.05 }}
                              className="flex gap-3"
                            >
                              <div className="w-12 flex-shrink-0">
                                <span className="text-xs font-bold text-[#C1070A]">{event.year}</span>
                              </div>
                              <div className="flex-1 pb-3 border-b museum-event-border last:border-0 last:pb-0">
                                <h4 className="text-sm font-semibold museum-text-primary">{event.title}</h4>
                                <p className="text-xs museum-text-secondary mt-0.5">{event.desc}</p>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeTab === "palmares" && (
            <motion.div
              key="palmares"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-6"
            >
              {/* National */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Flag className="h-4 w-4 text-[#C1070A]" />
                  <h3 className="text-sm font-bold museum-text-primary">Compétitions Nationales</h3>
                  <span className="text-xs museum-text-secondary">(26 titres)</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {palmares.national.map((item, idx) => {
                    const Icon = item.icon
                    return (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: idx * 0.05 }}
                        className="museum-trophy-card rounded-xl p-4"
                      >
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-10 h-10 rounded-lg bg-[#C1070A] flex items-center justify-center museum-red-bg-text">
                            <Icon className="h-5 w-5" />
                          </div>
                          <span className="text-2xl font-black text-[#C1070A]">{item.count}</span>
                        </div>
                        <p className="text-xs font-medium museum-text-primary">{item.title}</p>
                      </motion.div>
                    )
                  })}
                </div>
              </div>

              {/* International */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Globe className="h-4 w-4 text-[#C1070A]" />
                  <h3 className="text-sm font-bold museum-text-primary">Compétitions Internationales</h3>
                  <span className="text-xs museum-text-secondary">(9 titres)</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {palmares.international.map((item, idx) => {
                    const Icon = item.icon
                    return (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: idx * 0.05 }}
                        className="museum-trophy-card rounded-xl p-4"
                      >
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-10 h-10 rounded-lg bg-[#C1070A] flex items-center justify-center museum-red-bg-text">
                            <Icon className="h-5 w-5" />
                          </div>
                          <span className="text-2xl font-black text-[#C1070A]">{item.count}</span>
                        </div>
                        <p className="text-xs font-medium museum-text-primary">{item.title}</p>
                      </motion.div>
                    )
                  })}
                </div>
              </div>

              {/* Notable Years */}
              <div className="museum-highlight-card rounded-xl p-4">
                <h4 className="text-sm font-bold museum-text-primary mb-3">Années Marquantes</h4>
                <div className="flex flex-wrap gap-2">
                  {["1950", "1958", "1963", "1972", "1997", "2007", "2015", "2023"].map((year) => (
                    <span key={year} className="px-3 py-1.5 rounded-lg bg-[#C1070A] text-xs font-semibold museum-red-bg-text">
                      {year}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "legendes" && (
            <motion.div
              key="legendes"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-3"
            >
              {legends.map((legend, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="museum-legend-card rounded-xl p-4"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#C1070A] flex items-center justify-center flex-shrink-0 museum-red-bg-text">
                      <Star className="h-6 w-6 fill-current" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-sm font-bold museum-text-primary">{legend.name}</h3>
                          <p className="text-xs museum-text-secondary">{legend.role} • {legend.era}</p>
                        </div>
                        <span className="text-[10px] px-2 py-1 rounded-md bg-[#C1070A] font-medium museum-red-bg-text">
                          {legend.highlight}
                        </span>
                      </div>
                      <p className="text-xs museum-text-secondary mt-2">{legend.stat}</p>
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* Top Scorers */}
              <div className="museum-highlight-card rounded-xl p-4 mt-4">
                <h4 className="text-sm font-bold museum-text-primary mb-3">Meilleurs Buteurs du Championnat</h4>
                <div className="space-y-2 text-xs">
                  {[
                    { name: "Habib Mougou", year: "1958", goals: "28 buts" },
                    { name: "Habib Mougou", year: "1956", goals: "25 buts" },
                    { name: "Raouf Ben Aziza", year: "1978", goals: "22 buts" },
                    { name: "Firas Chaouat", year: "2025", goals: "17 buts" },
                  ].map((scorer, idx) => (
                    <div key={idx} className="flex items-center justify-between pb-2 border-b museum-event-border last:border-0 last:pb-0">
                      <span className="font-medium museum-text-primary">{scorer.name}</span>
                      <div className="flex items-center gap-3">
                        <span className="museum-text-secondary">{scorer.year}</span>
                        <span className="font-bold text-[#C1070A]">{scorer.goals}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* AI Guide CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Link href="/museum/guide">
            <div className="museum-guide-card rounded-xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#C1070A] museum-red-bg-text">
                  <BookOpen className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm font-bold museum-text-primary">Guide IA</p>
                  <p className="text-xs museum-text-secondary">Posez vos questions sur l'histoire</p>
                </div>
              </div>
              <ChevronIcon className="h-5 w-5 museum-text-muted" />
            </div>
          </Link>
        </motion.div>

      </div>

      {/* 3D Virtual Visit Modal - Video Fullscreen */}
      <AnimatePresence>
        {showVirtualVisit && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black flex flex-col"
          >
            {/* Close Button */}
            <motion.button
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              onClick={() => setShowVirtualVisit(false)}
              className="absolute top-4 right-4 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-black/60 backdrop-blur-sm border border-white/20 text-white hover:bg-black/80 transition-all"
            >
              <X className="h-6 w-6" />
            </motion.button>

            {/* Video Container - Phone sized and centered */}
            <div className="flex-1 flex items-center justify-center p-4">
              <div className="relative w-full max-w-[430px] mx-auto streamable-video-container">
                {/* Aspect ratio container for vertical video (9:16) */}
                <div className="relative w-full" style={{ paddingBottom: '177.778%' }}>
                  {/* Top overlay to hide Streamable branding */}
                  <div className="streamable-overlay-top" />
                  
                  {/* Bottom overlay to hide Streamable branding */}
                  <div className="streamable-overlay-bottom" />
                  
                  <iframe
                    allow="fullscreen"
                    allowFullScreen
                    src="https://streamable.com/e/uv3lm9?autoplay=1"
                    className="absolute inset-0 w-full h-full border-none rounded-2xl"
                    style={{ 
                      transform: 'scale(1.05)',
                      transformOrigin: 'center center'
                    }}
                  />
                </div>
                
                {/* Video Info */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="absolute bottom-[-60px] left-0 right-0 text-center"
                >
                  <p className="text-white font-semibold text-sm">Visite Virtuelle 3D</p>
                  <p className="text-white/60 text-xs">Musée de l'Étoile du Sahel</p>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <BottomNav />
    </div>
  )
}

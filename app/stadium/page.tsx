"use client"

import { useState } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { 
  MapPin, 
  Wifi, 
  UtensilsCrossed, 
  Navigation, 
  Star,
  Volume2,
  Coffee,
  ShoppingBag,
  Car,
  AlertCircle,
  X,
  Plus,
  Minus,
  Check,
  Clock,
  MapPinned,
  Armchair,
  ChevronRight,
  Ticket,
  Send,
  RefreshCw,
  FileWarning,
  ArrowLeftRight,
  QrCode,
  Calendar,
  User,
  Shield,
  History,
  Settings,
  ShieldAlert,
  Phone,
  Mic,
  MicOff,
  Users,
  Route,
  Radio,
  Siren,
  Eye,
  MapPinOff,
  Activity,
  Bell,
  BellRing,
  CircleDot
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { BottomNav } from "@/components/bottom-nav"
import { staggerContainer, staggerItem, cardPress } from "@/lib/animations"
import { useToast } from "@/hooks/use-toast"

// Food & Drinks Menu
const foodMenu = [
  { id: "1", name: "Hot Dog Premium", price: 8, category: "food", image: "🌭" },
  { id: "2", name: "Burger ESS", price: 12, category: "food", image: "🍔" },
  { id: "3", name: "Pizza Slice", price: 7, category: "food", image: "🍕" },
  { id: "4", name: "Popcorn XL", price: 5, category: "food", image: "🍿" },
  { id: "5", name: "Nachos", price: 6, category: "food", image: "🧀" },
  { id: "6", name: "Coca-Cola", price: 4, category: "drink", image: "🥤" },
  { id: "7", name: "Eau Minerale", price: 2, category: "drink", image: "💧" },
  { id: "8", name: "Café Espresso", price: 3, category: "drink", image: "☕" },
  { id: "9", name: "Thé à la Menthe", price: 3, category: "drink", image: "🍵" },
]

// Fan Shop Products
const shopProducts = [
  { id: "1", name: "Maillot Home 24/25", price: 129, image: "👕", badge: "NEW" },
  { id: "2", name: "Écharpe ESS", price: 35, image: "🧣", badge: null },
  { id: "3", name: "Casquette ESS", price: 29, image: "🧢", badge: null },
  { id: "4", name: "Drapeau Géant", price: 45, image: "🚩", badge: "BEST" },
  { id: "5", name: "Ballon Officiel", price: 59, image: "⚽", badge: null },
  { id: "6", name: "Pack Fan Ultime", price: 199, image: "🎁", badge: "PROMO" },
]

// Parking Zones
const parkingZones = [
  { id: "A", name: "Zone A - VIP", spots: 12, total: 50, price: 15, distance: "50m" },
  { id: "B", name: "Zone B - Premium", spots: 28, total: 100, price: 10, distance: "120m" },
  { id: "C", name: "Zone C - Standard", spots: 85, total: 200, price: 5, distance: "250m" },
  { id: "D", name: "Zone D - Économique", spots: 150, total: 300, price: 3, distance: "400m" },
]

const services = [
  { id: "security", icon: ShieldAlert, label: "Sécurité+", status: "Activé", wait: null },
  { id: "abonnement", icon: Ticket, label: "Mon Abonnement", status: "Actif", wait: null },
  { id: "food", icon: UtensilsCrossed, label: "Food & Drinks", status: "Open", wait: "5 min" },
  { id: "shop", icon: ShoppingBag, label: "Fan Shop", status: "Open", wait: "2 min" },
  { id: "parking", icon: Car, label: "Parking", status: "85% Full", wait: null },
  { id: "audio", icon: Volume2, label: "Live Audio", status: "Available", wait: null },
]

// Security zones for heatmap
const securityZones = [
  { id: "1", name: "Gate A - Principale", level: "high", users: 245, coords: { x: 50, y: 20 } },
  { id: "2", name: "Gate B - Sud", level: "medium", users: 89, coords: { x: 80, y: 50 } },
  { id: "3", name: "Gate C - Nord", level: "high", users: 178, coords: { x: 20, y: 50 } },
  { id: "4", name: "Parking Principal", level: "high", users: 156, coords: { x: 50, y: 85 } },
  { id: "5", name: "Av. Mohamed Karoui", level: "medium", users: 67, coords: { x: 15, y: 30 } },
  { id: "6", name: "Route Ceinture", level: "low", users: 12, coords: { x: 85, y: 75 } },
  { id: "7", name: "Zone Commerciale", level: "high", users: 203, coords: { x: 35, y: 60 } },
  { id: "8", name: "Station Metro", level: "high", users: 312, coords: { x: 60, y: 40 } },
]

// Safe routes
const safeRoutes = [
  { id: "1", from: "Stade", to: "Station Metro", distance: "450m", users: 89, safety: "high" },
  { id: "2", from: "Stade", to: "Parking Principal", distance: "200m", users: 156, safety: "high" },
  { id: "3", from: "Stade", to: "Zone Commerciale", distance: "300m", users: 67, safety: "medium" },
  { id: "4", from: "Stade", to: "Av. Bourguiba", distance: "600m", users: 34, safety: "medium" },
]

// Subscription management options
const abonnementOptions = [
  { 
    id: "transfer", 
    icon: Send, 
    title: "Transférer à un ami", 
    desc: "Céder votre place pour un match",
    color: "bg-blue-500/20",
    iconColor: "text-blue-400"
  },
  { 
    id: "qrcode", 
    icon: QrCode, 
    title: "Mon QR Code", 
    desc: "Afficher votre code d'accès",
    color: "bg-green-500/20",
    iconColor: "text-green-400"
  },
  { 
    id: "renew", 
    icon: RefreshCw, 
    title: "Renouvellement", 
    desc: "Renouveler mon abonnement",
    color: "bg-purple-500/20",
    iconColor: "text-purple-400"
  },
  { 
    id: "lost", 
    icon: FileWarning, 
    title: "Déclaration de perte", 
    desc: "Signaler carte perdue/volée",
    color: "bg-amber-500/20",
    iconColor: "text-amber-400"
  },
  { 
    id: "change-seat", 
    icon: ArrowLeftRight, 
    title: "Changer de place", 
    desc: "Demander un changement de siège",
    color: "bg-cyan-500/20",
    iconColor: "text-cyan-400"
  },
  { 
    id: "history", 
    icon: History, 
    title: "Historique", 
    desc: "Voir mes matchs et transferts",
    color: "bg-slate-500/20",
    iconColor: "text-slate-400"
  },
]

// Mock subscription data
const mySubscription = {
  type: "Abonnement Saison 2025-2026",
  seat: "Tribune Est - Rang 12 - Siège 45",
  status: "Actif",
  validUntil: "30 Juin 2026",
  matchesRemaining: 14,
  cardNumber: "ESS-2025-045892",
}

const nearbySpots = [
  { id: "1", name: "Gate A - Food Court", distance: "50m", icon: Coffee },
  { id: "2", name: "VIP Entrance", distance: "120m", icon: Star },
  { id: "3", name: "Restrooms Block C", distance: "30m", icon: MapPin },
]

export default function StadiumPage() {
  const { toast } = useToast()
  
  // Active modal
  const [activeModal, setActiveModal] = useState<"food" | "shop" | "parking" | "abonnement" | "security" | null>(null)
  
  // Food ordering state
  const [foodCart, setFoodCart] = useState<{[key: string]: number}>({})
  const [seatNumber, setSeatNumber] = useState("Tribune Est - Rang 12 - Siège 45")
  const [foodOrderState, setFoodOrderState] = useState<"idle" | "ordering" | "confirmed">("idle")
  const [foodCategory, setFoodCategory] = useState<"all" | "food" | "drink">("all")
  
  // Shop state
  const [shopCart, setShopCart] = useState<{[key: string]: number}>({})
  const [shopOrderState, setShopOrderState] = useState<"idle" | "ordering" | "confirmed">("idle")
  
  // Parking state
  const [selectedZone, setSelectedZone] = useState<string | null>(null)
  const [parkingState, setParkingState] = useState<"idle" | "reserving" | "confirmed">("idle")
  const [reservedZone, setReservedZone] = useState<string | null>(null)
  
  // Abonnement state
  const [abonnementView, setAbonnementView] = useState<"main" | "transfer" | "qrcode" | "renew" | "lost" | "change-seat" | "history">("main")
  const [transferEmail, setTransferEmail] = useState("")
  const [transferMatch, setTransferMatch] = useState("")
  const [actionState, setActionState] = useState<"idle" | "processing" | "done">("idle")
  
  // Security state
  const [securityView, setSecurityView] = useState<"main" | "map" | "sos" | "settings">("main")
  const [voiceActivated, setVoiceActivated] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const [nearbyAlerts, setNearbyAlerts] = useState(true)
  const [sosTriggered, setSosTriggered] = useState(false)
  const [selectedRoute, setSelectedRoute] = useState<string | null>(null)
  const [sosCode, setSosCode] = useState("AIDE AIDE AIDE")

  // Food cart functions
  const addToFoodCart = (id: string) => {
    setFoodCart(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }))
  }
  
  const removeFromFoodCart = (id: string) => {
    setFoodCart(prev => {
      const newCart = { ...prev }
      if (newCart[id] > 1) {
        newCart[id]--
      } else {
        delete newCart[id]
      }
      return newCart
    })
  }

  const getFoodTotal = () => {
    return Object.entries(foodCart).reduce((total, [id, qty]) => {
      const item = foodMenu.find(f => f.id === id)
      return total + (item?.price || 0) * qty
    }, 0)
  }

  const handleFoodOrder = () => {
    setFoodOrderState("ordering")
    setTimeout(() => {
      setFoodOrderState("confirmed")
      setTimeout(() => {
        setActiveModal(null)
        setFoodCart({})
        setFoodOrderState("idle")
        toast({
          title: "Commande confirmée! 🎉",
          description: "Votre commande arrive dans ~10 min à votre siège",
        })
      }, 2000)
    }, 1500)
  }

  // Shop cart functions
  const addToShopCart = (id: string) => {
    setShopCart(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }))
  }

  const getShopTotal = () => {
    return Object.entries(shopCart).reduce((total, [id, qty]) => {
      const item = shopProducts.find(p => p.id === id)
      return total + (item?.price || 0) * qty
    }, 0)
  }

  const handleShopOrder = () => {
    setShopOrderState("ordering")
    setTimeout(() => {
      setShopOrderState("confirmed")
      setTimeout(() => {
        setActiveModal(null)
        setShopCart({})
        setShopOrderState("idle")
        toast({
          title: "Achat confirmé! 🛍️",
          description: "Récupérez votre commande au stand Fan Shop - Gate A",
        })
      }, 2000)
    }, 1500)
  }

  // Parking functions
  const handleParkingReserve = () => {
    if (!selectedZone) return
    setParkingState("reserving")
    setTimeout(() => {
      setParkingState("confirmed")
      setReservedZone(selectedZone)
      setTimeout(() => {
        setActiveModal(null)
        setParkingState("idle")
        toast({
          title: "Place réservée! 🚗",
          description: `Zone ${selectedZone} - Suivez les panneaux`,
        })
      }, 2000)
    }, 1500)
  }

  const handleServiceClick = (serviceId: string) => {
    if (serviceId === "food" || serviceId === "shop" || serviceId === "parking" || serviceId === "abonnement" || serviceId === "security") {
      setActiveModal(serviceId)
      if (serviceId === "abonnement") {
        setAbonnementView("main")
      }
      if (serviceId === "security") {
        setSecurityView("main")
      }
    } else if (serviceId === "audio") {
      toast({
        title: "Audio Live activé 🎙️",
        description: "Commentaire en direct activé",
      })
    }
  }

  // Security functions
  const handleTriggerSOS = () => {
    setSosTriggered(true)
    // Simulate alerting nearby users and police
    setTimeout(() => {
      toast({
        title: "🚨 ALERTE SOS ENVOYÉE",
        description: "Police contactée • 15 personnes alertées à proximité",
      })
    }, 500)
  }

  const handleCallPolice = () => {
    // In a real app, this would initiate a phone call
    window.location.href = "tel:197"
  }

  const toggleVoiceActivation = () => {
    if (!voiceActivated) {
      setVoiceActivated(true)
      setIsListening(true)
      toast({
        title: "🎤 Détection vocale activée",
        description: `Dites "${sosCode}" pour déclencher l'alerte`,
      })
    } else {
      setVoiceActivated(false)
      setIsListening(false)
      toast({
        title: "Détection vocale désactivée",
        description: "La détection par code vocal est désactivée",
      })
    }
  }

  const handleAbonnementAction = (actionId: string) => {
    setAbonnementView(actionId as any)
  }

  const handleTransferSubmit = () => {
    if (!transferEmail || !transferMatch) return
    setActionState("processing")
    setTimeout(() => {
      setActionState("done")
      setTimeout(() => {
        setAbonnementView("main")
        setTransferEmail("")
        setTransferMatch("")
        setActionState("idle")
        toast({
          title: "Transfert effectué! 🎫",
          description: `Place transférée à ${transferEmail}`,
        })
      }, 1500)
    }, 1500)
  }

  const handleLostDeclaration = () => {
    setActionState("processing")
    setTimeout(() => {
      setActionState("done")
      setTimeout(() => {
        setAbonnementView("main")
        setActionState("idle")
        toast({
          title: "Déclaration enregistrée ⚠️",
          description: "Une nouvelle carte sera émise sous 48h",
        })
      }, 1500)
    }, 1500)
  }

  const handleRenewalRequest = () => {
    setActionState("processing")
    setTimeout(() => {
      setActionState("done")
      setTimeout(() => {
        setAbonnementView("main")
        setActionState("idle")
        toast({
          title: "Demande envoyée! 📧",
          description: "Vous recevrez un email avec les instructions",
        })
      }, 1500)
    }, 1500)
  }

  const handleSeatChangeRequest = () => {
    setActionState("processing")
    setTimeout(() => {
      setActionState("done")
      setTimeout(() => {
        setAbonnementView("main")
        setActionState("idle")
        toast({
          title: "Demande enregistrée! 💺",
          description: "Nous vous contacterons sous 72h",
        })
      }, 1500)
    }, 1500)
  }

  const filteredFood = foodCategory === "all" 
    ? foodMenu 
    : foodMenu.filter(item => item.category === foodCategory)
  return (
    <div className="min-h-screen bg-background pb-24 relative overflow-x-hidden">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C1070A] stadium-red-icon">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-sm font-bold text-white">Stadium Mode</h1>
              <p className="text-[10px] text-muted-foreground">Stade Olympique de Sousse</p>
            </div>
          </div>
          <span className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-green-500/20 text-[10px] font-bold text-green-400">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            Active
          </span>
        </div>
      </header>

      <motion.div 
        className="p-4 space-y-6"
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
        {/* Welcome Card */}
        <motion.div variants={staggerItem}>
          <div className="premium-card rounded-xl p-6 text-center">
            <div className="flex h-14 w-14 mx-auto items-center justify-center rounded-2xl bg-green-500/20 mb-4">
              <MapPin className="h-7 w-7 text-green-400" />
            </div>
            <h2 className="text-lg font-bold text-foreground mb-2">Welcome to the Stadium!</h2>
            <p className="text-sm text-muted-foreground">
              Stadium Mode activated. Enjoy enhanced features during your visit.
            </p>
          </div>
        </motion.div>

        {/* Live Match Widget */}
        <motion.div variants={staggerItem}>
          <div className="premium-card rounded-xl p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-[#C1070A]/20">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C1070A] animate-pulse-live" />
                <span className="text-[10px] font-bold text-[#C1070A]">LIVE</span>
              </div>
              <span className="text-[10px] text-muted-foreground">67' min</span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex flex-col items-center gap-2 flex-1">
                <div className="relative h-12 w-12 rounded-xl overflow-hidden bg-white">
                  <Image 
                    src="https://upload.wikimedia.org/wikipedia/fr/thumb/5/52/Blason_%C3%A9toile_du_sahel.svg/1280px-Blason_%C3%A9toile_du_sahel.svg.png"
                    alt="ESS Logo"
                    fill
                    className="object-contain p-1.5"
                  />
                </div>
                <span className="text-xs font-semibold text-white">ESS</span>
              </div>

              <div className="flex flex-col items-center gap-1 px-6">
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-white">2</span>
                  <span className="text-lg text-white/30">-</span>
                  <span className="text-2xl font-bold text-white">1</span>
                </div>
              </div>

              <div className="flex flex-col items-center gap-2 flex-1">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-muted">
                  <span className="text-sm font-bold text-white">CA</span>
                </div>
                <span className="text-xs font-semibold text-white">CA</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Quick Services */}
        <motion.div variants={staggerItem}>
          <h2 className="text-lg font-bold text-foreground mb-3">Services</h2>
          <div className="grid grid-cols-2 gap-3">
            {services.map((service) => {
              const Icon = service.icon
              const isReserved = service.id === "parking" && reservedZone
              return (
                <motion.button
                  key={service.id}
                  variants={cardPress}
                  whileTap="tap"
                  onClick={() => handleServiceClick(service.id)}
                  className="premium-card rounded-xl p-4 text-left w-full"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                      isReserved ? 'bg-green-500/20' : 'bg-muted'
                    }`}>
                      <Icon className={`h-5 w-5 ${isReserved ? 'text-green-400' : 'text-foreground/70'}`} />
                    </div>
                    <span className={`text-[10px] ${isReserved ? 'text-green-400' : 'text-green-400'}`}>
                      {isReserved ? `Zone ${reservedZone}` : service.status}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-white">{service.label}</p>
                  {service.wait && !isReserved && (
                    <p className="text-[10px] text-muted-foreground mt-1">Wait: {service.wait}</p>
                  )}
                  {isReserved && (
                    <p className="text-[10px] text-green-400 mt-1">✓ Réservé</p>
                  )}
                  <div className="flex items-center gap-1 mt-2 text-[10px] text-[#C1070A]">
                    <span>Ouvrir</span>
                    <ChevronRight className="h-3 w-3" />
                  </div>
                </motion.button>
              )
            })}
          </div>
        </motion.div>

        {/* Stadium Atmosphere */}
        <motion.div variants={staggerItem}>
          <div className="premium-card rounded-xl p-4">
            <h3 className="text-sm font-semibold text-foreground mb-3">Stadium Atmosphere</h3>
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-foreground/60">Noise Level</span>
                  <span className="text-xs font-bold text-[#C1070A]">92 dB</span>
                </div>
                <Progress value={85} className="h-2 bg-muted" />
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-foreground/60">Fan Engagement</span>
                  <span className="text-xs font-bold text-green-400">High</span>
                </div>
                <Progress value={90} className="h-2 bg-muted" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Nearby Spots */}
        <motion.div variants={staggerItem}>
          <h2 className="text-lg font-bold text-foreground mb-3">Nearby</h2>
          <div className="space-y-2">
            {nearbySpots.map((spot) => {
              const Icon = spot.icon
              return (
                <motion.div
                  key={spot.id}
                  variants={cardPress}
                  whileTap="tap"
                  className="premium-card rounded-xl p-3 flex items-center gap-3"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                    <Icon className="h-5 w-5 text-foreground/70" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-white">{spot.name}</p>
                  </div>
                  <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                    <Navigation className="h-3 w-3" />
                    <span>{spot.distance}</span>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* WiFi & Connectivity */}
        <motion.div variants={staggerItem}>
          <div className="premium-card rounded-xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/20">
                <Wifi className="h-5 w-5 text-blue-400" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">Stadium WiFi</p>
                <p className="text-[10px] text-muted-foreground">ESS_Stadium_5G</p>
              </div>
            </div>
            <Button 
              variant="outline" 
              size="sm"
              className="rounded-lg bg-muted border-border text-foreground text-xs"
            >
              Connect
            </Button>
          </div>
        </motion.div>

        {/* Emergency Info */}
        <motion.div variants={staggerItem}>
          <div className="premium-card rounded-xl p-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/20">
              <AlertCircle className="h-5 w-5 text-amber-400" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-white">Emergency Services</p>
              <p className="text-[10px] text-muted-foreground">First Aid: Gate B • Security: All Gates</p>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Food & Drinks Modal */}
      <AnimatePresence>
        {activeModal === "food" && (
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
              className="absolute inset-x-0 bottom-0 top-0 bg-card overflow-hidden flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-border">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C1070A] stadium-red-icon">
                    <UtensilsCrossed className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-white">Food & Drinks</h2>
                    <p className="text-xs text-muted-foreground">Livraison à votre siège</p>
                  </div>
                </div>
                <button
                  onClick={() => setActiveModal(null)}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-muted"
                >
                  <X className="h-5 w-5 text-white" />
                </button>
              </div>

              {/* Seat Info */}
              <div className="px-4 py-3 bg-[#C1070A]/10 border-b border-border">
                <div className="flex items-center gap-2">
                  <Armchair className="h-4 w-4 text-[#C1070A]" />
                  <span className="text-xs text-foreground/70">Livraison à:</span>
                  <span className="text-xs font-bold text-white">{seatNumber}</span>
                </div>
              </div>

              {/* Category Filter */}
              <div className="flex gap-2 p-4 border-b border-border">
                {[
                  { id: "all", label: "Tout" },
                  { id: "food", label: "🍔 Nourriture" },
                  { id: "drink", label: "🥤 Boissons" },
                ].map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setFoodCategory(cat.id as any)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                      foodCategory === cat.id
                        ? 'bg-[#C1070A] text-white'
                        : 'bg-muted text-foreground/60'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* Menu Items */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {filteredFood.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-4 p-3 rounded-xl bg-muted"
                  >
                    <span className="text-3xl">{item.image}</span>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-white">{item.name}</p>
                      <p className="text-sm font-bold text-[#C1070A]">{item.price} DNT</p>
                    </div>
                    <div className="flex items-center gap-2">
                      {foodCart[item.id] ? (
                        <>
                          <button
                            onClick={() => removeFromFoodCart(item.id)}
                            className="flex h-8 w-8 items-center justify-center rounded-full bg-muted"
                          >
                            <Minus className="h-4 w-4 text-white" />
                          </button>
                          <span className="w-6 text-center text-sm font-bold text-white">
                            {foodCart[item.id]}
                          </span>
                          <button
                            onClick={() => addToFoodCart(item.id)}
                            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#C1070A] stadium-red-icon"
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        </>
                      ) : (
                        <button
                          onClick={() => addToFoodCart(item.id)}
                          className="flex h-8 w-8 items-center justify-center rounded-full bg-[#C1070A] stadium-red-icon"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Footer */}
              {Object.keys(foodCart).length > 0 && (
                <div className="p-4 border-t border-border bg-card">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <span className="text-xs text-muted-foreground">Total</span>
                      <p className="text-xl font-bold text-white">{getFoodTotal()} DNT</p>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span>~10 min</span>
                    </div>
                  </div>
                  <button
                    onClick={handleFoodOrder}
                    disabled={foodOrderState !== "idle"}
                    className="w-full py-4 rounded-xl font-bold text-foreground transition-all bg-gradient-to-r from-[#C1070A] to-[#951013] disabled:opacity-50"
                  >
                    {foodOrderState === "idle" && "Commander maintenant"}
                    {foodOrderState === "ordering" && (
                      <span className="flex items-center justify-center gap-2">
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Traitement...
                      </span>
                    )}
                    {foodOrderState === "confirmed" && (
                      <span className="flex items-center justify-center gap-2">
                        <Check className="h-5 w-5" />
                        Commande confirmée!
                      </span>
                    )}
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fan Shop Modal */}
      <AnimatePresence>
        {activeModal === "shop" && (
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
              className="absolute inset-x-0 bottom-0 top-0 bg-card overflow-hidden flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-border">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C1070A] stadium-red-icon">
                    <ShoppingBag className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-white">Fan Shop</h2>
                    <p className="text-xs text-muted-foreground">Merchandise officiel ESS</p>
                  </div>
                </div>
                <button
                  onClick={() => setActiveModal(null)}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-muted"
                >
                  <X className="h-5 w-5 text-white" />
                </button>
              </div>

              {/* Pickup Info */}
              <div className="px-4 py-3 bg-green-500/10 border-b border-border">
                <div className="flex items-center gap-2">
                  <MapPinned className="h-4 w-4 text-green-400" />
                  <span className="text-xs text-foreground/70">Retrait au:</span>
                  <span className="text-xs font-bold text-white">Stand Fan Shop - Gate A</span>
                </div>
              </div>

              {/* Products Grid */}
              <div className="flex-1 overflow-y-auto p-4">
                <div className="grid grid-cols-2 gap-3">
                  {shopProducts.map((product) => (
                    <div
                      key={product.id}
                      className="p-4 rounded-xl bg-muted relative"
                    >
                      {product.badge && (
                        <span className={`absolute top-2 right-2 px-2 py-0.5 rounded-md text-[10px] font-bold ${
                          product.badge === "NEW" ? 'bg-[#C1070A] text-white' :
                          product.badge === "PROMO" ? 'bg-green-500 text-white' :
                          'bg-amber-500 text-black'
                        }`}>
                          {product.badge}
                        </span>
                      )}
                      <div className="text-4xl text-center mb-3">{product.image}</div>
                      <p className="text-xs font-semibold text-foreground text-center mb-1">{product.name}</p>
                      <p className="text-sm font-bold text-[#C1070A] text-center mb-3">{product.price} DNT</p>
                      <button
                        onClick={() => addToShopCart(product.id)}
                        className={`w-full py-2 rounded-lg text-xs font-semibold transition-all ${
                          shopCart[product.id]
                            ? 'bg-green-500/20 text-green-400'
                            : 'bg-[#C1070A] text-white'
                        }`}
                      >
                        {shopCart[product.id] ? (
                          <span className="flex items-center justify-center gap-1">
                            <Check className="h-3 w-3" />
                            Ajouté ({shopCart[product.id]})
                          </span>
                        ) : (
                          "Ajouter"
                        )}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Order Footer */}
              {Object.keys(shopCart).length > 0 && (
                <div className="p-4 border-t border-border bg-card">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <span className="text-xs text-muted-foreground">Total</span>
                      <p className="text-xl font-bold text-white">{getShopTotal()} DNT</p>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {Object.values(shopCart).reduce((a, b) => a + b, 0)} article(s)
                    </span>
                  </div>
                  <button
                    onClick={handleShopOrder}
                    disabled={shopOrderState !== "idle"}
                    className="w-full py-4 rounded-xl font-bold text-foreground transition-all bg-gradient-to-r from-[#C1070A] to-[#951013] disabled:opacity-50"
                  >
                    {shopOrderState === "idle" && "Confirmer l'achat"}
                    {shopOrderState === "ordering" && (
                      <span className="flex items-center justify-center gap-2">
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Traitement...
                      </span>
                    )}
                    {shopOrderState === "confirmed" && (
                      <span className="flex items-center justify-center gap-2">
                        <Check className="h-5 w-5" />
                        Achat confirmé!
                      </span>
                    )}
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Parking Modal */}
      <AnimatePresence>
        {activeModal === "parking" && (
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
              className="absolute inset-x-0 bottom-0 top-0 bg-card overflow-hidden flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-border">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C1070A] stadium-red-icon">
                    <Car className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-white">Parking</h2>
                    <p className="text-xs text-muted-foreground">Réservez votre place</p>
                  </div>
                </div>
                <button
                  onClick={() => setActiveModal(null)}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-muted"
                >
                  <X className="h-5 w-5 text-white" />
                </button>
              </div>

              {/* Reserved Banner */}
              {reservedZone && (
                <div className="px-4 py-3 bg-green-500/10 border-b border-border">
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-green-400" />
                    <span className="text-xs font-bold text-green-400">
                      Place réservée en Zone {reservedZone}
                    </span>
                  </div>
                </div>
              )}

              {/* Parking Stats */}
              <div className="p-4 border-b border-border">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs text-muted-foreground">Places disponibles</span>
                    <p className="text-2xl font-bold text-white">
                      {parkingZones.reduce((a, z) => a + z.spots, 0)}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-muted-foreground">Capacité totale</span>
                    <p className="text-lg font-semibold text-foreground/60">
                      {parkingZones.reduce((a, z) => a + z.total, 0)}
                    </p>
                  </div>
                </div>
                <Progress 
                  value={100 - (parkingZones.reduce((a, z) => a + z.spots, 0) / parkingZones.reduce((a, z) => a + z.total, 0) * 100)} 
                  className="h-2 mt-3 bg-muted" 
                />
              </div>

              {/* Parking Zones */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {parkingZones.map((zone) => {
                  const isReserved = reservedZone === zone.id
                  const isSelected = selectedZone === zone.id
                  const fillPercent = ((zone.total - zone.spots) / zone.total) * 100
                  
                  return (
                    <button
                      key={zone.id}
                      onClick={() => !isReserved && setSelectedZone(zone.id)}
                      disabled={isReserved}
                      className={`w-full p-4 rounded-xl text-left transition-all ${
                        isReserved ? 'bg-green-500/10 border-2 border-green-500/30' :
                        isSelected ? 'bg-[#C1070A]/10 border-2 border-[#C1070A]' :
                        'bg-muted border-2 border-transparent'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className={`flex h-10 w-10 items-center justify-center rounded-lg font-bold text-lg ${
                            isReserved ? 'bg-green-500/20 text-green-400' :
                            isSelected ? 'bg-[#C1070A] text-white' :
                            'bg-muted text-white'
                          }`}>
                            {zone.id}
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-white">{zone.name}</p>
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                              <Navigation className="h-3 w-3" />
                              <span>{zone.distance}</span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          {isReserved ? (
                            <span className="text-sm font-bold text-green-400">Réservé</span>
                          ) : (
                            <>
                              <p className="text-sm font-bold text-white">{zone.price} DNT</p>
                              <p className={`text-xs ${zone.spots < 20 ? 'text-amber-400' : 'text-green-400'}`}>
                                {zone.spots} places
                              </p>
                            </>
                          )}
                        </div>
                      </div>
                      <Progress value={fillPercent} className="h-1.5 bg-muted" />
                    </button>
                  )
                })}
              </div>

              {/* Reserve Footer */}
              {selectedZone && !reservedZone && (
                <div className="p-4 border-t border-border bg-card">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <span className="text-xs text-muted-foreground">Zone sélectionnée</span>
                      <p className="text-lg font-bold text-white">
                        Zone {selectedZone} - {parkingZones.find(z => z.id === selectedZone)?.price} DNT
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={handleParkingReserve}
                    disabled={parkingState !== "idle"}
                    className="w-full py-4 rounded-xl font-bold text-foreground transition-all bg-gradient-to-r from-[#C1070A] to-[#951013] disabled:opacity-50"
                  >
                    {parkingState === "idle" && "Réserver cette place"}
                    {parkingState === "reserving" && (
                      <span className="flex items-center justify-center gap-2">
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Réservation...
                      </span>
                    )}
                    {parkingState === "confirmed" && (
                      <span className="flex items-center justify-center gap-2">
                        <Check className="h-5 w-5" />
                        Place réservée!
                      </span>
                    )}
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Abonnement Management Modal */}
      <AnimatePresence>
        {activeModal === "abonnement" && (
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
              className="absolute inset-x-0 bottom-0 top-0 bg-card overflow-hidden flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-border">
                <div className="flex items-center gap-3">
                  {abonnementView !== "main" && (
                    <button
                      onClick={() => setAbonnementView("main")}
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-muted mr-1"
                    >
                      <ChevronRight className="h-5 w-5 text-white rotate-180" />
                    </button>
                  )}
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C1070A] stadium-red-icon">
                    <Ticket className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-white">Mon Abonnement</h2>
                    <p className="text-xs text-muted-foreground">Gérer votre abonnement</p>
                  </div>
                </div>
                <button
                  onClick={() => setActiveModal(null)}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-muted"
                >
                  <X className="h-5 w-5 text-white" />
                </button>
              </div>

              {/* Main View */}
              {abonnementView === "main" && (
                <div className="flex-1 overflow-y-auto">
                  {/* Subscription Card */}
                  <div className="p-4">
                    <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#C1070A] to-[#7a0508] p-5">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
                      <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
                      
                      <div className="relative z-10">
                        <div className="flex items-center justify-between mb-4">
                          <span className="px-3 py-1 rounded-full bg-white/20 text-xs font-bold text-white">
                            {mySubscription.status}
                          </span>
                          <Shield className="h-6 w-6 text-white/60" />
                        </div>
                        
                        <h3 className="text-lg font-bold text-white mb-1">{mySubscription.type}</h3>
                        <p className="text-sm text-white/80 mb-4">{mySubscription.seat}</p>
                        
                        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/20">
                          <div>
                            <p className="text-[10px] text-white/60 uppercase">Valide jusqu'au</p>
                            <p className="text-sm font-bold text-white">{mySubscription.validUntil}</p>
                          </div>
                          <div>
                            <p className="text-[10px] text-white/60 uppercase">Matchs restants</p>
                            <p className="text-sm font-bold text-white">{mySubscription.matchesRemaining}</p>
                          </div>
                        </div>
                        
                        <div className="mt-4 pt-4 border-t border-white/20">
                          <p className="text-[10px] text-white/60 uppercase">Numéro de carte</p>
                          <p className="text-sm font-mono text-white">{mySubscription.cardNumber}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Management Options */}
                  <div className="px-4 pb-4">
                    <h3 className="text-sm font-bold text-foreground mb-3">Gestion</h3>
                    <div className="grid grid-cols-2 gap-3">
                      {abonnementOptions.map((option) => {
                        const Icon = option.icon
                        return (
                          <button
                            key={option.id}
                            onClick={() => handleAbonnementAction(option.id)}
                            className="p-4 rounded-xl bg-muted text-left hover:bg-muted/80 transition-colors"
                          >
                            <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${option.color} mb-3`}>
                              <Icon className={`h-5 w-5 ${option.iconColor}`} />
                            </div>
                            <p className="text-sm font-semibold text-foreground">{option.title}</p>
                            <p className="text-[10px] text-muted-foreground mt-1">{option.desc}</p>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* Transfer View */}
              {abonnementView === "transfer" && (
                <div className="flex-1 overflow-y-auto p-4">
                  <div className="mb-6">
                    <div className="flex h-16 w-16 mx-auto items-center justify-center rounded-2xl bg-blue-500/20 mb-4">
                      <Send className="h-8 w-8 text-blue-400" />
                    </div>
                    <h3 className="text-lg font-bold text-foreground text-center mb-2">Transférer ma place</h3>
                    <p className="text-sm text-muted-foreground text-center">
                      Cédez votre place à un ami pour un match spécifique
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="text-xs font-semibold text-foreground mb-2 block">Email du destinataire</label>
                      <input
                        type="email"
                        value={transferEmail}
                        onChange={(e) => setTransferEmail(e.target.value)}
                        placeholder="ami@email.com"
                        className="w-full px-4 py-3 rounded-xl bg-muted text-foreground text-sm border border-border focus:border-[#C1070A] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-foreground mb-2 block">Match concerné</label>
                      <select
                        value={transferMatch}
                        onChange={(e) => setTransferMatch(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-muted text-foreground text-sm border border-border focus:border-[#C1070A] focus:outline-none"
                      >
                        <option value="">Sélectionner un match</option>
                        <option value="match1">ESS vs CA - 25 Jan 2026</option>
                        <option value="match2">ESS vs EST - 02 Fév 2026</option>
                        <option value="match3">ESS vs CSS - 15 Fév 2026</option>
                        <option value="match4">ESS vs USM - 28 Fév 2026</option>
                      </select>
                    </div>

                    <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
                      <div className="flex items-start gap-3">
                        <AlertCircle className="h-5 w-5 text-amber-400 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-semibold text-amber-400">Important</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            Le transfert est définitif pour ce match. Votre ami recevra un QR code par email.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6">
                    <button
                      onClick={handleTransferSubmit}
                      disabled={!transferEmail || !transferMatch || actionState !== "idle"}
                      className="w-full py-4 rounded-xl font-bold text-white transition-all bg-[#C1070A] disabled:opacity-50"
                    >
                      {actionState === "idle" && "Confirmer le transfert"}
                      {actionState === "processing" && (
                        <span className="flex items-center justify-center gap-2">
                          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Transfert en cours...
                        </span>
                      )}
                      {actionState === "done" && (
                        <span className="flex items-center justify-center gap-2">
                          <Check className="h-5 w-5" />
                          Transfert effectué!
                        </span>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {/* QR Code View */}
              {abonnementView === "qrcode" && (
                <div className="flex-1 overflow-y-auto p-4">
                  <div className="text-center">
                    <div className="inline-block p-6 rounded-2xl bg-white mb-6">
                      <div className="w-48 h-48 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyMSAyMSI+PHBhdGggZmlsbD0iIzAwMCIgZD0iTTAgMGg3djdIMHptMiAydjNoM1Yyem0xMi0yaDd2N2gtN3ptMiAydjNoM1Yzem0tMTYgMTJoN3Y3SDB6bTIgMnYzaDNWMTZ6bTEwLTF2MWgxdi0xem0xLTF2MWgxdi0xem0tMi0xdjFoMXYtMXptMCAxdjFoMXYtMXptMSAwdjFoMXYtMXptMC0xdjFoMXYtMXptMSAxdjFoMXYtMXptMSAwdjFoMXYtMXptMC0xdjFoMXYtMXptMSAxdjFoMXYtMXptMC0xdjFoMXYtMXptLTQgNXYxaDF2LTF6bTEgMHYxaDF2LTF6bTEgMHYxaDF2LTF6bTEgMHYxaDF2LTF6bS0zIDF2MWgxdi0xem0xIDB2MWgxdi0xem0xIDB2MWgxdi0xem0xIDB2MWgxdi0xem0tMi0zdjFoMXYtMXptMS0xdjFoMXYtMXptLTEtMXYxaDF2LTF6bTItMXYxaDF2LTF6bTEgMXYxaDF2LTF6bTEgMXYxaDF2LTF6bTAgMXYxaDF2LTF6Ii8+PC9zdmc+')] bg-contain" />
                    </div>
                    
                    <h3 className="text-lg font-bold text-foreground mb-2">Votre QR Code d'accès</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Présentez ce code à l'entrée du stade
                    </p>
                    
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-green-500/20">
                      <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                      <span className="text-sm font-semibold text-green-400">Valide pour le prochain match</span>
                    </div>

                    <div className="mt-6 p-4 rounded-xl bg-muted">
                      <p className="text-xs text-muted-foreground mb-1">Numéro de carte</p>
                      <p className="text-lg font-mono font-bold text-foreground">{mySubscription.cardNumber}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Renewal View */}
              {abonnementView === "renew" && (
                <div className="flex-1 overflow-y-auto p-4">
                  <div className="mb-6">
                    <div className="flex h-16 w-16 mx-auto items-center justify-center rounded-2xl bg-purple-500/20 mb-4">
                      <RefreshCw className="h-8 w-8 text-purple-400" />
                    </div>
                    <h3 className="text-lg font-bold text-foreground text-center mb-2">Renouvellement</h3>
                    <p className="text-sm text-muted-foreground text-center">
                      Demandez le renouvellement de votre abonnement
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-muted mb-4">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs text-muted-foreground">Abonnement actuel</span>
                      <span className="text-xs font-semibold text-green-400">{mySubscription.status}</span>
                    </div>
                    <p className="text-sm font-semibold text-foreground">{mySubscription.type}</p>
                    <p className="text-xs text-muted-foreground mt-1">Expire le {mySubscription.validUntil}</p>
                  </div>

                  <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/20 mb-6">
                    <div className="flex items-start gap-3">
                      <Calendar className="h-5 w-5 text-purple-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-semibold text-purple-400">Saison 2026-2027</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          Les renouvellements pour la prochaine saison ouvrent bientôt. Vous recevrez un email avec les instructions.
                        </p>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={handleRenewalRequest}
                    disabled={actionState !== "idle"}
                    className="w-full py-4 rounded-xl font-bold text-white transition-all bg-[#C1070A] disabled:opacity-50"
                  >
                    {actionState === "idle" && "Demander le renouvellement"}
                    {actionState === "processing" && (
                      <span className="flex items-center justify-center gap-2">
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Envoi...
                      </span>
                    )}
                    {actionState === "done" && (
                      <span className="flex items-center justify-center gap-2">
                        <Check className="h-5 w-5" />
                        Demande envoyée!
                      </span>
                    )}
                  </button>
                </div>
              )}

              {/* Lost Declaration View */}
              {abonnementView === "lost" && (
                <div className="flex-1 overflow-y-auto p-4">
                  <div className="mb-6">
                    <div className="flex h-16 w-16 mx-auto items-center justify-center rounded-2xl bg-amber-500/20 mb-4">
                      <FileWarning className="h-8 w-8 text-amber-400" />
                    </div>
                    <h3 className="text-lg font-bold text-foreground text-center mb-2">Déclaration de perte</h3>
                    <p className="text-sm text-muted-foreground text-center">
                      Signalez votre carte perdue ou volée
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 rounded-xl bg-muted">
                      <p className="text-xs text-muted-foreground mb-1">Carte concernée</p>
                      <p className="text-sm font-mono font-bold text-foreground">{mySubscription.cardNumber}</p>
                    </div>

                    <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
                      <div className="flex items-start gap-3">
                        <AlertCircle className="h-5 w-5 text-amber-400 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-semibold text-amber-400">Attention</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            Cette action désactivera immédiatement votre carte actuelle. Une nouvelle carte sera émise sous 48h.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-muted">
                      <h4 className="text-sm font-semibold text-foreground mb-2">Prochaines étapes</h4>
                      <ul className="space-y-2 text-xs text-muted-foreground">
                        <li className="flex items-center gap-2">
                          <span className="w-5 h-5 rounded-full bg-[#C1070A]/20 text-[#C1070A] flex items-center justify-center text-[10px] font-bold">1</span>
                          Votre carte sera désactivée immédiatement
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="w-5 h-5 rounded-full bg-[#C1070A]/20 text-[#C1070A] flex items-center justify-center text-[10px] font-bold">2</span>
                          Nouvelle carte émise sous 48h
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="w-5 h-5 rounded-full bg-[#C1070A]/20 text-[#C1070A] flex items-center justify-center text-[10px] font-bold">3</span>
                          Retrait au guichet avec pièce d'identité
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6">
                    <button
                      onClick={handleLostDeclaration}
                      disabled={actionState !== "idle"}
                      className="w-full py-4 rounded-xl font-bold text-white transition-all bg-amber-500 disabled:opacity-50"
                    >
                      {actionState === "idle" && "Déclarer la perte"}
                      {actionState === "processing" && (
                        <span className="flex items-center justify-center gap-2">
                          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Traitement...
                        </span>
                      )}
                      {actionState === "done" && (
                        <span className="flex items-center justify-center gap-2">
                          <Check className="h-5 w-5" />
                          Déclaration enregistrée!
                        </span>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {/* Change Seat View */}
              {abonnementView === "change-seat" && (
                <div className="flex-1 overflow-y-auto p-4">
                  <div className="mb-6">
                    <div className="flex h-16 w-16 mx-auto items-center justify-center rounded-2xl bg-cyan-500/20 mb-4">
                      <ArrowLeftRight className="h-8 w-8 text-cyan-400" />
                    </div>
                    <h3 className="text-lg font-bold text-foreground text-center mb-2">Changer de place</h3>
                    <p className="text-sm text-muted-foreground text-center">
                      Demandez un changement de siège
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 rounded-xl bg-muted">
                      <p className="text-xs text-muted-foreground mb-1">Place actuelle</p>
                      <p className="text-sm font-semibold text-foreground">{mySubscription.seat}</p>
                    </div>

                    <div className="p-4 rounded-xl bg-cyan-500/10 border border-cyan-500/20">
                      <div className="flex items-start gap-3">
                        <Armchair className="h-5 w-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-semibold text-cyan-400">Information</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            Les changements de place sont soumis à disponibilité. Notre équipe vous contactera avec les options disponibles.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-foreground mb-2 block">Préférence de zone</label>
                      <select className="w-full px-4 py-3 rounded-xl bg-muted text-foreground text-sm border border-border focus:border-[#C1070A] focus:outline-none">
                        <option value="">Sélectionner une zone</option>
                        <option value="est">Tribune Est</option>
                        <option value="ouest">Tribune Ouest</option>
                        <option value="nord">Tribune Nord</option>
                        <option value="sud">Tribune Sud (Virage)</option>
                        <option value="vip">Tribune VIP</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-foreground mb-2 block">Raison (optionnel)</label>
                      <textarea 
                        className="w-full px-4 py-3 rounded-xl bg-muted text-foreground text-sm border border-border focus:border-[#C1070A] focus:outline-none resize-none"
                        rows={3}
                        placeholder="Ex: Je souhaite être plus proche de mes amis..."
                      />
                    </div>
                  </div>

                  <div className="mt-6">
                    <button
                      onClick={handleSeatChangeRequest}
                      disabled={actionState !== "idle"}
                      className="w-full py-4 rounded-xl font-bold text-white transition-all bg-[#C1070A] disabled:opacity-50"
                    >
                      {actionState === "idle" && "Envoyer la demande"}
                      {actionState === "processing" && (
                        <span className="flex items-center justify-center gap-2">
                          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Envoi...
                        </span>
                      )}
                      {actionState === "done" && (
                        <span className="flex items-center justify-center gap-2">
                          <Check className="h-5 w-5" />
                          Demande envoyée!
                        </span>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {/* History View */}
              {abonnementView === "history" && (
                <div className="flex-1 overflow-y-auto p-4">
                  <div className="mb-4">
                    <h3 className="text-sm font-bold text-foreground mb-3">Historique des matchs</h3>
                    <div className="space-y-2">
                      {[
                        { date: "15 Jan 2026", match: "ESS 2 - 1 CA", status: "Présent" },
                        { date: "08 Jan 2026", match: "ESS 3 - 0 USM", status: "Présent" },
                        { date: "28 Déc 2025", match: "ESS 1 - 1 EST", status: "Transféré" },
                        { date: "20 Déc 2025", match: "ESS 4 - 2 CSS", status: "Présent" },
                        { date: "12 Déc 2025", match: "ESS 2 - 0 ASM", status: "Présent" },
                      ].map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-muted">
                          <div>
                            <p className="text-sm font-semibold text-foreground">{item.match}</p>
                            <p className="text-xs text-muted-foreground">{item.date}</p>
                          </div>
                          <span className={`px-2 py-1 rounded-md text-[10px] font-semibold ${
                            item.status === "Présent" ? "bg-green-500/20 text-green-400" :
                            "bg-blue-500/20 text-blue-400"
                          }`}>
                            {item.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-foreground mb-3">Historique des transferts</h3>
                    <div className="space-y-2">
                      {[
                        { date: "28 Déc 2025", match: "ESS vs EST", to: "ahmed@email.com" },
                      ].map((item, idx) => (
                        <div key={idx} className="p-3 rounded-xl bg-muted">
                          <div className="flex items-center justify-between mb-2">
                            <p className="text-sm font-semibold text-foreground">{item.match}</p>
                            <p className="text-xs text-muted-foreground">{item.date}</p>
                          </div>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Send className="h-3 w-3" />
                            <span>Transféré à {item.to}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Security Module Modal */}
      <AnimatePresence>
        {activeModal === "security" && (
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
              className="absolute inset-x-0 bottom-0 top-0 bg-card overflow-hidden flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-border">
                <div className="flex items-center gap-3">
                  {securityView !== "main" && (
                    <button
                      onClick={() => { setSecurityView("main"); setSosTriggered(false); }}
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-muted mr-1"
                    >
                      <ChevronRight className="h-5 w-5 text-white rotate-180" />
                    </button>
                  )}
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C1070A] stadium-red-icon">
                    <ShieldAlert className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-white">Sécurité+</h2>
                    <p className="text-xs text-muted-foreground">Votre sécurité, notre priorité</p>
                  </div>
                </div>
                <button
                  onClick={() => { setActiveModal(null); setSosTriggered(false); }}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-muted"
                >
                  <X className="h-5 w-5 text-white" />
                </button>
              </div>

              {/* Main Security View */}
              {securityView === "main" && (
                <div className="flex-1 overflow-y-auto">
                  {/* Status Banner */}
                  <div className="p-4">
                    <div className={`rounded-2xl p-4 ${voiceActivated ? 'bg-green-500/20 border border-green-500/30' : 'bg-muted'}`}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${voiceActivated ? 'bg-green-500' : 'bg-muted'}`}>
                            {voiceActivated ? (
                              <Mic className="h-6 w-6 text-white" />
                            ) : (
                              <MicOff className="h-6 w-6 text-foreground/60" />
                            )}
                          </div>
                          <div>
                            <p className="text-sm font-bold text-foreground">
                              {voiceActivated ? 'Protection Active' : 'Protection Inactive'}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {voiceActivated ? `Écoute: "${sosCode}"` : 'Activez la détection vocale'}
                            </p>
                          </div>
                        </div>
                        <button
                          onClick={toggleVoiceActivation}
                          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                            voiceActivated 
                              ? 'bg-green-500 text-white' 
                              : 'bg-[#C1070A] text-white'
                          }`}
                        >
                          {voiceActivated ? 'Actif' : 'Activer'}
                        </button>
                      </div>
                      
                      {voiceActivated && isListening && (
                        <div className="mt-4 flex items-center gap-2">
                          <div className="flex gap-1">
                            <span className="w-1 h-4 bg-green-400 rounded-full animate-pulse" style={{ animationDelay: '0ms' }} />
                            <span className="w-1 h-6 bg-green-400 rounded-full animate-pulse" style={{ animationDelay: '150ms' }} />
                            <span className="w-1 h-3 bg-green-400 rounded-full animate-pulse" style={{ animationDelay: '300ms' }} />
                            <span className="w-1 h-5 bg-green-400 rounded-full animate-pulse" style={{ animationDelay: '450ms' }} />
                            <span className="w-1 h-4 bg-green-400 rounded-full animate-pulse" style={{ animationDelay: '600ms' }} />
                          </div>
                          <span className="text-xs text-green-400">Écoute en cours...</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="px-4 pb-4">
                    <div className="grid grid-cols-2 gap-3">
                      {/* SOS Button */}
                      <button
                        onClick={() => setSecurityView("sos")}
                        className="col-span-2 p-5 rounded-2xl bg-gradient-to-r from-red-600 to-red-700 text-left relative overflow-hidden stadium-red-icon"
                      >
                        <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
                        <div className="relative z-10 flex items-center gap-4">
                          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20">
                            <Siren className="h-7 w-7" />
                          </div>
                          <div>
                            <p className="text-lg font-bold">SOS Urgence</p>
                            <p className="text-sm opacity-80">Alerter + Appeler Police</p>
                          </div>
                        </div>
                      </button>

                      {/* Heatmap */}
                      <button
                        onClick={() => setSecurityView("map")}
                        className="p-4 rounded-xl bg-muted text-left"
                      >
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/20 mb-3">
                          <Activity className="h-6 w-6 text-blue-400" />
                        </div>
                        <p className="text-sm font-bold text-foreground">Carte Sécurité</p>
                        <p className="text-[10px] text-muted-foreground mt-1">Zones & Trajets sûrs</p>
                      </button>

                      {/* Settings */}
                      <button
                        onClick={() => setSecurityView("settings")}
                        className="p-4 rounded-xl bg-muted text-left"
                      >
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/20 mb-3">
                          <Settings className="h-6 w-6 text-purple-400" />
                        </div>
                        <p className="text-sm font-bold text-foreground">Paramètres</p>
                        <p className="text-[10px] text-muted-foreground mt-1">Code vocal & alertes</p>
                      </button>
                    </div>
                  </div>

                  {/* Nearby Users */}
                  <div className="px-4 pb-4">
                    <div className="p-4 rounded-xl bg-muted">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <Users className="h-4 w-4 text-green-400" />
                          <span className="text-sm font-semibold text-foreground">Utilisateurs à proximité</span>
                        </div>
                        <span className="px-2 py-1 rounded-md bg-green-500/20 text-xs font-bold text-green-400">
                          127 actifs
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Ces personnes seront alertées en cas d'urgence si elles ont activé les notifications.
                      </p>
                      <div className="mt-3 flex items-center gap-2">
                        <div className="flex -space-x-2">
                          {[...Array(5)].map((_, i) => (
                            <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-[#C1070A] to-[#951013] border-2 border-card flex items-center justify-center">
                              <span className="text-[10px] font-bold text-white">{String.fromCharCode(65 + i)}</span>
                            </div>
                          ))}
                        </div>
                        <span className="text-xs text-muted-foreground">+122 autres</span>
                      </div>
                    </div>
                  </div>

                  {/* Safe Routes Preview */}
                  <div className="px-4 pb-4">
                    <h3 className="text-sm font-bold text-foreground mb-3">Trajets Recommandés</h3>
                    <div className="space-y-2">
                      {safeRoutes.slice(0, 2).map((route) => (
                        <div key={route.id} className="p-3 rounded-xl bg-muted flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                              route.safety === 'high' ? 'bg-green-500/20' : 'bg-amber-500/20'
                            }`}>
                              <Route className={`h-5 w-5 ${route.safety === 'high' ? 'text-green-400' : 'text-amber-400'}`} />
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-foreground">{route.to}</p>
                              <p className="text-xs text-muted-foreground">{route.distance} • {route.users} personnes</p>
                            </div>
                          </div>
                          <span className={`px-2 py-1 rounded-md text-[10px] font-bold ${
                            route.safety === 'high' 
                              ? 'bg-green-500/20 text-green-400' 
                              : 'bg-amber-500/20 text-amber-400'
                          }`}>
                            {route.safety === 'high' ? 'Sûr' : 'Moyen'}
                          </span>
                        </div>
                      ))}
                      <button 
                        onClick={() => setSecurityView("map")}
                        className="w-full py-3 rounded-xl border border-border text-center text-xs font-semibold text-muted-foreground"
                      >
                        Voir tous les trajets →
                      </button>
                    </div>
                  </div>

                  {/* Emergency Contact */}
                  <div className="px-4 pb-6">
                    <button
                      onClick={handleCallPolice}
                      className="w-full p-4 rounded-xl bg-muted flex items-center gap-4"
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600">
                        <Phone className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1 text-left">
                        <p className="text-sm font-bold text-foreground">Appeler la Police</p>
                        <p className="text-xs text-muted-foreground">Numéro d'urgence: 197</p>
                      </div>
                      <ChevronRight className="h-5 w-5 text-muted-foreground" />
                    </button>
                  </div>
                </div>
              )}

              {/* SOS View */}
              {securityView === "sos" && (
                <div className="flex-1 flex flex-col items-center justify-center p-6">
                  {!sosTriggered ? (
                    <>
                      <motion.div
                        animate={{ scale: [1, 1.05, 1] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className="mb-8"
                      >
                        <button
                          onClick={handleTriggerSOS}
                          className="w-48 h-48 rounded-full bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center shadow-2xl shadow-red-500/50 active:scale-95 transition-transform stadium-red-icon"
                        >
                          <div className="text-center">
                            <Siren className="h-16 w-16 mx-auto mb-2" />
                            <span className="text-2xl font-black">SOS</span>
                          </div>
                        </button>
                      </motion.div>
                      
                      <h3 className="text-xl font-bold text-foreground mb-2 text-center">
                        Appuyez pour alerter
                      </h3>
                      <p className="text-sm text-muted-foreground text-center mb-8 max-w-xs">
                        Cette action alertera les utilisateurs à proximité et contactera la police
                      </p>

                      <div className="w-full space-y-3">
                        <button
                          onClick={handleCallPolice}
                          className="w-full py-4 rounded-xl bg-blue-600 font-bold text-white flex items-center justify-center gap-3"
                        >
                          <Phone className="h-5 w-5" />
                          Appeler Police (197)
                        </button>
                      </div>
                    </>
                  ) : (
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="text-center"
                    >
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ repeat: Infinity, duration: 0.5 }}
                        className="w-32 h-32 rounded-full bg-red-500 flex items-center justify-center mx-auto mb-6 stadium-red-icon"
                      >
                        <BellRing className="h-16 w-16" />
                      </motion.div>
                      
                      <h3 className="text-2xl font-black text-red-500 mb-2">
                        🚨 ALERTE ENVOYÉE
                      </h3>
                      <p className="text-sm text-muted-foreground mb-6">
                        La police et les utilisateurs proches ont été alertés
                      </p>

                      <div className="space-y-4 text-left bg-muted p-4 rounded-xl">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                            <Check className="h-4 w-4 text-green-400" />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-foreground">Police contactée</p>
                            <p className="text-xs text-muted-foreground">Numéro 197 - En cours</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                            <Check className="h-4 w-4 text-green-400" />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-foreground">15 personnes alertées</p>
                            <p className="text-xs text-muted-foreground">Dans un rayon de 200m</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                            <Check className="h-4 w-4 text-green-400" />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-foreground">Position partagée</p>
                            <p className="text-xs text-muted-foreground">GPS: 35.8256° N, 10.5928° E</p>
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={handleCallPolice}
                        className="w-full mt-6 py-4 rounded-xl bg-blue-600 font-bold text-white flex items-center justify-center gap-3"
                      >
                        <Phone className="h-5 w-5" />
                        Appeler Police Maintenant
                      </button>

                      <button
                        onClick={() => { setSosTriggered(false); setSecurityView("main"); }}
                        className="w-full mt-3 py-3 rounded-xl border border-border text-sm font-semibold text-muted-foreground"
                      >
                        Annuler l'alerte (fausse alerte)
                      </button>
                    </motion.div>
                  )}
                </div>
              )}

              {/* Map View with Heatmap */}
              {securityView === "map" && (
                <div className="flex-1 overflow-y-auto">
                  {/* Map Area */}
                  <div className="relative h-72 bg-gradient-to-b from-slate-800 to-slate-900 overflow-hidden">
                    {/* Grid pattern */}
                    <div className="absolute inset-0 opacity-20">
                      <div className="absolute inset-0" style={{ 
                        backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
                        backgroundSize: '30px 30px'
                      }} />
                    </div>

                    {/* Stadium Icon */}
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                      <div className="w-16 h-16 rounded-2xl bg-[#C1070A] flex items-center justify-center shadow-lg shadow-[#C1070A]/50 stadium-red-icon">
                        <MapPin className="h-8 w-8" />
                      </div>
                      <p className="text-[10px] text-white font-bold text-center mt-1">Stade</p>
                    </div>

                    {/* Heatmap dots */}
                    {securityZones.map((zone) => (
                      <div
                        key={zone.id}
                        className="absolute"
                        style={{ left: `${zone.coords.x}%`, top: `${zone.coords.y}%`, transform: 'translate(-50%, -50%)' }}
                      >
                        <motion.div
                          animate={{ scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6] }}
                          transition={{ repeat: Infinity, duration: 2, delay: Math.random() }}
                          className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            zone.level === 'high' ? 'bg-green-500/60' :
                            zone.level === 'medium' ? 'bg-amber-500/60' :
                            'bg-red-500/60'
                          }`}
                        >
                          <div className={`w-3 h-3 rounded-full ${
                            zone.level === 'high' ? 'bg-green-400' :
                            zone.level === 'medium' ? 'bg-amber-400' :
                            'bg-red-400'
                          }`} />
                        </motion.div>
                      </div>
                    ))}

                    {/* Legend */}
                    <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-sm rounded-lg p-2 space-y-1">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-green-400" />
                        <span className="text-[10px] text-white">Très sûr</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-amber-400" />
                        <span className="text-[10px] text-white">Moyen</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-400" />
                        <span className="text-[10px] text-white">Peu fréquenté</span>
                      </div>
                    </div>

                    {/* Users count */}
                    <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm rounded-lg px-3 py-2 flex items-center gap-2">
                      <Users className="h-4 w-4 text-green-400" />
                      <span className="text-xs text-white font-bold">847 actifs</span>
                    </div>
                  </div>

                  {/* Zones List */}
                  <div className="p-4">
                    <h3 className="text-sm font-bold text-foreground mb-3">Zones de Sécurité</h3>
                    <div className="space-y-2">
                      {securityZones.map((zone) => (
                        <div key={zone.id} className="p-3 rounded-xl bg-muted flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                              zone.level === 'high' ? 'bg-green-500/20' :
                              zone.level === 'medium' ? 'bg-amber-500/20' :
                              'bg-red-500/20'
                            }`}>
                              <CircleDot className={`h-5 w-5 ${
                                zone.level === 'high' ? 'text-green-400' :
                                zone.level === 'medium' ? 'text-amber-400' :
                                'text-red-400'
                              }`} />
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-foreground">{zone.name}</p>
                              <p className="text-xs text-muted-foreground">{zone.users} personnes actives</p>
                            </div>
                          </div>
                          <span className={`px-2 py-1 rounded-md text-[10px] font-bold ${
                            zone.level === 'high' ? 'bg-green-500/20 text-green-400' :
                            zone.level === 'medium' ? 'bg-amber-500/20 text-amber-400' :
                            'bg-red-500/20 text-red-400'
                          }`}>
                            {zone.level === 'high' ? 'Sûr' : zone.level === 'medium' ? 'Moyen' : 'Risqué'}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Safe Routes */}
                  <div className="p-4 pt-0">
                    <h3 className="text-sm font-bold text-foreground mb-3">Trajets Sécurisés</h3>
                    <div className="space-y-2">
                      {safeRoutes.map((route) => (
                        <button
                          key={route.id}
                          onClick={() => setSelectedRoute(route.id)}
                          className={`w-full p-4 rounded-xl text-left transition-all ${
                            selectedRoute === route.id 
                              ? 'bg-[#C1070A]/20 border border-[#C1070A]' 
                              : 'bg-muted'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <Route className={`h-4 w-4 ${
                                route.safety === 'high' ? 'text-green-400' : 'text-amber-400'
                              }`} />
                              <span className="text-sm font-bold text-foreground">{route.from} → {route.to}</span>
                            </div>
                            <span className={`px-2 py-1 rounded-md text-[10px] font-bold ${
                              route.safety === 'high' 
                                ? 'bg-green-500/20 text-green-400' 
                                : 'bg-amber-500/20 text-amber-400'
                            }`}>
                              {route.safety === 'high' ? 'Recommandé' : 'Prudence'}
                            </span>
                          </div>
                          <div className="flex items-center gap-4 text-xs text-muted-foreground">
                            <span>{route.distance}</span>
                            <span>•</span>
                            <span>{route.users} personnes sur ce trajet</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Settings View */}
              {securityView === "settings" && (
                <div className="flex-1 overflow-y-auto p-4">
                  <div className="space-y-4">
                    {/* Voice Code */}
                    <div className="p-4 rounded-xl bg-muted">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-500/20">
                            <Mic className="h-5 w-5 text-purple-400" />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-foreground">Code Vocal SOS</p>
                            <p className="text-xs text-muted-foreground">Phrase de déclenchement</p>
                          </div>
                        </div>
                      </div>
                      <input
                        type="text"
                        value={sosCode}
                        onChange={(e) => setSosCode(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-background text-foreground text-sm border border-border focus:border-[#C1070A] focus:outline-none"
                        placeholder="Ex: AIDE AIDE AIDE"
                      />
                      <p className="text-[10px] text-muted-foreground mt-2">
                        💡 Choisissez une phrase que vous pouvez dire naturellement mais qui est unique
                      </p>
                    </div>

                    {/* Nearby Alerts Toggle */}
                    <div className="p-4 rounded-xl bg-muted">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/20">
                            <Bell className="h-5 w-5 text-amber-400" />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-foreground">Recevoir les alertes</p>
                            <p className="text-xs text-muted-foreground">Être notifié si quelqu'un près de vous a besoin d'aide</p>
                          </div>
                        </div>
                        <button
                          onClick={() => setNearbyAlerts(!nearbyAlerts)}
                          className={`w-12 h-7 rounded-full transition-colors relative ${
                            nearbyAlerts ? 'bg-green-500' : 'bg-muted'
                          }`}
                        >
                          <div className={`absolute top-1 w-5 h-5 rounded-full bg-white shadow transition-transform ${
                            nearbyAlerts ? 'translate-x-6' : 'translate-x-1'
                          }`} />
                        </button>
                      </div>
                    </div>

                    {/* Voice Activation Toggle */}
                    <div className="p-4 rounded-xl bg-muted">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                            voiceActivated ? 'bg-green-500/20' : 'bg-muted'
                          }`}>
                            {voiceActivated ? (
                              <Mic className="h-5 w-5 text-green-400" />
                            ) : (
                              <MicOff className="h-5 w-5 text-foreground/60" />
                            )}
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-foreground">Détection vocale</p>
                            <p className="text-xs text-muted-foreground">Activer l'écoute du code SOS</p>
                          </div>
                        </div>
                        <button
                          onClick={toggleVoiceActivation}
                          className={`w-12 h-7 rounded-full transition-colors relative ${
                            voiceActivated ? 'bg-green-500' : 'bg-muted'
                          }`}
                        >
                          <div className={`absolute top-1 w-5 h-5 rounded-full bg-white shadow transition-transform ${
                            voiceActivated ? 'translate-x-6' : 'translate-x-1'
                          }`} />
                        </button>
                      </div>
                    </div>

                    {/* Privacy Info */}
                    <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/20">
                      <div className="flex items-start gap-3">
                        <Eye className="h-5 w-5 text-blue-400 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-semibold text-blue-400">Confidentialité</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            Votre position n'est partagée que lorsque vous déclenchez une alerte SOS. 
                            La détection vocale reste locale sur votre appareil.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Emergency Contacts */}
                    <div className="p-4 rounded-xl bg-muted">
                      <h4 className="text-sm font-semibold text-foreground mb-3">Contacts d'Urgence</h4>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between py-2 border-b border-border">
                          <span className="text-sm text-foreground">Police</span>
                          <span className="text-sm font-bold text-[#C1070A]">197</span>
                        </div>
                        <div className="flex items-center justify-between py-2 border-b border-border">
                          <span className="text-sm text-foreground">SAMU</span>
                          <span className="text-sm font-bold text-[#C1070A]">190</span>
                        </div>
                        <div className="flex items-center justify-between py-2">
                          <span className="text-sm text-foreground">Protection Civile</span>
                          <span className="text-sm font-bold text-[#C1070A]">198</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <BottomNav />
    </div>
  )
}

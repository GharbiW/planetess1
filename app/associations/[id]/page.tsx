"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { 
  Users, 
  Globe, 
  MapPin, 
  Calendar,
  Heart,
  Trophy,
  MessageCircle,
  ThumbsUp,
  Share2,
  ChevronRight,
  Star,
  Shield,
  Landmark,
  GraduationCap,
  Scale,
  Plane,
  Flag,
  UserPlus,
  Check,
  Clock,
  Target,
  Handshake,
  Award,
  TrendingUp,
  DollarSign,
  Activity,
  Image,
  Send,
  MoreHorizontal
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { PageHeader } from "@/components/page-header"
import { BottomNav } from "@/components/bottom-nav"
import { staggerContainer, staggerItem, cardPress } from "@/lib/animations"

// Icons map
const iconMap: Record<string, any> = {
  Scale, Globe, Plane, Flag, Star, GraduationCap, Landmark
}

// Associations data
const associationsData: Record<string, any> = {
  "litiges": {
    id: "litiges",
    name: "Commission L'Étoile Litiges",
    shortName: "Litiges",
    description: "Commission officielle chargée de la gestion des litiges et conflits au sein de la communauté étoiliste. Médiation et résolution des problèmes entre supporters, gestion des cas disciplinaires et protection des intérêts de la communauté.",
    purpose: "Assurer une gestion équitable des différends entre supporters et protéger les intérêts de la communauté. Nous travaillons en étroite collaboration avec le club pour maintenir l'harmonie au sein de la famille étoiliste.",
    icon: "Scale",
    color: "#8B5CF6",
    coverImage: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&q=80",
    members: 156,
    verified: true,
    location: "Sousse, Tunisie",
    founded: "2018",
    totalDonations: 12500,
    activitiesCount: 45,
    meetingsCount: 24,
    boardMembers: [
      { name: "Mehdi Ben Salem", role: "Président", avatar: "M", since: "2018" },
      { name: "Sami Trabelsi", role: "Vice-Président", avatar: "S", since: "2019" },
      { name: "Nadia Khemiri", role: "Secrétaire Générale", avatar: "N", since: "2020" },
      { name: "Khaled Riahi", role: "Trésorier", avatar: "K", since: "2018" },
    ],
    activities: [
      { type: "meeting", title: "Réunion mensuelle", date: "15 Jan 2026", participants: 23 },
      { type: "donation", title: "Don équipement", amount: 2500, date: "10 Jan 2026" },
      { type: "event", title: "Médiation derby", date: "8 Jan 2026", participants: 45 },
      { type: "meeting", title: "Assemblée générale", date: "1 Jan 2026", participants: 78 },
    ],
    posts: [
      { id: "1", content: "Réunion mensuelle ce samedi à 15h au local. Ordre du jour: bilan des activités et préparation du prochain derby! 🔴⚪", likes: 45, comments: 12, time: "Il y a 2h", author: "Mehdi Ben Salem", image: null },
      { id: "2", content: "Bravo à tous pour votre comportement exemplaire lors du dernier match! Zéro incident signalé. C'est ça l'esprit étoiliste! 💪⭐", likes: 89, comments: 23, time: "Il y a 1j", author: "Sami Trabelsi", image: "https://images.unsplash.com/photo-1459865264687-595d652de67e?w=800&q=80" },
      { id: "3", content: "Nouveau règlement interne disponible. Consultez-le sur notre site pour connaître vos droits et devoirs en tant que membre.", likes: 34, comments: 8, time: "Il y a 3j", author: "Nadia Khemiri", image: null },
    ],
    stats: {
      casesResolved: 45,
      mediationsSuccess: 92,
      membersSatisfaction: 87,
    }
  },
  "everywhere": {
    id: "everywhere",
    name: "Etoilistes Everywhere",
    shortName: "Everywhere",
    description: "Le réseau mondial des supporters de l'Étoile du Sahel. Nous connectons les étoilistes aux quatre coins du monde pour créer une communauté globale unie par l'amour du club.",
    purpose: "Créer un réseau international de supporters et organiser des événements dans le monde entier. Faciliter les rencontres entre étoilistes expatriés et maintenir le lien avec Sousse.",
    icon: "Globe",
    color: "#3B82F6",
    coverImage: "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=800&q=80",
    members: 2847,
    verified: true,
    location: "International",
    founded: "2015",
    totalDonations: 45000,
    activitiesCount: 128,
    meetingsCount: 56,
    boardMembers: [
      { name: "Karim Bouazizi", role: "Président", avatar: "K", since: "2015" },
      { name: "Leila Mansour", role: "Coordinatrice Internationale", avatar: "L", since: "2016" },
      { name: "Omar Ferchichi", role: "Trésorier", avatar: "O", since: "2017" },
      { name: "Salma Gharbi", role: "Responsable Communication", avatar: "S", since: "2019" },
    ],
    activities: [
      { type: "event", title: "Ouverture chapitre Sydney", date: "20 Jan 2026", participants: 35 },
      { type: "donation", title: "Collecte annuelle", amount: 15000, date: "15 Jan 2026" },
      { type: "meeting", title: "Visio mondiale", date: "10 Jan 2026", participants: 234 },
      { type: "event", title: "Match viewing NYC", date: "5 Jan 2026", participants: 67 },
    ],
    posts: [
      { id: "1", content: "🌍 Nouveau chapitre ouvert à Sydney! Bienvenue à nos frères australiens. Yalla Nejm partout dans le monde! 🇦🇺⭐", likes: 234, comments: 67, time: "Il y a 5h", author: "Karim Bouazizi", image: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=800&q=80" },
      { id: "2", content: "Merci à tous les chapitres pour la collecte record de cette année! 45,000 DNT pour notre club ❤️", likes: 456, comments: 89, time: "Il y a 2j", author: "Omar Ferchichi", image: null },
    ],
    stats: {
      countriesPresent: 28,
      chaptersActive: 34,
      eventsOrganized: 128,
    }
  },
  "monde": {
    id: "monde",
    name: "Etoilistes Du Monde",
    shortName: "Du Monde",
    description: "Association regroupant les supporters expatriés de l'Étoile du Sahel. Garder le lien avec le club depuis l'étranger et représenter fièrement nos couleurs.",
    purpose: "Maintenir la connexion entre les étoilistes expatriés et leur club de cœur. Organiser des événements communautaires et soutenir le club à distance.",
    icon: "Plane",
    color: "#10B981",
    coverImage: "https://images.unsplash.com/photo-1488085061387-422e29b40080?w=800&q=80",
    members: 1523,
    verified: true,
    location: "Diaspora",
    founded: "2012",
    totalDonations: 28000,
    activitiesCount: 89,
    meetingsCount: 42,
    boardMembers: [
      { name: "Yassine Gharbi", role: "Président", avatar: "Y", since: "2012" },
      { name: "Amira Ben Ali", role: "Vice-Présidente", avatar: "A", since: "2014" },
      { name: "Hatem Souissi", role: "Secrétaire Général", avatar: "H", since: "2015" },
    ],
    activities: [
      { type: "event", title: "Match viewing Montréal", date: "18 Jan 2026", participants: 45 },
      { type: "donation", title: "Don maillots jeunes", amount: 3500, date: "12 Jan 2026" },
      { type: "meeting", title: "Réunion virtuelle", date: "8 Jan 2026", participants: 156 },
    ],
    posts: [
      { id: "1", content: "Match viewing party à Montréal ce weekend! Tous les étoilistes du Canada sont les bienvenus 🍁🔴⚪", likes: 89, comments: 23, time: "Il y a 1j", author: "Yassine Gharbi", image: null },
    ],
    stats: {
      countriesPresent: 15,
      eventsOrganized: 89,
      membersSatisfaction: 94,
    }
  },
  "france": {
    id: "france",
    name: "Etoilistes De France",
    shortName: "France",
    description: "La plus grande communauté d'étoilistes en France. Organisation de voyages, événements et soutien inconditionnel au club depuis l'hexagone.",
    purpose: "Représenter et rassembler les supporters de l'ESS en France. Organiser des déplacements pour les matchs et créer une vraie famille étoiliste en France.",
    icon: "Flag",
    color: "#EF4444",
    coverImage: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80",
    members: 3421,
    verified: true,
    location: "France",
    founded: "2008",
    totalDonations: 67000,
    activitiesCount: 156,
    meetingsCount: 78,
    boardMembers: [
      { name: "Riadh Jelassi", role: "Président", avatar: "R", since: "2008" },
      { name: "Fatma Hammami", role: "Vice-Présidente", avatar: "F", since: "2010" },
      { name: "Walid Bouzid", role: "Responsable Voyages", avatar: "W", since: "2012" },
      { name: "Sonia Mejri", role: "Trésorière", avatar: "S", since: "2015" },
      { name: "Anis Chaabane", role: "Responsable Com", avatar: "A", since: "2018" },
    ],
    activities: [
      { type: "event", title: "Déplacement Tunis", date: "22 Jan 2026", participants: 120 },
      { type: "donation", title: "Don bus équipe", amount: 25000, date: "18 Jan 2026" },
      { type: "meeting", title: "AG Paris", date: "15 Jan 2026", participants: 234 },
      { type: "event", title: "Gala annuel", date: "10 Jan 2026", participants: 350 },
    ],
    posts: [
      { id: "1", content: "🚌 Déplacement organisé pour le match retour! Bus au départ de Paris, Lyon et Marseille. Inscriptions ouvertes! Yalla Nejm 💪", likes: 312, comments: 89, time: "Il y a 3h", author: "Riadh Jelassi", image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800&q=80" },
      { id: "2", content: "Record de participation au gala annuel! 350 étoilistes réunis à Paris. Merci à tous! 🎉🔴⚪", likes: 567, comments: 123, time: "Il y a 5j", author: "Fatma Hammami", image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80" },
    ],
    stats: {
      citiesPresent: 12,
      tripsOrganized: 45,
      membersSatisfaction: 96,
    }
  },
  "monde-etoiliste": {
    id: "monde-etoiliste",
    name: "Le Monde Étoiliste",
    shortName: "Monde Étoiliste",
    description: "Média communautaire dédié à l'actualité de l'Étoile du Sahel. Analyses tactiques, interviews exclusives et contenu de qualité.",
    purpose: "Produire du contenu de qualité et promouvoir l'image du club à travers le monde. Informer la communauté et valoriser l'histoire du club.",
    icon: "Star",
    color: "#F59E0B",
    coverImage: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80",
    members: 8956,
    verified: true,
    location: "Digital",
    founded: "2016",
    totalDonations: 15000,
    activitiesCount: 234,
    meetingsCount: 12,
    boardMembers: [
      { name: "Ahmed Khiari", role: "Rédacteur en Chef", avatar: "A", since: "2016" },
      { name: "Mariem Sassi", role: "Directrice Contenu", avatar: "M", since: "2017" },
      { name: "Slim Bennour", role: "Responsable Vidéo", avatar: "S", since: "2018" },
    ],
    activities: [
      { type: "content", title: "Analyse tactique derby", date: "20 Jan 2026", views: 15000 },
      { type: "content", title: "Interview coach", date: "18 Jan 2026", views: 23000 },
      { type: "content", title: "Documentaire 100 ans", date: "15 Jan 2026", views: 45000 },
    ],
    posts: [
      { id: "1", content: "📊 Analyse tactique: Comment l'ESS a dominé le derby! Article complet disponible sur notre site. #TactiqueESS", likes: 567, comments: 134, time: "Il y a 6h", author: "Ahmed Khiari", image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80" },
    ],
    stats: {
      articlesPublished: 456,
      videosProduced: 89,
      totalViews: 2500000,
    }
  },
  "universite": {
    id: "universite",
    name: "Université Étoiliste",
    shortName: "Université",
    description: "Association des étudiants supporters de l'Étoile du Sahel. Activités culturelles, sportives et académiques pour les jeunes étoilistes.",
    purpose: "Rassembler les jeunes étoilistes et promouvoir les valeurs du club dans le milieu universitaire. Former la future génération de supporters.",
    icon: "GraduationCap",
    color: "#6366F1",
    coverImage: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80",
    members: 1245,
    verified: true,
    location: "Universités Tunisie",
    founded: "2019",
    totalDonations: 8500,
    activitiesCount: 67,
    meetingsCount: 34,
    boardMembers: [
      { name: "Ines Maalej", role: "Présidente", avatar: "I", since: "2022" },
      { name: "Mohamed Ayadi", role: "Vice-Président", avatar: "M", since: "2022" },
      { name: "Yasmine Dridi", role: "Secrétaire", avatar: "Y", since: "2023" },
    ],
    activities: [
      { type: "event", title: "Tournoi inter-fac", date: "25 Jan 2026", participants: 120 },
      { type: "meeting", title: "Réunion mensuelle", date: "20 Jan 2026", participants: 45 },
      { type: "event", title: "Soirée intégration", date: "15 Jan 2026", participants: 200 },
    ],
    posts: [
      { id: "1", content: "🎓 Tournoi inter-universitaire ce mois-ci! Les inscriptions sont ouvertes pour toutes les facultés. Représentons l'Étoile! ⭐", likes: 145, comments: 45, time: "Il y a 12h", author: "Ines Maalej", image: null },
    ],
    stats: {
      universitiesPresent: 8,
      eventsOrganized: 67,
      studentsActive: 450,
    }
  },
  "tunis": {
    id: "tunis",
    name: "Etoilistes de Tunis",
    shortName: "Tunis",
    description: "Communauté des supporters de l'Étoile du Sahel basés dans le Grand Tunis. Organisation de déplacements et événements dans la capitale.",
    purpose: "Représenter l'ESS dans la capitale et faciliter les déplacements vers Sousse. Créer une présence forte de l'Étoile à Tunis.",
    icon: "Landmark",
    color: "#C1070A",
    coverImage: "https://images.unsplash.com/photo-1590077428593-a55bb07c4665?w=800&q=80",
    members: 2134,
    verified: true,
    location: "Tunis, Tunisie",
    founded: "2010",
    totalDonations: 34000,
    activitiesCount: 112,
    meetingsCount: 56,
    boardMembers: [
      { name: "Nabil Ksouri", role: "Président", avatar: "N", since: "2010" },
      { name: "Hana Bouslama", role: "Vice-Présidente", avatar: "H", since: "2012" },
      { name: "Fares Chaabane", role: "Trésorier", avatar: "F", since: "2014" },
      { name: "Rim Belhadj", role: "Responsable Com", avatar: "R", since: "2016" },
    ],
    activities: [
      { type: "event", title: "Bus gratuit match", date: "22 Jan 2026", participants: 200 },
      { type: "donation", title: "Don centre formation", amount: 8000, date: "18 Jan 2026" },
      { type: "meeting", title: "Réunion préparation", date: "15 Jan 2026", participants: 67 },
      { type: "event", title: "Iftar collectif", date: "10 Jan 2026", participants: 150 },
    ],
    posts: [
      { id: "1", content: "🚌 Bus gratuit pour le prochain match! RDV Place Barcelone à 16h. Ambiance garantie! 🔴⚪ #YallaNejm", likes: 423, comments: 98, time: "Il y a 4h", author: "Nabil Ksouri", image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800&q=80" },
      { id: "2", content: "Merci aux 150 participants de l'iftar collectif! Une soirée mémorable en famille étoiliste 🌙❤️", likes: 289, comments: 56, time: "Il y a 2j", author: "Hana Bouslama", image: "https://images.unsplash.com/photo-1567521464027-f127ff144326?w=800&q=80" },
    ],
    stats: {
      busTripsOrganized: 89,
      eventsOrganized: 112,
      membersSatisfaction: 95,
    }
  },
}

export default function AssociationDetailPage() {
  const params = useParams()
  const associationId = params.id as string
  const [activeTab, setActiveTab] = useState<"about" | "activity" | "posts" | "board">("about")
  const [isJoined, setIsJoined] = useState(false)
  
  const association = associationsData[associationId]
  
  if (!association) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Association non trouvée</p>
      </div>
    )
  }

  const Icon = iconMap[association.icon] || Globe

  return (
    <div className="min-h-screen bg-background pb-24">
      <PageHeader title={association.shortName} showBack />

      {/* Cover Image */}
      <div className="relative h-40">
        <img
          src={association.coverImage}
          alt={association.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        
        {/* Association Icon */}
        <div 
          className="absolute bottom-4 left-4 flex h-16 w-16 items-center justify-center rounded-2xl border-4 border-background shadow-lg"
          style={{ backgroundColor: association.color }}
        >
          <Icon className="h-8 w-8 !text-white" />
        </div>

        {/* Verified Badge */}
        {association.verified && (
          <div className="absolute top-4 right-4 flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-blue-500">
            <Check className="h-3.5 w-3.5 !text-white" />
            <span className="text-xs font-bold !text-white">Vérifié</span>
          </div>
        )}
      </div>

      <div className="p-4 space-y-4">
        {/* Header Info */}
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h1 className="text-xl font-bold text-foreground">{association.name}</h1>
            <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
              <MapPin className="h-3 w-3" />
              <span>{association.location}</span>
              <span>•</span>
              <Calendar className="h-3 w-3" />
              <span>Depuis {association.founded}</span>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-4 gap-2">
          <div className="text-center p-2.5 rounded-xl bg-muted">
            <p className="text-lg font-bold text-foreground">{association.members.toLocaleString()}</p>
            <p className="text-[9px] text-muted-foreground">Membres</p>
          </div>
          <div className="text-center p-2.5 rounded-xl bg-muted">
            <p className="text-lg font-bold text-[#C1070A]">{(association.totalDonations / 1000).toFixed(0)}K</p>
            <p className="text-[9px] text-muted-foreground">DNT Donnés</p>
          </div>
          <div className="text-center p-2.5 rounded-xl bg-muted">
            <p className="text-lg font-bold text-foreground">{association.activitiesCount}</p>
            <p className="text-[9px] text-muted-foreground">Activités</p>
          </div>
          <div className="text-center p-2.5 rounded-xl bg-muted">
            <p className="text-lg font-bold text-foreground">{association.meetingsCount}</p>
            <p className="text-[9px] text-muted-foreground">Réunions</p>
          </div>
        </div>

        {/* Join Button */}
        <Button
          onClick={() => setIsJoined(!isJoined)}
          className={`w-full h-12 rounded-xl text-sm font-semibold ${
            isJoined
              ? "bg-muted text-foreground hover:bg-muted/80"
              : "bg-[#C1070A] !text-white hover:bg-[#951013]"
          }`}
        >
          {isJoined ? (
            <>
              <Check className="h-4 w-4 mr-2" />
              Membre
            </>
          ) : (
            <>
              <UserPlus className="h-4 w-4 mr-2 !text-white" />
              <span className="!text-white">Rejoindre l'association</span>
            </>
          )}
        </Button>

        {/* Tabs */}
        <div className="flex gap-1 p-1 rounded-xl bg-muted overflow-x-auto">
          {[
            { id: "about", label: "À propos" },
            { id: "activity", label: "Activité" },
            { id: "posts", label: "Posts" },
            { id: "board", label: "Bureau" },
          ].map((tab) => {
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`flex-1 py-2.5 px-3 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
                  isActive
                    ? "bg-[#C1070A] !text-white shadow-md"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </div>

        {/* About Tab */}
        {activeTab === "about" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            {/* Description */}
            <div className="premium-card rounded-xl p-4">
              <h3 className="text-sm font-bold text-foreground mb-2">Description</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{association.description}</p>
            </div>

            {/* Purpose */}
            <div className="premium-card rounded-xl p-4">
              <h3 className="text-sm font-bold text-foreground mb-2">Notre Mission</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{association.purpose}</p>
            </div>

            {/* Key Stats */}
            <div className="premium-card rounded-xl p-4">
              <h3 className="text-sm font-bold text-foreground mb-3">Statistiques Clés</h3>
              <div className="space-y-3">
                {Object.entries(association.stats).map(([key, value]) => {
                  const labels: Record<string, string> = {
                    casesResolved: "Cas résolus",
                    mediationsSuccess: "Taux de succès (%)",
                    membersSatisfaction: "Satisfaction membres (%)",
                    countriesPresent: "Pays présents",
                    chaptersActive: "Chapitres actifs",
                    eventsOrganized: "Événements organisés",
                    citiesPresent: "Villes présentes",
                    tripsOrganized: "Voyages organisés",
                    articlesPublished: "Articles publiés",
                    videosProduced: "Vidéos produites",
                    totalViews: "Vues totales",
                    universitiesPresent: "Universités",
                    studentsActive: "Étudiants actifs",
                    busTripsOrganized: "Voyages bus",
                  }
                  return (
                    <div key={key} className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">{labels[key] || key}</span>
                      <span className="text-sm font-bold text-foreground">
                        {typeof value === "number" ? value.toLocaleString() : value}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>
          </motion.div>
        )}

        {/* Activity Tab */}
        {activeTab === "activity" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            {/* Activity Summary */}
            <div className="premium-card rounded-xl p-4 bg-gradient-to-r from-[#C1070A]/10 to-transparent border border-[#C1070A]/20">
              <div className="flex items-center gap-3 mb-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C1070A]">
                  <Activity className="h-5 w-5 !text-white" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-foreground">Suivi d'Activité</h3>
                  <p className="text-[10px] text-muted-foreground">Toutes les contributions</p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div className="text-center p-2 rounded-lg bg-background/50">
                  <Heart className="h-4 w-4 text-[#C1070A] mx-auto mb-1" />
                  <p className="text-sm font-bold text-foreground">{(association.totalDonations / 1000).toFixed(0)}K</p>
                  <p className="text-[9px] text-muted-foreground">DNT</p>
                </div>
                <div className="text-center p-2 rounded-lg bg-background/50">
                  <Target className="h-4 w-4 text-green-500 mx-auto mb-1" />
                  <p className="text-sm font-bold text-foreground">{association.activitiesCount}</p>
                  <p className="text-[9px] text-muted-foreground">Activités</p>
                </div>
                <div className="text-center p-2 rounded-lg bg-background/50">
                  <Users className="h-4 w-4 text-blue-500 mx-auto mb-1" />
                  <p className="text-sm font-bold text-foreground">{association.meetingsCount}</p>
                  <p className="text-[9px] text-muted-foreground">Réunions</p>
                </div>
              </div>
            </div>

            {/* Recent Activities */}
            <div>
              <h3 className="text-sm font-bold text-foreground mb-3">Activités Récentes</h3>
              <div className="space-y-2">
                {association.activities.map((activity: any, index: number) => (
                  <div key={index} className="premium-card rounded-xl p-3 flex items-center gap-3">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                      activity.type === "donation" ? "bg-[#C1070A]/20" :
                      activity.type === "meeting" ? "bg-blue-500/20" :
                      activity.type === "event" ? "bg-green-500/20" : "bg-yellow-500/20"
                    }`}>
                      {activity.type === "donation" ? <Heart className="h-5 w-5 text-[#C1070A]" /> :
                       activity.type === "meeting" ? <Users className="h-5 w-5 text-blue-500" /> :
                       activity.type === "event" ? <Calendar className="h-5 w-5 text-green-500" /> :
                       <Star className="h-5 w-5 text-yellow-500" />}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">{activity.title}</p>
                      <p className="text-[10px] text-muted-foreground">{activity.date}</p>
                    </div>
                    <div className="text-right">
                      {activity.amount && (
                        <p className="text-sm font-bold text-[#C1070A]">{activity.amount.toLocaleString()} DNT</p>
                      )}
                      {activity.participants && (
                        <p className="text-xs text-muted-foreground">{activity.participants} participants</p>
                      )}
                      {activity.views && (
                        <p className="text-xs text-muted-foreground">{(activity.views / 1000).toFixed(0)}K vues</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Posts Tab */}
        {activeTab === "posts" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            {association.posts.map((post: any) => (
              <div key={post.id} className="premium-card rounded-xl overflow-hidden">
                {/* Post Header */}
                <div className="p-4 pb-3">
                  <div className="flex items-center gap-3">
                    <div 
                      className="flex h-10 w-10 items-center justify-center rounded-full"
                      style={{ backgroundColor: association.color }}
                    >
                      <span className="text-sm font-bold !text-white">{post.author.charAt(0)}</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-bold text-foreground">{post.author}</p>
                      <p className="text-[10px] text-muted-foreground">{post.time}</p>
                    </div>
                    <button className="p-2 rounded-full hover:bg-muted">
                      <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
                    </button>
                  </div>
                </div>

                {/* Post Content */}
                <div className="px-4 pb-3">
                  <p className="text-sm text-foreground">{post.content}</p>
                </div>

                {/* Post Image */}
                {post.image && (
                  <div className="relative h-48">
                    <img
                      src={post.image}
                      alt="Post"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                {/* Post Actions */}
                <div className="p-4 pt-3 flex items-center gap-6 border-t border-border">
                  <button className="flex items-center gap-1.5 text-muted-foreground hover:text-[#C1070A] transition-colors">
                    <ThumbsUp className="h-4 w-4" />
                    <span className="text-xs font-medium">{post.likes}</span>
                  </button>
                  <button className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors">
                    <MessageCircle className="h-4 w-4" />
                    <span className="text-xs font-medium">{post.comments}</span>
                  </button>
                  <button className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors">
                    <Share2 className="h-4 w-4" />
                    <span className="text-xs font-medium">Partager</span>
                  </button>
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {/* Board Tab */}
        {activeTab === "board" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <div className="premium-card rounded-xl p-4">
              <div className="flex items-center gap-2 mb-4">
                <Shield className="h-5 w-5 text-[#C1070A]" />
                <h3 className="text-sm font-bold text-foreground">Bureau de l'Association</h3>
              </div>
              <div className="space-y-3">
                {association.boardMembers.map((member: any, index: number) => (
                  <div key={index} className="flex items-center gap-3 p-3 rounded-xl bg-muted/50">
                    <div 
                      className="flex h-12 w-12 items-center justify-center rounded-full"
                      style={{ backgroundColor: association.color }}
                    >
                      <span className="text-lg font-bold !text-white">{member.avatar}</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-bold text-foreground">{member.name}</p>
                      <p className="text-xs text-muted-foreground">{member.role}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] text-muted-foreground">Depuis</p>
                      <p className="text-xs font-semibold text-foreground">{member.since}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>

      <BottomNav />
    </div>
  )
}

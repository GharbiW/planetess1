"use client"

import { useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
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
  Handshake
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { PageHeader } from "@/components/page-header"
import { BottomNav } from "@/components/bottom-nav"
import { staggerContainer, staggerItem, cardPress } from "@/lib/animations"

// Associations data
const associations = [
  {
    id: "litiges",
    name: "Commission L'Étoile Litiges",
    shortName: "Litiges",
    description: "Commission officielle chargée de la gestion des litiges et conflits au sein de la communauté étoiliste. Médiation et résolution des problèmes.",
    purpose: "Assurer une gestion équitable des différends entre supporters et protéger les intérêts de la communauté.",
    icon: Scale,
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
      { name: "Mehdi Ben Salem", role: "Président", avatar: "M" },
      { name: "Sami Trabelsi", role: "Vice-Président", avatar: "S" },
      { name: "Nadia Khemiri", role: "Secrétaire", avatar: "N" },
    ],
    recentPosts: [
      { id: "1", content: "Réunion mensuelle ce samedi à 15h au local. Ordre du jour: bilan des activités et préparation du prochain derby! 🔴⚪", likes: 45, comments: 12, time: "Il y a 2h", author: "Mehdi Ben Salem" },
    ]
  },
  {
    id: "everywhere",
    name: "Etoilistes Everywhere",
    shortName: "Everywhere",
    description: "Le réseau mondial des supporters de l'Étoile du Sahel. Connecter les étoilistes aux quatre coins du monde.",
    purpose: "Créer un réseau international de supporters et organiser des événements dans le monde entier.",
    icon: Globe,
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
      { name: "Karim Bouazizi", role: "Président", avatar: "K" },
      { name: "Leila Mansour", role: "Coordinatrice", avatar: "L" },
      { name: "Omar Ferchichi", role: "Trésorier", avatar: "O" },
    ],
    recentPosts: [
      { id: "1", content: "🌍 Nouveau chapitre ouvert à Sydney! Bienvenue à nos frères australiens. Yalla Nejm partout dans le monde! 🇦🇺⭐", likes: 234, comments: 67, time: "Il y a 5h", author: "Karim Bouazizi" },
    ]
  },
  {
    id: "monde",
    name: "Etoilistes Du Monde",
    shortName: "Du Monde",
    description: "Association regroupant les supporters expatriés de l'Étoile du Sahel. Garder le lien avec le club depuis l'étranger.",
    purpose: "Maintenir la connexion entre les étoilistes expatriés et leur club de cœur.",
    icon: Plane,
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
      { name: "Yassine Gharbi", role: "Président", avatar: "Y" },
      { name: "Amira Ben Ali", role: "Vice-Présidente", avatar: "A" },
      { name: "Hatem Souissi", role: "Secrétaire", avatar: "H" },
    ],
    recentPosts: [
      { id: "1", content: "Match viewing party à Montréal ce weekend! Tous les étoilistes du Canada sont les bienvenus 🍁🔴⚪", likes: 89, comments: 23, time: "Il y a 1j", author: "Yassine Gharbi" },
    ]
  },
  {
    id: "france",
    name: "Etoilistes De France",
    shortName: "France",
    description: "La plus grande communauté d'étoilistes en France. Organisation de voyages, événements et soutien au club.",
    purpose: "Représenter et rassembler les supporters de l'ESS en France.",
    icon: Flag,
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
      { name: "Riadh Jelassi", role: "Président", avatar: "R" },
      { name: "Fatma Hammami", role: "Vice-Présidente", avatar: "F" },
      { name: "Walid Bouzid", role: "Responsable Voyages", avatar: "W" },
      { name: "Sonia Mejri", role: "Trésorière", avatar: "S" },
    ],
    recentPosts: [
      { id: "1", content: "🚌 Déplacement organisé pour le match retour! Bus au départ de Paris, Lyon et Marseille. Inscriptions ouvertes! Yalla Nejm 💪", likes: 312, comments: 89, time: "Il y a 3h", author: "Riadh Jelassi" },
    ]
  },
  {
    id: "monde-etoiliste",
    name: "Le Monde Étoiliste",
    shortName: "Monde Étoiliste",
    description: "Média communautaire dédié à l'actualité de l'Étoile du Sahel. Analyses, interviews et contenu exclusif.",
    purpose: "Produire du contenu de qualité et promouvoir l'image du club à travers le monde.",
    icon: Star,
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
      { name: "Ahmed Khiari", role: "Rédacteur en Chef", avatar: "A" },
      { name: "Mariem Sassi", role: "Directrice Contenu", avatar: "M" },
      { name: "Slim Bennour", role: "Responsable Vidéo", avatar: "S" },
    ],
    recentPosts: [
      { id: "1", content: "📊 Analyse tactique: Comment l'ESS a dominé le derby! Article complet disponible sur notre site. #TactiqueESS", likes: 567, comments: 134, time: "Il y a 6h", author: "Ahmed Khiari" },
    ]
  },
  {
    id: "universite",
    name: "Université Étoiliste",
    shortName: "Université",
    description: "Association des étudiants supporters de l'Étoile du Sahel. Activités culturelles, sportives et académiques.",
    purpose: "Rassembler les jeunes étoilistes et promouvoir les valeurs du club dans le milieu universitaire.",
    icon: GraduationCap,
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
      { name: "Ines Maalej", role: "Présidente", avatar: "I" },
      { name: "Mohamed Ayadi", role: "Vice-Président", avatar: "M" },
      { name: "Yasmine Dridi", role: "Secrétaire", avatar: "Y" },
    ],
    recentPosts: [
      { id: "1", content: "🎓 Tournoi inter-universitaire ce mois-ci! Les inscriptions sont ouvertes pour toutes les facultés. Représentons l'Étoile! ⭐", likes: 145, comments: 45, time: "Il y a 12h", author: "Ines Maalej" },
    ]
  },
  {
    id: "tunis",
    name: "Etoilistes de Tunis",
    shortName: "Tunis",
    description: "Communauté des supporters de l'Étoile du Sahel basés dans le Grand Tunis. Organisation de déplacements et événements.",
    purpose: "Représenter l'ESS dans la capitale et faciliter les déplacements vers Sousse.",
    icon: Landmark,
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
      { name: "Nabil Ksouri", role: "Président", avatar: "N" },
      { name: "Hana Bouslama", role: "Vice-Présidente", avatar: "H" },
      { name: "Fares Chaabane", role: "Trésorier", avatar: "F" },
      { name: "Rim Belhadj", role: "Responsable Com", avatar: "R" },
    ],
    recentPosts: [
      { id: "1", content: "🚌 Bus gratuit pour le prochain match! RDV Place Barcelone à 16h. Ambiance garantie! 🔴⚪ #YallaNejm", likes: 423, comments: 98, time: "Il y a 4h", author: "Nabil Ksouri" },
    ]
  },
]

// Feed posts from associations
const feedPosts = [
  { 
    associationId: "france", 
    associationName: "Etoilistes De France",
    content: "🚌 Déplacement organisé pour le match retour! Bus au départ de Paris, Lyon et Marseille. Inscriptions ouvertes! Yalla Nejm 💪",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80",
    likes: 312, 
    comments: 89, 
    time: "Il y a 3h",
    author: "Riadh Jelassi"
  },
  { 
    associationId: "everywhere", 
    associationName: "Etoilistes Everywhere",
    content: "🌍 Nouveau chapitre ouvert à Sydney! Bienvenue à nos frères australiens. Yalla Nejm partout dans le monde! 🇦🇺⭐",
    image: null,
    likes: 234, 
    comments: 67, 
    time: "Il y a 5h",
    author: "Karim Bouazizi"
  },
  { 
    associationId: "tunis", 
    associationName: "Etoilistes de Tunis",
    content: "🚌 Bus gratuit pour le prochain match! RDV Place Barcelone à 16h. Ambiance garantie! 🔴⚪ #YallaNejm",
    image: "https://images.unsplash.com/photo-1459865264687-595d652de67e?w=800&q=80",
    likes: 423, 
    comments: 98, 
    time: "Il y a 4h",
    author: "Nabil Ksouri"
  },
]

export default function AssociationsPage() {
  const [activeTab, setActiveTab] = useState<"discover" | "feed" | "my">("discover")
  const [joinedAssociations, setJoinedAssociations] = useState<string[]>(["france", "tunis"])

  const handleJoin = (id: string) => {
    if (joinedAssociations.includes(id)) {
      setJoinedAssociations(prev => prev.filter(a => a !== id))
    } else {
      setJoinedAssociations(prev => [...prev, id])
    }
  }

  const totalMembers = associations.reduce((sum, a) => sum + a.members, 0)
  const totalDonations = associations.reduce((sum, a) => sum + a.totalDonations, 0)

  return (
    <div className="min-h-screen bg-background pb-24">
      <PageHeader title="Associations" showBack />

      <div className="p-4 space-y-4">
        {/* Hero Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="premium-card rounded-2xl p-5 bg-gradient-to-br from-[#C1070A]/20 via-background to-[#C1070A]/10 border border-[#C1070A]/30"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#C1070A] to-[#951013]">
              <Handshake className="h-7 w-7 !text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-foreground">Associations ESS</h2>
              <p className="text-xs text-muted-foreground">Rejoignez la communauté étoiliste</p>
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-3">
            <div className="text-center p-3 rounded-xl bg-background/50">
              <p className="text-xl font-bold text-[#C1070A]">{associations.length}</p>
              <p className="text-[10px] text-muted-foreground">Associations</p>
            </div>
            <div className="text-center p-3 rounded-xl bg-background/50">
              <p className="text-xl font-bold text-foreground">{(totalMembers / 1000).toFixed(1)}K</p>
              <p className="text-[10px] text-muted-foreground">Membres</p>
            </div>
            <div className="text-center p-3 rounded-xl bg-background/50">
              <p className="text-xl font-bold text-foreground">{(totalDonations / 1000).toFixed(0)}K</p>
              <p className="text-[10px] text-muted-foreground">DNT Donnés</p>
            </div>
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-2 p-1 rounded-xl bg-muted">
          {[
            { id: "discover", label: "Découvrir", icon: Globe },
            { id: "feed", label: "Actualités", icon: MessageCircle },
            { id: "my", label: "Mes Associations", icon: Users },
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

        {/* Discover Tab */}
        {activeTab === "discover" && (
          <motion.div
            className="space-y-3"
            variants={staggerContainer}
            initial="initial"
            animate="animate"
          >
            {associations.map((association) => {
              const Icon = association.icon
              const isJoined = joinedAssociations.includes(association.id)
              return (
                <motion.div key={association.id} variants={staggerItem}>
                  <Link href={`/associations/${association.id}`}>
                    <motion.div
                      variants={cardPress}
                      whileTap="tap"
                      className="premium-card rounded-xl overflow-hidden"
                    >
                      {/* Cover Image */}
                      <div className="relative h-24">
                        <img
                          src={association.coverImage}
                          alt={association.name}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                        <div 
                          className="absolute top-3 left-3 flex h-10 w-10 items-center justify-center rounded-xl"
                          style={{ backgroundColor: association.color }}
                        >
                          <Icon className="h-5 w-5 !text-white" />
                        </div>
                        {association.verified && (
                          <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 rounded-lg bg-blue-500">
                            <Check className="h-3 w-3 !text-white" />
                            <span className="text-[10px] font-bold !text-white">Vérifié</span>
                          </div>
                        )}
                      </div>

                      {/* Content */}
                      <div className="p-4 -mt-6 relative">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="text-sm font-bold text-foreground">{association.name}</h3>
                            <div className="flex items-center gap-2 mt-1">
                              <MapPin className="h-3 w-3 text-muted-foreground" />
                              <span className="text-[10px] text-muted-foreground">{association.location}</span>
                            </div>
                          </div>
                        </div>
                        
                        <p className="text-xs text-muted-foreground line-clamp-2 mb-3">{association.description}</p>
                        
                        {/* Stats */}
                        <div className="flex items-center gap-4 mb-3 text-[10px] text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Users className="h-3 w-3" />
                            <span>{association.members.toLocaleString()} membres</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Heart className="h-3 w-3" />
                            <span>{(association.totalDonations / 1000).toFixed(0)}K DNT</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            <span>{association.activitiesCount} activités</span>
                          </div>
                        </div>

                        {/* Join Button */}
                        <Button
                          onClick={(e) => {
                            e.preventDefault()
                            handleJoin(association.id)
                          }}
                          className={`w-full h-9 rounded-lg text-xs font-semibold ${
                            isJoined
                              ? "bg-muted text-foreground hover:bg-muted/80"
                              : "bg-[#C1070A] !text-white hover:bg-[#951013]"
                          }`}
                        >
                          {isJoined ? (
                            <>
                              <Check className="h-3.5 w-3.5 mr-1.5" />
                              Membre
                            </>
                          ) : (
                            <>
                              <UserPlus className="h-3.5 w-3.5 mr-1.5 !text-white" />
                              <span className="!text-white">Rejoindre</span>
                            </>
                          )}
                        </Button>
                      </div>
                    </motion.div>
                  </Link>
                </motion.div>
              )
            })}
          </motion.div>
        )}

        {/* Feed Tab */}
        {activeTab === "feed" && (
          <motion.div
            className="space-y-4"
            variants={staggerContainer}
            initial="initial"
            animate="animate"
          >
            {feedPosts.map((post, index) => {
              const association = associations.find(a => a.id === post.associationId)
              if (!association) return null
              const Icon = association.icon
              return (
                <motion.div key={index} variants={staggerItem}>
                  <div className="premium-card rounded-xl overflow-hidden">
                    {/* Post Header */}
                    <div className="p-4 pb-3">
                      <div className="flex items-center gap-3">
                        <div 
                          className="flex h-10 w-10 items-center justify-center rounded-xl"
                          style={{ backgroundColor: association.color }}
                        >
                          <Icon className="h-5 w-5 !text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-1.5">
                            <p className="text-sm font-bold text-foreground">{association.name}</p>
                            {association.verified && (
                              <Check className="h-3.5 w-3.5 text-blue-500" />
                            )}
                          </div>
                          <p className="text-[10px] text-muted-foreground">{post.author} • {post.time}</p>
                        </div>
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
                    <div className="p-4 pt-3 flex items-center gap-6">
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
                </motion.div>
              )
            })}
          </motion.div>
        )}

        {/* My Associations Tab */}
        {activeTab === "my" && (
          <motion.div
            className="space-y-3"
            variants={staggerContainer}
            initial="initial"
            animate="animate"
          >
            {joinedAssociations.length === 0 ? (
              <div className="text-center py-12">
                <Users className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
                <p className="text-foreground font-medium">Aucune association</p>
                <p className="text-xs text-muted-foreground mt-1">Rejoignez une association pour commencer</p>
                <Button
                  onClick={() => setActiveTab("discover")}
                  className="mt-4 bg-[#C1070A] !text-white"
                >
                  <span className="!text-white">Découvrir les associations</span>
                </Button>
              </div>
            ) : (
              associations
                .filter(a => joinedAssociations.includes(a.id))
                .map((association) => {
                  const Icon = association.icon
                  return (
                    <motion.div key={association.id} variants={staggerItem}>
                      <Link href={`/associations/${association.id}`}>
                        <motion.div
                          variants={cardPress}
                          whileTap="tap"
                          className="premium-card rounded-xl p-4"
                        >
                          <div className="flex items-center gap-3">
                            <div 
                              className="flex h-12 w-12 items-center justify-center rounded-xl"
                              style={{ backgroundColor: association.color }}
                            >
                              <Icon className="h-6 w-6 !text-white" />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center gap-1.5">
                                <h3 className="text-sm font-bold text-foreground">{association.name}</h3>
                                {association.verified && (
                                  <Check className="h-3.5 w-3.5 text-blue-500" />
                                )}
                              </div>
                              <p className="text-[10px] text-muted-foreground">{association.members.toLocaleString()} membres</p>
                            </div>
                            <ChevronRight className="h-5 w-5 text-muted-foreground" />
                          </div>

                          {/* Activity Stats */}
                          <div className="flex items-center gap-4 mt-3 pt-3 border-t border-border">
                            <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
                              <Heart className="h-3 w-3 text-[#C1070A]" />
                              <span>{(association.totalDonations / 1000).toFixed(0)}K DNT</span>
                            </div>
                            <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
                              <Target className="h-3 w-3 text-green-500" />
                              <span>{association.activitiesCount} activités</span>
                            </div>
                            <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
                              <Calendar className="h-3 w-3 text-blue-500" />
                              <span>{association.meetingsCount} réunions</span>
                            </div>
                          </div>
                        </motion.div>
                      </Link>
                    </motion.div>
                  )
                })
            )}
          </motion.div>
        )}
      </div>

      <BottomNav />
    </div>
  )
}

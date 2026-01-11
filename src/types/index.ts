// Club Profile Types
export interface ClubProfile {
  id: string
  name: string
  shortName: string
  founded: number
  colors: {
    primary: string
    secondary: string
    accent: string
  }
  slogan: string
  shortBio?: string
  stadium: string
  capacity: number
  achievements: {
    nationalTitles: number
    cupWins: number
    internationalTrophies: number
  }
  motto: string
}

// Museum Types
export interface MuseumRoom {
  id: string
  title: string
  description: string
  coverImage: string
  theme: string
  order: number
  icon: string
}

export interface Exhibit {
  id: string
  roomId: string
  title: string
  year: number
  type: string
  shortDesc: string
  longDesc: string
  media: {
    image: string
    audio: string | null
  }
  tags: string[]
  trivia: string[]
  sources: string[]
}

// Match Types
export interface LegendMatch {
  id: string
  title: string
  date: string
  opponent: string
  score: string
  venue: string
  attendance: number
  significance: string
  keyMoments: KeyMoment[]
  lineup: string[]
  context: string
  legacy: string
}

export interface KeyMoment {
  minute: number
  type: 'goal' | 'save' | 'card' | 'substitution'
  player: string
  description: string
}

// Challenge Types
export type ChallengeType = 'quiz' | 'prediction' | 'formation' | 'trivia'
export type ChallengeDifficulty = 'easy' | 'medium' | 'hard'

export interface BaseChallenge {
  id: string
  type: ChallengeType
  category: string
  difficulty: ChallengeDifficulty
  points: number
}

export interface QuizChallenge extends BaseChallenge {
  type: 'quiz'
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
}

export interface PredictionChallenge extends BaseChallenge {
  type: 'prediction'
  scenario: string
  question: string
  options: Array<{
    label: string
    probability: number
  }>
}

export interface FormationChallenge extends BaseChallenge {
  type: 'formation'
  challenge: string
  correctFormation: {
    system: string
    players: string[]
  }
  hints: string[]
}

export interface TriviaChallenge extends BaseChallenge {
  type: 'trivia'
  fact: string
  question: string
  answer: boolean
}

export type Challenge = QuizChallenge | PredictionChallenge | FormationChallenge | TriviaChallenge

// Game Room Types
export type GameType = 'quiz' | 'whoPlayer' | 'goalDraw' | 'puzzle' | 'lineup' | 'goalScore'
export type GameMode = 'single' | 'live1v1'
export type GameStatus = 'waiting' | 'playing' | 'completed' | 'abandoned'

export interface GameSession {
  id: string
  mode: GameMode
  gameType?: GameType // null if live1v1 (all games)
  status: GameStatus
  player1Id: string
  player2Id?: string // null in single mode
  createdAt: string
  completedAt?: string
  scores: {
    player1: GameScore
    player2?: GameScore
  }
}

export interface GameScore {
  gameType: GameType
  points: number
  accuracy?: number // for drawing/puzzle games
  timeSpent: number // in seconds
  details: Record<string, any> // game-specific data
}

// Live 1v1 Match Structure
export interface LiveMatch {
  id: string
  player1Id: string
  player2Id: string
  status: 'queued' | 'starting' | 'active' | 'finished'
  currentGameIndex: number // 0-5
  games: Array<{
    gameType: GameType
    timeLimit: number // seconds
    startTime?: string
    endTime?: string
    scores: {
      player1: number
      player2: number
    }
  }>
  totalScores: {
    player1: number
    player2: number
  }
  winner?: 'player1' | 'player2' | 'draw'
  createdAt: string
  finishedAt?: string
}

// Individual Game Data Types
export interface WhoPlayerGame {
  id: string
  playerId: string
  playerName: string
  imageUrl: string
  hints: Array<{
    type: 'silhouette' | 'stats' | 'position' | 'number' | 'name'
    content: string
    pointsDeduction: number
  }>
  difficulty: ChallengeDifficulty
}

export interface GoalDrawingGame {
  id: string
  matchId: string
  matchDate: string
  goalDescription: string
  fieldCoordinates: Array<{ x: number; y: number }> // reference trajectory
  playerName: string
  opponent: string
  difficulty: ChallengeDifficulty
}

export interface PuzzleGame {
  id: string
  playerId: string
  playerName: string
  imageUrl: string
  difficulty: 'easy' | 'medium' | 'hard' // 3x3, 4x4, 5x5
  correctOrder: number[] // 1-9, 1-16, or 1-25
}

export interface LineupQuizGame {
  id: string
  matchId: string
  matchDate: string
  opponent: string
  formation: string // e.g., "4-4-2"
  correctLineup: Array<{
    position: string // "GK", "LB", "CB", etc.
    playerId: string
    playerName: string
  }>
}

export interface GoalScoringLevel {
  id: string
  difficulty: 'easy' | 'medium' | 'hard'
  keeperSpeed: number
  defenderCount: number
  goalWidth: number
  timeLimit: number
  targetGoals: number // goals needed to pass level
}

// Fitness Types
export interface PlayerRoutine {
  id: string
  name: string
  type: 'cardio' | 'strength' | 'mobility' | 'hiit'
  duration: number
  intensity: 'low' | 'medium' | 'high' | 'very-high'
  exercises: Exercise[]
  caloriesEstimate: number
  tips: string
}

export interface Exercise {
  name: string
  duration?: number
  reps?: string
  rounds?: number
  description: string
}

export interface FitnessLog {
  id: string
  userId: string
  date: string
  type: 'run' | 'workout' | 'steps' | 'cycling' | 'other'
  duration?: number
  distance?: number
  calories?: number
  steps?: number
  notes?: string
}

// Player Stats Types
export interface PlayerStats {
  id: string
  name: string
  position: 'forward' | 'midfielder' | 'defender' | 'goalkeeper' | 'winger'
  stats: Record<string, number>
  overall: number
  preferredFoot: 'left' | 'right'
  specialAbilities: string[]
}

// Community Types
export interface CommunityPost {
  id: string
  userId: string
  username: string
  avatar: string
  content: string
  imageUrl?: string
  timestamp: string
  likes: number
  comments: number
  category: string
  tags: string[]
  type?: 'text' | 'artwork' | 'photo'
}

export interface ForumThread {
  id: string
  title: string
  author: string
  category: string
  content: string
  replies: number
  views: number
  lastActivity: string
  isPinned?: boolean
  tags: string[]
}

// Fan Points & Engagement Types
export interface FanProfile {
  userId: string
  username: string
  avatar: string
  points: number
  rank: string
  streak: number
  level: number
  badges: Badge[]
  joinedDate: string
}

export interface Badge {
  id: string
  name: string
  description: string
  icon: string
  unlockedDate: string
}

export interface LeaderboardEntry {
  rank: number
  userId: string
  username: string
  avatar: string
  points: number
  streak: number
  level: number
}

// Story Mode Types
export interface StoryChapter {
  id: string
  title: string
  description: string
  matchId: string
  order: number
  unlocked: boolean
}

export interface StoryNode {
  id: string
  chapterId: string
  content: string
  choices: StoryChoice[]
  media?: {
    image?: string
    video?: string
  }
}

export interface StoryChoice {
  id: string
  text: string
  nextNodeId: string | null
  consequences: {
    points: number
    badgeId?: string
    statModifier?: Record<string, number>
  }
}

export interface StoryProgress {
  userId: string
  completedChapters: string[]
  currentChapter: string | null
  currentNode: string | null
  decisions: Record<string, string>
  earnedBadges: string[]
}

// AR Moments Types
export interface ARMoment {
  id: string
  title: string
  description: string
  year: number
  category: string
  overlayImage: string
  unlockRequirement: {
    type: 'points' | 'challenges' | 'streak' | 'level'
    value: number
  }
  isUnlocked: boolean
}

// Match Simulator Types
export interface SimulatedMatch {
  id: string
  teamA: SimTeam
  teamB: SimTeam
  result?: MatchResult
  events?: MatchEvent[]
  createdAt: string
  sharedToForum?: boolean
}

export interface SimTeam {
  name: string
  formation: string
  players: string[]
  tactics: 'offensive' | 'balanced' | 'defensive' | 'counter'
}

export interface MatchResult {
  scoreA: number
  scoreB: number
  possession: { teamA: number; teamB: number }
  shots: { teamA: number; teamB: number }
  motm: string
}

export interface MatchEvent {
  minute: number
  type: 'goal' | 'yellow-card' | 'red-card' | 'substitution' | 'injury'
  team: 'A' | 'B'
  player: string
  description: string
}

// Deep Dive Types
export interface TimelineEvent {
  id: string
  date: string
  title: string
  description: string
  category: 'match' | 'player' | 'achievement' | 'culture'
  relatedIds: string[]
  importance: 'low' | 'medium' | 'high'
}

export interface DeepDiveQuery {
  query: string
  sources: Array<{
    type: 'exhibit' | 'match' | 'player'
    id: string
  }>
}

export interface DeepDiveAnswer {
  answer: string
  sources: Array<{
    title: string
    excerpt: string
    id: string
  }>
  confidence: number
}

// Museum Guide Types
export interface GuideResponse {
  answer: string
  sources: Array<{ id: string; title: string; excerpt?: string }>
  confidence: number
}

export interface TourProgress {
  currentStep: number
  currentRoomId: string | null
  currentExhibitId: string | null
  completedExhibits: string[]
  lastVisitedAt: string
}

export interface TourStep {
  roomId: string
  roomTitle: string
  exhibitId: string
  exhibitTitle: string
  stepNumber: number
}

// Go to Stadium Types
export interface Stadium {
  id: string
  name: string
  address: string
  city: string
  capacity: number
  transitHints: string[]
  nearbyStops: TransitStop[]
  parkingZones: string[]
  defaultZone?: string // "zone autour du stade"
}

export interface TransitStop {
  name: string
  type: 'metro' | 'tram' | 'bus' | 'train' | 'park-ride'
  lines: string[]
  distance: number // meters from stadium
  walkingTime: number // minutes
}

export interface Match {
  id: string
  opponent: string
  dateTime: string // ISO string
  stadiumId: string
  type: 'home' | 'away'
  competition: string
  isImportant?: boolean
}

export type CarpoolPostType = 'offer' | 'request'
export type CarpoolStatus = 'active' | 'full' | 'completed' | 'cancelled'

export interface CarpoolPost {
  id: string
  matchId: string
  type: CarpoolPostType
  userId: string
  username: string
  avatar: string
  userBadge?: string // "profil complété", "3 trajets réalisés"
  userRating?: number
  userTripsCount?: number
  
  fromLabel: string // "Lyon Centre" or "Point RDV: Parking Centre Commercial"
  fromAddress?: string // optional full address
  fromIsRdvPoint: boolean
  rdvPointId?: string
  
  toLabel: string // "Stade des Lumières" or "Zone autour du stade"
  toIsStadium: boolean
  
  departTime: string // ISO string
  estimatedArrival?: string // ISO string
  seats: number // available seats (for offer) or needed seats (for request)
  seatsTaken: number
  
  preferences: {
    smoking: 'allowed' | 'forbidden' | 'flexible'
    music: 'yes' | 'no' | 'flexible'
    silence: boolean
    pets: boolean
    luggage: boolean
    accessibility: boolean // PMR
    familyFriendly: boolean
    womenOnly?: boolean
    merchFriendly?: boolean // space for flags/drums
  }
  
  costSharing?: {
    estimated: number // euros
    description: string
  }
  
  status: CarpoolStatus
  createdAt: string
  lastMinute?: boolean // < 6h before match
  afterMatch?: boolean // return trip
  isConvoy?: boolean // part of a group ride
  
  description?: string
  tags?: string[] // "convoi", "family", "ultras", etc.
}

export interface CarpoolBooking {
  id: string
  postId: string
  userId: string
  username: string
  avatar: string
  seatsRequested: number
  status: 'pending' | 'accepted' | 'rejected' | 'cancelled'
  message?: string
  createdAt: string
}

export interface RdvPoint {
  id: string
  name: string
  type: 'parking' | 'metro' | 'roundabout' | 'cafe' | 'highway' | 'other'
  address: string
  city: string
  zone: string // "Lyon Centre", "Lyon Nord", etc.
  coordinates?: {
    lat: number
    lng: number
  }
  description?: string
  isPartner?: boolean // café partenaire
}

export interface TransitRoute {
  id: string
  name: string
  type: 'zen' | 'fast' | 'accessible' | 'budget'
  summary: string
  steps: TransitStep[]
  totalTime: number // minutes
  totalCost?: number // euros
  walkingDistance: number // meters
  changes: number
  tips: string[]
  warnings?: string[] // "Station X saturée → préfère Y"
}

export interface TransitStep {
  mode: 'walk' | 'metro' | 'tram' | 'bus' | 'train' | 'park-ride'
  from: string
  to: string
  line?: string
  duration: number // minutes
  distance?: number // meters
  instructions?: string
}

export interface TransitTemplate {
  stadiumId: string
  originZone: string
  routes: TransitRoute[]
  lastReturnDeparture?: string // ISO string
  expectedCrowd?: 'low' | 'medium' | 'high'
  recommendedExits?: string[]
  tips: string[]
}

// Mercato Vote Types
export type MercatoStatus = 'upcoming' | 'live' | 'closed'

export interface MercatoWindow {
  id: string
  name: string
  season: string
  startAt: string // ISO string
  endAt: string // ISO string
  status: MercatoStatus // auto-calculated
  description: string
  rulesText: string
}

export interface MercatoPlayer {
  id: string
  name: string
  position: 'forward' | 'midfielder' | 'defender' | 'goalkeeper' | 'winger'
  age: number
  nationality: string
  club: string
  marketValueLabel: string // e.g., "15M€", "30-40M€"
  strengths: string[]
  risks: string[]
  photo: string
  tags: string[] // e.g., "pace", "playmaker", "defensive", "creative"
  highlightsText: string
}

export interface MercatoCandidate {
  windowId: string
  playerIds: string[]
}

export interface SeedVote {
  windowId: string
  playerId: string
  votes: number // base vote count
}

export interface UserVote {
  windowId: string
  playerId: string
  updatedAt: string // ISO string
}

export interface VoteTally {
  playerId: string
  votes: number
  percentage: number
}

export interface ParticipationStats {
  windowId: string
  totalVotes: number
  uniqueVoters: number
  milestones: number[] // e.g., [1000, 5000, 10000]
  reachedMilestones: number[]
}

// Mercato Donation/Crowdfunding Types
export interface MercatoDonation {
  id: string
  windowId: string
  userId: string // deviceId or user handle
  userName?: string // optional display name
  amount: number // in euros
  playerId?: string // optional: donate specifically for a player
  message?: string // optional message from donor
  createdAt: string // ISO string
  isAnonymous?: boolean
}

export interface MercatoCrowdfunding {
  windowId: string
  targetAmount: number // 1,000,000 euros
  currentAmount: number
  donorCount: number
  startDate: string // ISO string
  endDate: string // ISO string (same as window end)
  recentDonations: MercatoDonation[]
  topDonors: Array<{ userId: string; userName?: string; totalAmount: number; isAnonymous: boolean }>
}

// User Profile Types
export interface UserProfile {
  id: string
  handle: string // username/handle
  displayName: string
  bio?: string
  profilePicture?: string // URL
  coverImage?: string // URL
  location?: string
  joinedDate: string // ISO string
  favoriteSport?: 'football' | 'handball' | 'basketball' | 'volleyball'
  favoritePlayer?: string
  stats: {
    postsCount: number
    friendsCount: number
    followersCount: number
    followingCount: number
  }
  badges?: string[] // e.g., ["premium", "veteran", "top-fan"]
  isVerified?: boolean
  privacySettings?: {
    showEmail: boolean
    showLocation: boolean
    allowMessages: 'everyone' | 'friends' | 'none'
  }
}

export interface FeedPost {
  id: string
  userId: string
  author: {
    id: string
    handle: string
    displayName: string
    profilePicture?: string
    isVerified?: boolean
  }
  content: string
  images?: string[] // URLs
  createdAt: string // ISO string
  updatedAt?: string // ISO string
  likes: number
  comments: number
  shares: number
  likedBy: string[] // user IDs who liked
  tags?: string[] // hashtags
  mentions?: string[] // @mentions
  type?: 'text' | 'image' | 'video' | 'poll' | 'event'
  location?: string
  visibility: 'public' | 'friends' | 'private'
}

export interface PostComment {
  id: string
  postId: string
  userId: string
  author: {
    id: string
    handle: string
    displayName: string
    profilePicture?: string
  }
  content: string
  createdAt: string // ISO string
  likes: number
  likedBy: string[]
}

export interface Friend {
  id: string
  userId: string
  friendId: string
  status: 'pending' | 'accepted' | 'blocked'
  requestedBy: string // userId who sent request
  createdAt: string // ISO string
  acceptedAt?: string // ISO string
  friendInfo: {
    id: string
    handle: string
    displayName: string
    profilePicture?: string
    isOnline?: boolean
    lastSeen?: string
    isVerified?: boolean
    bio?: string
  }
}

export interface ChatMessage {
  id: string
  chatId: string
  senderId: string
  recipientId: string
  content: string
  type: 'text' | 'image' | 'video' | 'file'
  mediaUrl?: string
  createdAt: string // ISO string
  readAt?: string // ISO string
  isRead: boolean
  senderInfo?: {
    id: string
    handle: string
    displayName: string
    profilePicture?: string
  }
}

export interface ChatConversation {
  id: string // combination of userIds sorted: "user1-user2" where user1 < user2
  participantIds: [string, string] // sorted
  lastMessage?: ChatMessage
  unreadCount: number // for current user
  updatedAt: string // ISO string
  participantInfo: {
    id: string
    handle: string
    displayName: string
    profilePicture?: string
    isOnline?: boolean
    lastSeen?: string
    isVerified?: boolean
  }
}

// Local Storage Keys
export const STORAGE_KEYS = {
  FAN_PROFILE: 'ob_fan_profile',
  FAN_POINTS: 'ob_fan_points',
  STREAK: 'ob_streak',
  COMPLETED_CHALLENGES: 'ob_completed_challenges',
  STORY_PROGRESS: 'ob_story_progress',
  FITNESS_LOGS: 'ob_fitness_logs',
  USER_HANDLE: 'ob_user_handle',
  LAST_VISIT: 'ob_last_visit',
  UNLOCKED_AR: 'ob_unlocked_ar',
  GALLERY_POSTS: 'ob_gallery_posts',
  MUSEUM_TOUR_PROGRESS: 'ob_museum_tour_progress',
  CARPOOL_POSTS: 'ob_carpool_posts',
  CARPOOL_BOOKINGS: 'ob_carpool_bookings',
  MERCATO_VOTES: 'ob_mercato_votes',
  MERCATO_PARTICIPATION: 'ob_mercato_participation',
  MERCATO_LAST_VOTE: 'ob_mercato_last_vote',
  MERCATO_DONATIONS: 'ob_mercato_donations',
  USER_PROFILE: 'ob_user_profile',
  USER_POSTS: 'ob_user_posts',
  USER_FRIENDS: 'ob_user_friends',
  USER_MESSAGES: 'ob_user_messages',
  USER_CHATS: 'ob_user_chats',
  DEVICE_ID: 'ob_device_id',
  GAME_SESSIONS: 'ob_game_sessions',
  LIVE_MATCHES: 'ob_live_matches',
  GAME_HISTORY: 'ob_game_history',
  BEST_SCORES: 'ob_best_scores',
  MATCHMAKING_QUEUE: 'ob_matchmaking_queue'
} as const


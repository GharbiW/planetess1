"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

type Language = "ar" | "fr"
type Direction = "rtl" | "ltr"

interface LanguageContextType {
  language: Language
  direction: Direction
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const translations: Record<Language, Record<string, string>> = {
  ar: {
    // Navigation
    home: "الرئيسية",
    live: "مباشر",
    matches: "المباريات",
    goToStadium: "تنقّل",
    media: "الوسائط",
    community: "المجتمع",
    club: "النادي",
    news: "الأخبار",
    shop: "المتجر",
    reels: "الريلز",
    rooms: "الغرف الصوتية",
    stories: "القصص",
    profile: "الملف الشخصي",
    assistant: "المساعد",
    stadium: "الملعب",
    subscription: "الاشتراك",
    menu: "القائمة",

    // Common
    back: "رجوع",
    watchNow: "شاهد الآن",
    liveNow: "مباشر الآن",
    subscribe: "اشترك الآن",
    premium: "مميز",
    free: "مجاني",
    new: "جديد",
    viewAll: "عرض الكل",

    // Home
    welcomeBack: "مرحباً بعودتك",
    nextMatch: "المباراة القادمة",
    kickoffIn: "الانطلاق خلال",
    fansOnline: "مشجع متصل",
    liveStreams: "بث مباشر",

    // Club
    etoileDuSahel: "النجم الساحلي",
    officialApp: "التطبيق الرسمي",
    since1925: "منذ 1925",

    // Features
    exclusiveContent: "محتوى حصري",
    behindTheScenes: "كواليس النادي",
    podcast: "البودكاست",
    fanCommunity: "مجتمع المشجعين",
    matchCenter: "مركز المباريات",
    clubHistory: "تاريخ النادي",
    shopTickets: "المتجر والتذاكر",
    mercatoVote: "تصويت الميركاتو",
    gameRoom: "قاعة الألعاب",
    aiAssistant: "المساعد الذكي",
    stadiumMode: "وضع الملعب",
    museum: "المتحف",

    // Stats
    leaguePosition: "المركز",
    goalsScored: "الأهداف",
    lastGames: "آخر 3 مباريات",

    // Subscription
    unlockEverything: "افتح كل المحتوى",
    getExclusiveAccess: "احصل على وصول حصري",

    // Language
    language: "اللغة",
    arabic: "العربية",
    french: "Français",
    english: "English",

    // Daily Challenges
    dailyChallenges: "تحديات يومية",
    challenges: "التحديات",
    leaderboard: "الترتيب",
    groupChat: "الدردشة الجماعية",
    historyQuiz: "اختبار التاريخ",
    quizDescription: "أجب عن سؤال اليوم عن تاريخ النادي",
    matchPrediction: "توقع المباراة",
    predictionDescription: "توقع نتيجة المباراة القادمة",
    formationGame: "لعبة التشكيلة",
    formationDescription: "أعد تشكيل الفريق الأسطوري",
    fanPoints: "نقاط المشجع",
    dailyStreak: "سلسلة يومية",
    days: "يوم",
    todayProgress: "تقدم اليوم",
    completed: "مكتمل",
    completeAllBonus: "أكمل جميع التحديات للحصول على مكافأة إضافية!",
    points: "نقطة",
    todayQuiz: "اختبار اليوم",
    quizQuestion1: "في أي عام فاز النجم الساحلي بأول دوري أبطال أفريقيا؟",
    quizOption1: "2005",
    quizOption2: "2007",
    quizOption3: "2010",
    quizOption4: "2015",
    submitAnswer: "إرسال الإجابة",
    correct: "صحيح!",
    incorrect: "خطأ! الإجابة الصحيحة هي 2007",
    whoWins: "من سيفوز؟",
    draw: "تعادل",
    confirmPrediction: "تأكيد التوقع",
    formationInstructions: "اضغط على المراكز لاختيار التشكيلة الأفضل",
    submitFormation: "إرسال التشكيلة",
    topFans: "أفضل المشجعين",
    dayStreak: "يوم متتالي",
    yourStats: "إحصائياتك",
    quizzesWon: "اختبارات صحيحة",
    accuracy: "الدقة",
    challengeChat: "دردشة التحديات",
    online: "متصل",
    chatMsg1: "من يعرف إجابة سؤال اليوم؟ 🤔",
    chatMsg2: "2007 بالتأكيد! كانت سنة أسطورية",
    chatMsg3: "أنا متأكد ESS سيفوز اليوم 💪",
    newQuizAvailable: "اختبار جديد متاح!",
    typeMessage: "اكتب رسالة...",
    done: "تم",
    you: "أنت",

    // Sports sections
    football: "كرة القدم",
    handball: "كرة اليد",
    basketball: "كرة السلة",
    volleyball: "الكرة الطائرة",

    // Players & Staff
    players: "اللاعبون",
    staff: "الطاقم الفني",
    squad: "الفريق",
    seasonSelect: "اختر الموسم",
    playerProfile: "ملف اللاعب",
    staffProfile: "ملف المدرب",
    position: "المركز",
    nationality: "الجنسية",
    age: "العمر",
    height: "الطول",
    weight: "الوزن",
    marketValue: "القيمة السوقية",
    contractUntil: "العقد حتى",
    statistics: "الإحصائيات",
    appearances: "المشاركات",
    goals: "الأهداف",
    assists: "التمريرات الحاسمة",
    minutesPlayed: "الدقائق",
    yellowCards: "البطاقات الصفراء",
    redCards: "البطاقات الحمراء",
    cleanSheets: "شباك نظيفة",
    saves: "التصديات",
    passAccuracy: "دقة التمرير",
    tackles: "التدخلات",
    interceptions: "الاعتراضات",
    goalkeeper: "حارس مرمى",
    defender: "مدافع",
    midfielder: "وسط",
    forward: "مهاجم",
    headCoach: "المدرب الرئيسي",
    assistantCoach: "مدرب مساعد",
    goalkeeperCoach: "مدرب الحراس",
    fitnessCoach: "مدرب اللياقة",
    years: "سنة",

    // Matches
    matchHistory: "سجل المباريات",
    calendar: "الجدول",
    standings: "الترتيب",
    upcoming: "القادمة",
    results: "النتائج",
    allMatches: "كل المباريات",
    league: "الدوري",
    cup: "الكأس",
    continental: "قاري",
    friendly: "ودية",
    win: "فوز",
    loss: "خسارة",
    played: "لعب",
    won: "فاز",
    drawn: "تعادل",
    lost: "خسر",
    goalsFor: "له",
    goalsAgainst: "عليه",
    goalDifference: "الفارق",
    pts: "نقاط",
    form: "الفورم",
    vs: "ضد",
    ft: "النتيجة النهائية",
    ht: "الشوط الأول",
    venue: "الملعب",
    referee: "الحكم",
    attendance: "الحضور",
    scorer: "الهداف",

    // Match Details
    details: "التفاصيل",
    lineups: "التشكيلة",
    stats: "الإحصائيات",
    matchEvents: "أحداث المباراة",
    possession: "الاستحواذ",
    totalShots: "إجمالي التسديدات",
    shotsOnTarget: "تسديدات على المرمى",
    corners: "الركنيات",
    fouls: "الأخطاء",
    offsides: "التسلل",

    // Dashboard
    quickAccess: "وصول سريع",
    allTools: "جميع الأدوات",
    sportsSection: "الأقسام الرياضية",
  },
  fr: {
    // Navigation
    home: "Accueil",
    live: "En Direct",
    matches: "Matchs",
    goToStadium: "Déplaci",
    media: "Médias",
    community: "Communauté",
    club: "Club",
    news: "Actualités",
    shop: "Boutique",
    reels: "Reels",
    rooms: "Salles Audio",
    stories: "Stories",
    profile: "Profil",
    assistant: "Assistant",
    stadium: "Stade",
    subscription: "Abonnement",
    menu: "Menu",

    // Common
    back: "Retour",
    watchNow: "Regarder",
    liveNow: "En Direct",
    subscribe: "S'abonner",
    premium: "Premium",
    free: "Gratuit",
    new: "Nouveau",
    viewAll: "Voir Tout",

    // Home
    welcomeBack: "Bon Retour",
    nextMatch: "Prochain Match",
    kickoffIn: "Coup d'envoi dans",
    fansOnline: "fans en ligne",
    liveStreams: "streams en direct",

    // Club
    etoileDuSahel: "Étoile du Sahel",
    officialApp: "Application Officielle",
    since1925: "Depuis 1925",

    // Features
    exclusiveContent: "Contenu Exclusif",
    behindTheScenes: "Coulisses",
    podcast: "Podcast",
    fanCommunity: "Communauté des Fans",
    matchCenter: "Centre des Matchs",
    clubHistory: "Histoire du Club",
    shopTickets: "Boutique & Billets",
    mercatoVote: "Mercato Vote",
    gameRoom: "Game Room",
    aiAssistant: "Assistant IA",
    stadiumMode: "Mode Stade",
    museum: "Musée Virtuel",

    // Stats
    leaguePosition: "Position",
    goalsScored: "Buts",
    lastGames: "3 Derniers Matchs",

    // Subscription
    unlockEverything: "Débloquez Tout",
    getExclusiveAccess: "Accès exclusif au contenu",

    // Language
    language: "Langue",
    arabic: "العربية",
    french: "Français",
    english: "English",

    // Daily Challenges
    dailyChallenges: "Défis Quotidiens",
    challenges: "Défis",
    leaderboard: "Classement",
    groupChat: "Chat de Groupe",
    historyQuiz: "Quiz Histoire",
    quizDescription: "Répondez à la question du jour sur l'histoire du club",
    matchPrediction: "Prédiction du Match",
    predictionDescription: "Prédisez le résultat du prochain match",
    formationGame: "Jeu de Formation",
    formationDescription: "Reconstituez la formation légendaire",
    fanPoints: "Points Fan",
    dailyStreak: "Série quotidienne",
    days: "jours",
    todayProgress: "Progrès du jour",
    completed: "complété",
    completeAllBonus: "Complétez tous les défis pour un bonus!",
    points: "pts",
    todayQuiz: "Quiz du Jour",
    quizQuestion1: "En quelle année l'ESS a-t-il remporté sa première Ligue des Champions?",
    quizOption1: "2005",
    quizOption2: "2007",
    quizOption3: "2010",
    quizOption4: "2015",
    submitAnswer: "Soumettre",
    correct: "Correct!",
    incorrect: "Incorrect! La réponse était 2007",
    whoWins: "Qui va gagner?",
    draw: "Match Nul",
    confirmPrediction: "Confirmer",
    formationInstructions: "Appuyez sur les positions pour sélectionner la meilleure formation",
    submitFormation: "Soumettre",
    topFans: "Top Fans",
    dayStreak: "jours de suite",
    yourStats: "Vos Stats",
    quizzesWon: "Quiz gagnés",
    accuracy: "Précision",
    challengeChat: "Chat des Défis",
    online: "en ligne",
    chatMsg1: "Qui connaît la réponse du quiz? 🤔",
    chatMsg2: "2007 c'est sûr! Une année légendaire",
    chatMsg3: "ESS va gagner aujourd'hui 💪",
    newQuizAvailable: "Nouveau quiz disponible!",
    typeMessage: "Écrire un message...",
    done: "Fait",
    you: "Vous",

    // Sports sections
    football: "Football",
    handball: "Handball",
    basketball: "Basketball",
    volleyball: "Volleyball",

    // Players & Staff
    players: "Joueurs",
    staff: "Staff",
    squad: "Effectif",
    seasonSelect: "Choisir la saison",
    playerProfile: "Profil du joueur",
    staffProfile: "Profil du coach",
    position: "Poste",
    nationality: "Nationalité",
    age: "Âge",
    height: "Taille",
    weight: "Poids",
    marketValue: "Valeur marchande",
    contractUntil: "Contrat jusqu'à",
    statistics: "Statistiques",
    appearances: "Matchs joués",
    goals: "Buts",
    assists: "Passes décisives",
    minutesPlayed: "Minutes jouées",
    yellowCards: "Cartons jaunes",
    redCards: "Cartons rouges",
    cleanSheets: "Clean sheets",
    saves: "Arrêts",
    passAccuracy: "Précision passes",
    tackles: "Tacles",
    interceptions: "Interceptions",
    goalkeeper: "Gardien",
    defender: "Défenseur",
    midfielder: "Milieu",
    forward: "Attaquant",
    headCoach: "Entraîneur principal",
    assistantCoach: "Entraîneur adjoint",
    goalkeeperCoach: "Entraîneur des gardiens",
    fitnessCoach: "Préparateur physique",
    years: "ans",

    // Matches
    matchHistory: "Historique des matchs",
    calendar: "Calendrier",
    standings: "Classement",
    upcoming: "À venir",
    results: "Résultats",
    allMatches: "Tous les matchs",
    league: "Championnat",
    cup: "Coupe",
    continental: "Continental",
    friendly: "Amical",
    win: "Victoire",
    loss: "Défaite",
    played: "J",
    won: "G",
    drawn: "N",
    lost: "P",
    goalsFor: "BP",
    goalsAgainst: "BC",
    goalDifference: "Diff",
    pts: "Pts",
    form: "Forme",
    vs: "vs",
    ft: "Score final",
    ht: "Mi-temps",
    venue: "Stade",
    referee: "Arbitre",
    attendance: "Affluence",
    scorer: "Buteur",

    // Match Details
    details: "Détails",
    lineups: "Compositions",
    stats: "Statistiques",
    matchEvents: "Événements",
    possession: "Possession",
    totalShots: "Tirs totaux",
    shotsOnTarget: "Tirs cadrés",
    corners: "Corners",
    fouls: "Fautes",
    offsides: "Hors-jeu",

    // Dashboard
    quickAccess: "Accès rapide",
    allTools: "Tous les outils",
    sportsSection: "Sections sportives",
  },
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("fr")

  const direction: Direction = language === "ar" ? "rtl" : "ltr"

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    if (typeof window !== "undefined") {
      localStorage.setItem("ess-language", lang)
    }
  }

  const t = (key: string): string => {
    return translations[language][key] || key
  }

  useEffect(() => {
    const saved = localStorage.getItem("ess-language") as Language
    if (saved && (saved === "ar" || saved === "fr") && translations[saved]) {
      setLanguageState(saved)
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = direction
  }, [language, direction])

  return <LanguageContext.Provider value={{ language, direction, setLanguage, t }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}

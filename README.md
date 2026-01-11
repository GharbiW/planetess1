# Olympique Bleu - Fan Museum & Engagement Platform

Application Next.js complète de musée sportif virtuel avec fonctionnalités d'engagement pour les fans.

## 🎯 Vue d'ensemble

Cette application est un **Musée Sportif Virtuel** complet avec 8 modules d'engagement:
- Musée virtuel interactif
- Défis quotidiens
- Story Mode immersif
- Fitness Tracker
- Simulateur de match
- Forums communautaires
- Galerie collaborative
- Moments AR
- Deep Dive historique
- Système de points et classements

## 🏗️ Structure du Projet

```
├── app/                    # Pages Next.js (App Router)
│   ├── museum/            # Module musée
│   ├── daily/             # Défis quotidiens
│   ├── leaderboard/       # Classements
│   └── ...                # Autres modules
├── components/
│   ├── fan/               # Composants spécifiques fan
│   │   ├── app-shell.tsx  # Layout principal
│   │   └── points-badge.tsx
│   └── ui/                # Composants shadcn/ui
├── src/
│   ├── data/              # Données JSON (mock)
│   │   ├── clubProfile.json
│   │   ├── museumRooms.json
│   │   ├── exhibits.json
│   │   ├── legendsMatches.json
│   │   ├── dailyChallenges.json
│   │   ├── playerRoutines.json
│   │   ├── statsPlayers.json
│   │   └── communitySeed.json
│   ├── types/             # Types TypeScript
│   │   └── index.ts
│   └── lib/
│       ├── repo/          # Repository layer (abstraction data)
│       │   ├── data.ts
│       │   ├── fanProfile.ts
│       │   ├── challenges.ts
│       │   └── leaderboard.ts
│       └── ai/            # Moteur IA (deterministe MVP)
│           └── engine.ts
└── lib/                   # Utils partagés
    └── utils.ts
```

## 🚀 Démarrage Rapide

### Prérequis
- Node.js 18+
- npm ou pnpm

### Installation

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000)

## ✨ Fonctionnalités Implémentées

### ✅ Infrastructure
- [x] Structure de données JSON complète (club fictif "Olympique Bleu")
- [x] Types TypeScript complets
- [x] Repository layer abstrait (prêt pour DB future)
- [x] Moteur IA deterministe local
- [x] Système de stockage local (localStorage)
- [x] AppShell avec navigation complète

### ✅ Système de Points Fan
- [x] Profil utilisateur avec points, niveau, rang
- [x] Système de streak (série de jours consécutifs)
- [x] Badges déblocables
- [x] Calcul automatique du rang selon les points
- [x] Points Badge visible partout

### ✅ Leaderboard
- [x] Classement global par points
- [x] Classement par série (streak)
- [x] Seed avec utilisateurs fictifs
- [x] Position utilisateur mise en évidence

### ✅ Musée Virtuel
- [x] 4 salles thématiques
  - Hall des Légendes
  - Tactiques & Évolutions
  - Objets Iconiques
  - Culture Supporters
- [x] 24+ exhibits avec détails complets
- [x] Navigation rooms → exhibits
- [x] Metadata complète (année, type, trivia)
- [x] Interface visite guidée (structure)

### ✅ Défis Quotidiens
- [x] Challenge différent chaque jour (deterministe)
- [x] Types: quiz, predictions, formation, trivia
- [x] Système de points selon difficulté
- [x] Historique des challenges complétés
- [x] Progression hebdomadaire
- [x] Streak tracking

### 🚧 À Finaliser

Les modules suivants ont la structure et les données mais nécessitent les pages:

- **Story Mode**: Chapitres basés sur matchs légendaires
- **Fitness Tracker**: Routines inspirées des joueurs
- **Match Simulator**: Simulation DIY avec stats
- **Forums**: Avec modération IA
- **Gallery**: Upload et vote collaboratif
- **AR Moments**: Overlay caméra + déblocables
- **Deep Dive**: Timeline + recherche + IA explain

## 📊 Données & Contenu

### Club Fictif
- **Nom**: Olympique Bleu (OB)
- **Fondé**: 1925
- **Stade**: Stade des Lumières (45000 places)
- **Palmarès**: 12 titres nationaux, 8 coupes, 3 trophées internationaux

### Contenu du Musée
- **4 salles** avec thématiques distinctes
- **24 exhibits** incluant:
  - 6 légendes (joueurs/entraîneurs)
  - 6 évolutions tactiques
  - 6 objets iconiques
  - 6 éléments culture supporters
- **5 matchs légendaires** avec moments clés

### Challenges
- 8 templates de défis variés
- Quiz histoire, tactiques, culture
- Predictions amusantes (sans paris)
- Formation puzzles

## 🎨 Design & UX

- **Responsive**: Mobile-first avec adaptation desktop
- **Dark mode**: Support complet
- **Animations**: Transitions fluides avec Tailwind
- **Composants**: shadcn/ui pour cohérence
- **Thème**: Bleu (#0066cc) + Accent doré (#ffcc00)

## 🔧 Technologies

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript (strict)
- **Styling**: Tailwind CSS
- **Components**: shadcn/ui
- **Icons**: Lucide React
- **Storage**: localStorage (offline-ready)
- **State**: React hooks + localStorage sync

## 💾 Gestion des Données

### Repository Pattern
Toutes les données passent par des repositories:
- `dataRepo`: Accès aux données statiques (JSON)
- `fanProfileRepo`: Gestion profil utilisateur
- `challengeRepo`: Gestion des challenges
- `leaderboardRepo`: Classements

### Migration Future DB
Le repository layer peut être remplacé par:
- Supabase
- Firebase
- PostgreSQL
- MongoDB

Exemple:
```typescript
// Actuel (localStorage)
fanProfileRepo.getCurrentProfile()

// Future (DB)
class SupabaseFanProfileRepo extends FanProfileRepository {
  async getCurrentProfile() {
    return await supabase.from('profiles').select()
  }
}
```

## 🤖 Moteur IA

### MVP Implementation
Le moteur IA (`src/lib/ai/engine.ts`) fonctionne en local avec:
- Génération de défis deterministe
- Modération basée sur règles
- Explications par recherche keywords
- Simulation de matchs avec stats

### Upgrade Optionnel
Si `OPENAI_API_KEY` présent, créer `/api/ai` endpoint pour:
- Génération dynamique de story nodes
- Modération avancée
- Explications contextuelles enrichies

## 🎮 Points & Progression

### Système de Niveaux
| Points | Rang | Niveau |
|--------|------|--------|
| 0-99 | Nouveau Supporter | 1 |
| 100-499 | Fan Engagé | 2 |
| 500-999 | Supporter Passionné | 3 |
| 1000-2499 | Ultra Bleu | 4 |
| 2500+ | Légende Vivante | 5 |

### Gains de Points
- Challenge facile: 10 pts
- Challenge moyen: 15 pts
- Challenge difficile: 20-25 pts
- Visite musée: 5 pts/exhibit
- Bonus streak: +10% tous les 7 jours

## 🔐 Sécurité & Privacy

- ❌ **Pas de données personnelles** collectées
- ❌ **Pas de compte requis** (pseudo local optionnel)
- ❌ **Pas de tracking** externe
- ✅ **Tout en localStorage** (données dans le navigateur)
- ✅ **Modération** des contenus toxiques

## 📱 Fonctionnement Offline

L'app fonctionne **entièrement offline**:
- Données JSON embarquées
- Pas d'API externe requise
- localStorage pour persistance
- Service worker possible (à ajouter)

## 🌍 Internationalisation

Structure prête pour i18n:
- Fichiers JSON séparables par langue
- Types supportent multilingue
- FR par défaut dans MVP

## 🧪 Testing

```bash
# Linter
npm run lint

# Build test
npm run build
```

## 📝 TODO

### Priorité Haute
- [ ] Créer pages Story Mode
- [ ] Créer pages Fitness
- [ ] Créer pages Simulator
- [ ] Créer pages Forums
- [ ] Créer pages Gallery
- [ ] Créer pages AR
- [ ] Créer pages Deep Dive

### Priorité Moyenne
- [ ] Mode visite guidée (narration)
- [ ] Ask the guide (par exhibit)
- [ ] Animations transitions pages
- [ ] Toast notifications système
- [ ] Empty states polish

### Optimisations
- [ ] Service Worker pour offline
- [ ] Image optimization
- [ ] Code splitting routes
- [ ] PWA manifest

## 📄 License

Projet de démonstration - Usage éducatif

## 🙏 Crédits

- Framework: Next.js
- UI Components: shadcn/ui
- Icons: Lucide
- Club fictif: Olympique Bleu (création originale)

---

**Note**: Cette application est une démonstration technique. Le club "Olympique Bleu" est entièrement fictif. Aucune donnée réelle de clubs existants n'est utilisée.


# Guide d'Implémentation des Modules Restants

## Vue d'ensemble

Les 7 modules suivants ont leur structure de données, types, et pages "Coming Soon". Ce guide vous aide à les finaliser.

## 1. Story Mode (/story)

### Données disponibles
- `legendsMatches.json` - 5 matchs mythiques
- Types: `StoryChapter`, `StoryNode`, `StoryChoice`, `StoryProgress`
- Repository: `dataRepo.getLegendMatches()`
- IA: `aiEngine.generateStoryNode()`

### À implémenter
1. Créer `/app/story/chapters/page.tsx`
2. Liste des chapitres basés sur `legendsMatches`
3. Créer `/app/story/chapters/[chapterId]/page.tsx`
4. Afficher nodes avec choix multiples
5. Stocker progression dans localStorage
6. Attribuer points selon choix

### Exemple structure
```typescript
const [currentNode, setCurrentNode] = useState<StoryNode>(...)
const [progress, setProgress] = useState<StoryProgress>(...)

const handleChoice = (choice: StoryChoice) => {
  // Award points
  fanProfileRepo.addPoints(choice.consequences.points, 'Story choice')
  
  // Update progress
  // Navigate to next node
}
```

## 2. Fitness Tracker (/fitness)

### Données disponibles
- `playerRoutines.json` - 6 routines
- Types: `PlayerRoutine`, `FitnessLog`
- Repository: `dataRepo.getPlayerRoutines()`
- IA: `aiEngine.generateFitnessTip()`

### À implémenter
1. Liste des routines disponibles
2. Formulaire pour logger activité manuelle
3. Graphe hebdomadaire (recharts ou similar)
4. Calculateur calories
5. Tips personnalisés selon niveau
6. Stockage logs dans localStorage

### Exemple structure
```typescript
interface FitnessLog {
  date: string
  type: 'run' | 'workout' | 'steps'
  duration?: number
  distance?: number
  calories?: number
}

// Store in localStorage
const STORAGE_KEY = 'ob_fitness_logs'
```

## 3. Match Simulator (/simulator)

### Données disponibles
- `statsPlayers.json` - 8 joueurs
- IA: `aiEngine.simulateMatch()`

### À implémenter
1. Sélecteur équipe A (5 joueurs min)
2. Sélecteur équipe B (5 joueurs min)
3. Choix tactique (dropdown)
4. Bouton "Simuler"
5. Affichage résultat avec événements
6. Option partage forum

### Exemple appel
```typescript
const result = aiEngine.simulateMatch(
  teamAPlayers,  // ['player-1', 'player-2', ...]
  teamBPlayers,
  'offensive',   // tactics
  'defensive'
)

// result = { scoreA, scoreB, events: [...] }
```

## 4. Forums (/forums)

### Données disponibles
- `communitySeed.json` - 8 posts
- Types: `CommunityPost`, `ForumThread`
- IA: `aiEngine.moderatePost()`

### À implémenter
1. Liste des catégories (tactique, mercato, histoire, culture)
2. Liste threads par catégorie
3. Page thread avec replies
4. Formulaire nouveau post
5. Modération automatique
6. Système upvote

### Exemple modération
```typescript
const moderation = aiEngine.moderatePost(userInput)

if (!moderation.ok) {
  toast({
    title: "Message refusé",
    description: moderation.reasons.join(', '),
    variant: "destructive"
  })
  
  // Show suggested rewrite
  setSuggestedText(moderation.suggestedRewrite)
}
```

## 5. Gallery (/gallery)

### Données disponibles
- `communitySeed.json` - 3 artworks
- Types: `CommunityPost` (type: 'artwork' | 'photo')

### À implémenter
1. Grid galerie avec filter (art/photo)
2. Upload dialog (base64 ou URL)
3. Page artwork détail
4. Système de votes
5. Commentaires
6. Top du jour/semaine

### Exemple upload
```typescript
const handleUpload = (file: File) => {
  const reader = new FileReader()
  reader.onload = (e) => {
    const base64 = e.target?.result
    // Store in localStorage avec limit taille
    const artworks = JSON.parse(localStorage.getItem('ob_gallery_posts') || '[]')
    artworks.push({
      id: crypto.randomUUID(),
      imageUrl: base64,
      userId: profile.userId,
      timestamp: new Date().toISOString(),
      likes: 0
    })
    localStorage.setItem('ob_gallery_posts', JSON.stringify(artworks))
  }
  reader.readAsDataURL(file)
}
```

## 6. AR Moments (/ar)

### Données nécessaires
Créer `arMoments.json`:
```json
[
  {
    "id": "moment-1",
    "title": "But légendaire 1979",
    "overlayImage": "/overlay-goal-1979.png",
    "unlockRequirement": { "type": "challenges", "value": 3 }
  }
]
```

### À implémenter
1. Demander permission caméra
2. Afficher stream vidéo
3. Liste moments (locked/unlocked)
4. Overlay SVG/PNG sur vidéo
5. Capture screenshot (canvas)
6. Système unlock

### Exemple caméra
```typescript
const [stream, setStream] = useState<MediaStream | null>(null)

useEffect(() => {
  navigator.mediaDevices.getUserMedia({ video: true })
    .then(setStream)
    .catch(console.error)
}, [])

return (
  <video ref={videoRef} autoPlay playsInline />
  {selectedMoment && (
    <img src={selectedMoment.overlayImage} className="absolute overlay" />
  )}
)
```

## 7. Deep Dive (/deep-dive)

### Données disponibles
- Repository: `dataRepo.getTimelineEvents()`
- IA: `aiEngine.explainDeepDive()`

### À implémenter
1. Timeline verticale (année sur axe Y)
2. Events: exhibits + matchs + rooms
3. Search bar avec filtres
4. Mode "Explain": query + sources → answer
5. Contribution fans (formulaire)

### Exemple timeline
```typescript
const events = dataRepo.getTimelineEvents()
// Returns: [{ date, title, type, id }, ...]

// Group by year
const byYear = events.reduce((acc, event) => {
  const year = new Date(event.date).getFullYear()
  if (!acc[year]) acc[year] = []
  acc[year].push(event)
  return acc
}, {})

// Render timeline
Object.entries(byYear).map(([year, events]) => (
  <TimelineYear key={year} year={year} events={events} />
))
```

## Patterns Communs

### 1. Attribuer des points
```typescript
fanProfileRepo.addPoints(points, reason)
window.dispatchEvent(new Event('pointsUpdated'))
```

### 2. Stocker données utilisateur
```typescript
const STORAGE_KEY = 'ob_module_data'
localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
```

### 3. Utiliser IA engine
```typescript
import { aiEngine } from '@/lib/ai/engine'

// Modération
const mod = aiEngine.moderatePost(text)

// Explication
const answer = aiEngine.explainDeepDive({ query, sources })

// Tips fitness
const tip = aiEngine.generateFitnessTip(level, activity)
```

### 4. Navigation avec AppShell
Toutes vos pages doivent être wrappées:
```typescript
import { AppShell } from '@/components/fan/app-shell'

export default function MyPage() {
  return (
    <AppShell>
      {/* Your content */}
    </AppShell>
  )
}
```

## Composants UI Utiles

Déjà disponibles via shadcn/ui:
- `Card`, `Badge`, `Button`
- `Dialog`, `Sheet`, `Tabs`
- `Form`, `Input`, `Textarea`
- `Progress`, `Slider`
- `Avatar`, `Separator`
- `Toast` (via useToast hook)

## Bonnes Pratiques

1. **Types**: Toujours typer vos states et props
2. **Loading**: Ajouter états loading pour UX
3. **Errors**: Gérer les cas d'erreur
4. **Empty states**: Afficher message si pas de données
5. **Responsiveness**: Tester mobile + desktop
6. **Accessibility**: Labels, aria-*, keyboard nav

## Checklist Par Module

Avant de considérer un module "terminé":
- [ ] Page principale fonctionne
- [ ] Interactions donnent des points
- [ ] Données persistent dans localStorage
- [ ] Navigation breadcrumb/retour
- [ ] Empty states gérés
- [ ] Responsive mobile
- [ ] 0 linter errors
- [ ] Toast feedback utilisateur

---

**Tous les outils sont en place, il ne reste que l'implémentation des UI!** 🚀


# Quick Start - Olympique Bleu Fan Museum

## Installation & Lancement

```bash
# 1. Installer les dépendances
npm install

# 2. Lancer le serveur de développement
npm run dev

# 3. Ouvrir dans le navigateur
# http://localhost:3000
```

## Navigation Rapide

### Modules Fonctionnels
- **Home**: `/home` - Page d'accueil existante
- **Musée**: `/museum` - Entrée du musée virtuel
- **Salles**: `/museum/rooms` - Liste des 4 salles
- **Défis**: `/daily` - Challenge quotidien
- **Classement**: `/leaderboard` - Top players

### Test du Flow Complet

1. **Commencer par le musée**
   - Aller sur `/museum`
   - Cliquer "Découvrir les salles"
   - Choisir "Hall des Légendes"
   - Cliquer sur un exhibit (ex: "Jean Marceau")
   - Observer: +5 points gagnés automatiquement

2. **Compléter un défi**
   - Aller sur `/daily`
   - Répondre au quiz du jour
   - Observer: +10/15/20 points selon difficulté
   - Streak augmente si visite quotidienne

3. **Voir le classement**
   - Aller sur `/leaderboard`
   - Votre position s'affiche parmi les joueurs seed
   - Toggle "Par Série" pour voir streak leaderboard

## Structure des Points

- Visite exhibit: **+5 points**
- Challenge facile: **+10 points**
- Challenge moyen: **+15 points**
- Challenge difficile: **+20-25 points**

## Niveaux & Rangs

| Points | Rang |
|--------|------|
| 0-99 | Nouveau Supporter |
| 100-499 | Fan Engagé |
| 500-999 | Supporter Passionné |
| 1000-2499 | Ultra Bleu |
| 2500+ | Légende Vivante |

## localStorage Keys

Données stockées dans le navigateur:
- `ob_fan_profile` - Profil utilisateur complet
- `ob_completed_challenges` - Historique challenges
- `ob_last_visit` - Pour calcul streak

**Reset**: Vider localStorage pour recommencer à zéro

## Personnalisation

### Changer le pseudo
```typescript
import { fanProfileRepo } from '@/lib/repo/fanProfile'
fanProfileRepo.setUsername("VotrePseudo")
```

### Ajouter des points manuellement (dev)
```typescript
import { fanProfileRepo } from '@/lib/repo/fanProfile'
fanProfileRepo.addPoints(100, "Test")
window.dispatchEvent(new Event('pointsUpdated'))
```

## Modules "Coming Soon"

Ces pages existent mais affichent une page de placeholder:
- `/story` - Story Mode
- `/fitness` - Fitness Tracker
- `/simulator` - Match Simulator
- `/forums` - Forums
- `/gallery` - Fan Art Gallery
- `/ar` - AR Moments
- `/deep-dive` - Deep Dive

Voir `MODULES_IMPLEMENTATION_GUIDE.md` pour les implémenter.

## Contenu Disponible

### Musée
- **4 salles**: Légendes, Tactiques, Objets, Culture
- **24 exhibits**: 6 par salle avec trivia
- **Ask the Guide**: IA répond sur chaque exhibit

### Défis
- **8 templates**: Quiz, predictions, formation, trivia
- **1 par jour**: Deterministe selon la date
- **Catégories**: Histoire, légendes, tactiques, culture

### Données
- 5 matchs légendaires
- 8 joueurs avec stats
- 6 routines fitness
- 8 posts communautaires

## Build Production

```bash
npm run build
npm start
```

## Problèmes Courants

### localStorage vide
Si rien ne se sauvegarde, vérifier:
- Mode navigation privée désactivé
- localStorage autorisé dans navigateur
- Pas d'extensions bloquant localStorage

### Points Badge ne s'update pas
```typescript
// Déclencher manuellement l'update
window.dispatchEvent(new Event('pointsUpdated'))
```

### Challenge "déjà complété"
Le challenge se réinitialise à minuit. Pour tester:
- Vider localStorage
- Ou attendre le lendemain

## Architecture

```
app/              # Pages Next.js
components/       # Composants React
  fan/           # Composants spécifiques fan
  ui/            # shadcn/ui
src/
  data/          # JSON statiques
  types/         # TypeScript types
  lib/
    repo/        # Data access layer
    ai/          # IA engine local
```

## Support

- README.md - Documentation complète
- IMPLEMENTATION_SUMMARY.md - Statut du projet
- MODULES_IMPLEMENTATION_GUIDE.md - Guide développeur

---

**Profitez de l'expérience Fan Museum!** ⭐


# Match Results Refactoring Plan

## Overview
Fix all demo match results, lineups, match details, goals, and substitutions to use the official player list from the club module's "effectif" (squad) section.

## Current Issues
1. **Hardcoded player names** in match results that don't match official squad
2. **Incorrect lineup designs** with wrong player names
3. **Match details** showing incorrect player information
4. **Goals and events** attributed to wrong players
5. **Substitutions** using non-existent players

## Official Player Data Source
**Location:** `app/club/page.tsx`
**Data Structure:** `mockPlayers` object
**Format:**
```typescript
const mockPlayers: Record<string, Record<string, PlayerStats[]>> = {
  football: {
    goalkeepers: [...],
    defenders: [...],
    midfielders: [...],
    forwards: [...]
  }
}
```

**Player Properties:**
- `id`: Unique player ID
- `name`: Full player name (e.g., "Sabri Ben Hessen")
- `number`: Jersey number (e.g., 32)
- `position`: Short position code (e.g., "GK", "CB", "CM", "ST")
- `positionFull`: Full position name
- `image`: Player photo URL
- `nationality`: Player nationality
- `age`, `height`, `weight`, etc.

## Files to Update

### 1. Match Detail Page
**File:** `app/match/[id]/page.tsx`
**Current Issues:**
- Line 63-73: Hardcoded lineup with wrong names (Ben Cherifia, Mathlouthi, Yacoubi, etc.)
- Line 44-51: Events with wrong player names (Y. Khenissi, A. Ben Amor, A. Badri, etc.)

**Actions:**
- Import player data from club module or create shared player data file
- Replace hardcoded lineup with players from `mockPlayers.football`
- Map events to actual player IDs from official squad
- Ensure player numbers match official squad

### 2. Match Results Data Files
**Files to check:**
- `src/data/legendsMatches.json` - Historical matches
- Any other match data JSON files in `src/data/`

**Actions:**
- Review all match data files
- Replace placeholder player names with official player names
- Ensure player IDs reference official squad

### 3. Lineup Quiz Games
**File:** `src/data/games/lineup-quizzes.json`
**Current Issues:**
- Uses generic player names like "Gardien Mur", "Latéral Offensif", etc.
- Player IDs don't match official squad

**Actions:**
- Update to use real player names from official squad
- Map player IDs to actual player IDs from `mockPlayers`

### 4. Home Page Match Preview
**File:** `app/home/page.tsx`
**Actions:**
- Check if any match previews use hardcoded player names
- Update to reference official squad

### 5. Matches Center Page
**File:** `app/matches-center/page.tsx`
**Actions:**
- Review all match results displayed
- Ensure all player names come from official squad
- Update lineup displays

## Implementation Strategy

### Phase 1: Create Shared Player Data Module
1. **Create:** `src/data/officialPlayers.ts` or `src/lib/players.ts`
2. **Export:** Official player list from club module
3. **Structure:** 
   - Export `mockPlayers` or create a cleaner export
   - Create helper functions to get players by position, ID, number, etc.

### Phase 2: Update Match Detail Page
1. Import official player data
2. Create helper function to build lineup from formation
3. Replace hardcoded lineup array
4. Update events to use player IDs from official squad
5. Map player names correctly in all displays

### Phase 3: Update All Match Data Files
1. Review all JSON files with match data
2. Replace placeholder names with official player names
3. Ensure player IDs are consistent
4. Update historical matches if needed (may need different approach)

### Phase 4: Update Lineup Quizzes
1. Map quiz lineups to official players
2. Update player IDs and names
3. Ensure quiz logic still works with real players

### Phase 5: Testing & Validation
1. Verify all match results show correct players
2. Check lineup formations match official squad
3. Ensure player numbers are correct
4. Validate goals/events are attributed to correct players
5. Test substitutions use real players

## Helper Functions Needed

```typescript
// Get player by ID
function getPlayerById(id: number): PlayerStats | undefined

// Get players by position
function getPlayersByPosition(position: string): PlayerStats[]

// Build lineup from formation (e.g., "4-4-2")
function buildLineup(formation: string, selectedPlayers: number[]): LineupPlayer[]

// Get player by jersey number
function getPlayerByNumber(number: number): PlayerStats | undefined

// Format player name for display (last name only, initials, etc.)
function formatPlayerName(player: PlayerStats, format: 'full' | 'last' | 'initials'): string
```

## Position Mapping
Ensure correct mapping between:
- Official positions: "GK", "CB", "RB", "LB", "CM", "DM", "AM", "RW", "LW", "ST"
- Formation positions: "GK", "RB", "CB", "LB", "DM", "CM", "RW", "LW", "ST"
- Display positions: Full names in French/Arabic

## Notes
- Some historical matches may need special handling (players from past seasons)
- Consider creating a "historical players" dataset for old matches
- Ensure backward compatibility with existing match data structure
- Player images should load correctly from official squad data

## Priority Order
1. **High Priority:** Match detail page (`app/match/[id]/page.tsx`) - Most visible
2. **Medium Priority:** Match results in matches center
3. **Low Priority:** Historical matches and quiz games

## Estimated Time
- Phase 1: 30 minutes (create shared module)
- Phase 2: 1-2 hours (match detail page)
- Phase 3: 1-2 hours (data files)
- Phase 4: 1 hour (quizzes)
- Phase 5: 1 hour (testing)

**Total: ~5-6 hours**

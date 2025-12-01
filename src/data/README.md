# Game Data Extraction

This directory contains all the game data extracted from the original DOS Business Simulator files located in `DOS/BSIM/`.

## Files

- **gameData.ts** - Contains all extracted game constants, initial values, memos, and content from the original game files

## Data Sources

### Extracted from MEMO files:
- Level progression memos (MEMO.1, MEMO.2, MEMO.3, MEMO.4, MEMO.5)
- Operations memos (MEMO.6 - plant depreciation)
- R&D memos (MEMO.7, MEMO.8 - product development)
- Strategic planning memos (MEMO.9, MEMO.10 - product enhancements)

### Extracted from INTRO.TXT:
- Introduction text
- Competitor information (Tandy Corp., Texas Instruments, Hewlett-Packard, Apple Computer)
- Game objectives and mission

### Extracted from HELP files:
- Main menu help content
- Journal help content

## Data Structure

### INITIAL_GAME_STATE
Contains all starting values:
- Financial: $500K starting cash, common stock, etc.
- Operations: Production levels, manufacturing costs
- Marketing: Starting price ($1000), advertising budget ($50K)
- Market: Base market size, growth rates by level
- Level progression: Triggers and thresholds for advancing levels

### LEVEL_MEMOS
Array of level-specific welcome memos extracted from MEMO files, used when players advance to new levels.

### COMPETITORS
Initial competitor data with names, starting prices, market shares, and strategies.

### MEMO_TEMPLATES
Reusable memo templates for dynamic memo generation based on game events.

## Usage

All game initialization and constants now use this extracted data instead of hardcoded values:

```typescript
import { INITIAL_GAME_STATE, LEVEL_MEMOS, COMPETITORS } from '../data/gameData';

// Use in GameContext for initial state
const startingCash = INITIAL_GAME_STATE.STARTING_CASH; // 500000

// Use in BusinessEngine for game constants
const marketGrowth = INITIAL_GAME_STATE.MARKET_GROWTH_RATE_LEVEL_1; // 0.15
```

## Benefits

1. **Authenticity** - All values match the original DOS game
2. **Maintainability** - Single source of truth for game data
3. **Extensibility** - Easy to add more extracted content
4. **Type Safety** - TypeScript interfaces ensure data consistency


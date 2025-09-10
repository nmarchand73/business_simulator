import { createContext, useContext, useReducer, ReactNode } from 'react';
import { GameState, GameSession, GameLevel, Decision } from '../types/game';
import { BusinessEngine } from '../engine/BusinessEngine';

interface GameContextType {
  gameState: GameState | null;
  createNewSession: (sessionData: Partial<GameSession>) => void;
  loadSession: (sessionId: string) => void;
  saveSession: () => void;
  makeDecisions: (decisions: Decision) => void;
  processYear: () => void;
  calculateProForma: (decisions: Decision, salesProjection: number) => any;
  checkBankruptcy: () => boolean;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

type GameAction = 
  | { type: 'CREATE_SESSION'; payload: Partial<GameSession> }
  | { type: 'LOAD_SESSION'; payload: string }
  | { type: 'SAVE_SESSION' }
  | { type: 'MAKE_DECISIONS'; payload: Decision }
  | { type: 'PROCESS_YEAR' };

function gameReducer(
  state: { gameState: GameState | null }, 
  action: GameAction
): { gameState: GameState | null } {
  switch (action.type) {
    case 'CREATE_SESSION':
      const newSession: GameSession = {
        id: Date.now().toString(),
        name: action.payload.name || 'New Session',
        companyName: action.payload.companyName || 'New Company',
        stockSymbol: action.payload.stockSymbol || 'NEW',
        playerName: action.payload.playerName || 'Player',
        level: GameLevel.STARTUP,
        year: 1,
        createdAt: new Date(),
        lastSaved: new Date()
      };

      const newGameState: GameState = {
        session: newSession,
        finances: {
          cash: 500000, // Starting $500K venture capital
          inventory: 0,
          plant: 0,
          totalAssets: 500000,
          shortTermDebt: 0,
          longTermDebt: 0,
          commonStock: 500000,
          retainedEarnings: 0,
          totalEquity: 500000
        },
        operations: {
          productionCapacity: 0,
          productionLevel: 1000, // Starting production of 1000 units
          inventoryLevel: 0,
          plantExpansion: 0,
          manufacturingCost: 600 // Starting manufacturing cost
        },
        marketing: {
          price: 1000, // Starting price of $1000
          advertisingBudget: 50000, // Starting ad budget of $50K
          salesForce: 0,
          marketShare: 0,
          unitsSold: 0
        },
        research: {
          rdBudget: 0,
          currentProjects: [],
          completedProducts: ['PetBots'],
          enhancementProjects: []
        },
        competitors: [
          { name: 'Tandy Corp.', price: 1200, marketShare: 25, strategy: 'conservative' },
          { name: 'Texas Instruments', price: 1100, marketShare: 25, strategy: 'aggressive' },
          { name: 'Hewlett-Packard', price: 1400, marketShare: 25, strategy: 'innovative' },
          { name: 'Apple Computer', price: 1500, marketShare: 25, strategy: 'innovative' }
        ],
        gameEvents: [{
          id: '1',
          type: 'memo',
          title: 'Welcome to Level I: The Start-Up Phase',
          content: 'Your company has been formed with $500,000 in venture capital from Renaissance Technologies. You have established a relationship with an Asian supplier for PetBot manufacturing.',
          severity: 'info',
          year: 1,
          acknowledged: false
        }]
      };

      return {
        gameState: newGameState
      };

    case 'MAKE_DECISIONS':
      if (!state.gameState) return state;
      
      // Update game state with decisions
      return {
        ...state,
        gameState: {
          ...state.gameState,
          marketing: {
            ...state.gameState.marketing,
            price: action.payload.price !== undefined ? action.payload.price : state.gameState.marketing.price,
            advertisingBudget: action.payload.advertisingBudget !== undefined ? action.payload.advertisingBudget : state.gameState.marketing.advertisingBudget
          },
          operations: {
            ...state.gameState.operations,
            productionLevel: action.payload.productionLevel !== undefined ? action.payload.productionLevel : state.gameState.operations.productionLevel,
            plantExpansion: action.payload.plantExpansion !== undefined ? action.payload.plantExpansion : state.gameState.operations.plantExpansion
          },
          research: {
            ...state.gameState.research,
            rdBudget: action.payload.rdBudget !== undefined ? action.payload.rdBudget : state.gameState.research.rdBudget
          }
        }
      };

    case 'PROCESS_YEAR':
      if (!state.gameState) return state;
      
      // Use real business engine to process the year
      let processedResults = BusinessEngine.processYear(
        state.gameState, 
        getCurrentDecisions(state.gameState)
      );
      
      // Check for bankruptcy first
      if (BusinessEngine.checkBankruptcy(processedResults)) {
        const bankruptcyEvent = BusinessEngine.generateBankruptcyEvent(processedResults);
        processedResults.gameEvents.push(bankruptcyEvent);
      } else {
        // Check for level progression only if not bankrupt
        const levelCheck = BusinessEngine.checkLevelProgression(processedResults);
        if (levelCheck.shouldAdvance && levelCheck.newLevel) {
          processedResults = BusinessEngine.advanceToNextLevel(processedResults, levelCheck.newLevel);
          
          // Add level advancement event
          if (levelCheck.message) {
            processedResults.gameEvents.push({
              id: `level_${Date.now()}`,
              type: 'achievement',
              title: 'Level Advancement!',
              content: levelCheck.message,
              severity: 'success',
              year: processedResults.session.year,
              acknowledged: false
            });
          }
        }
        
        // Generate random crisis events
        const crisisEvents = BusinessEngine.generateCrisisEvents(processedResults);
        processedResults.gameEvents.push(...crisisEvents);
      }
      
      return {
        ...state,
        gameState: processedResults
      };

    case 'SAVE_SESSION':
      if (!state.gameState) return state;
      
      // Save to localStorage (simplified for MVP)
      localStorage.setItem(`bs_session_${state.gameState.session.id}`, JSON.stringify(state.gameState));
      
      return {
        ...state,
        gameState: {
          ...state.gameState,
          session: {
            ...state.gameState.session,
            lastSaved: new Date()
          }
        }
      };

    case 'LOAD_SESSION':
      const savedSession = localStorage.getItem(`bs_session_${action.payload}`);
      if (savedSession) {
        const loadedGameState = JSON.parse(savedSession) as GameState;
        return {
          ...state,
          gameState: loadedGameState
        };
      }
      return state;

    default:
      return state;
  }
}

// Get current decisions from game state
function getCurrentDecisions(gameState: GameState): Decision {
  return {
    price: gameState.marketing.price,
    advertisingBudget: gameState.marketing.advertisingBudget,
    productionLevel: gameState.operations.productionLevel,
    plantExpansion: gameState.operations.plantExpansion,
    rdBudget: gameState.research.rdBudget
  };
}

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(gameReducer, {
    gameState: null
  });

  const value: GameContextType = {
    gameState: state.gameState,
    createNewSession: (sessionData) => dispatch({ type: 'CREATE_SESSION', payload: sessionData }),
    loadSession: (sessionId) => dispatch({ type: 'LOAD_SESSION', payload: sessionId }),
    saveSession: () => dispatch({ type: 'SAVE_SESSION' }),
    makeDecisions: (decisions) => dispatch({ type: 'MAKE_DECISIONS', payload: decisions }),
    processYear: () => dispatch({ type: 'PROCESS_YEAR' }),
    calculateProForma: (decisions, salesProjection) => {
      if (!state.gameState) return null;
      return BusinessEngine.calculateProForma(state.gameState, decisions, salesProjection);
    },
    checkBankruptcy: () => {
      if (!state.gameState) return false;
      return BusinessEngine.checkBankruptcy(state.gameState);
    }
  };

  return (
    <GameContext.Provider value={value}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
}
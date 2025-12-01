import { createContext, useContext, useReducer, ReactNode } from 'react';
import { GameState, GameSession, GameLevel, Decision, YearlySnapshot } from '../types/game';
import { BusinessEngine } from '../engine/BusinessEngine';
import { INITIAL_GAME_STATE, COMPETITORS, LEVEL_MEMOS } from '../data/gameData';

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

      // Get level memo for initial event
      const levelMemo = LEVEL_MEMOS.find(m => m.level === GameLevel.STARTUP) || LEVEL_MEMOS[0];
      
      const newGameState: GameState = {
        session: newSession,
        finances: {
          cash: INITIAL_GAME_STATE.STARTING_CASH,
          inventory: 0,
          plant: 0,
          totalAssets: INITIAL_GAME_STATE.STARTING_CASH,
          shortTermDebt: 0,
          longTermDebt: 0,
          commonStock: INITIAL_GAME_STATE.STARTING_COMMON_STOCK,
          retainedEarnings: INITIAL_GAME_STATE.STARTING_RETAINED_EARNINGS,
          totalEquity: INITIAL_GAME_STATE.STARTING_CASH
        },
        operations: {
          productionCapacity: INITIAL_GAME_STATE.STARTING_PRODUCTION_CAPACITY,
          productionLevel: INITIAL_GAME_STATE.STARTING_PRODUCTION_LEVEL,
          inventoryLevel: 0,
          plantExpansion: 0,
          manufacturingCost: INITIAL_GAME_STATE.STARTING_MANUFACTURING_COST
        },
        marketing: {
          price: INITIAL_GAME_STATE.STARTING_PRICE,
          advertisingBudget: INITIAL_GAME_STATE.STARTING_ADVERTISING_BUDGET,
          salesForce: 0,
          marketShare: INITIAL_GAME_STATE.STARTING_MARKET_SHARE,
          unitsSold: 0
        },
        research: {
          rdBudget: INITIAL_GAME_STATE.STARTING_RD_BUDGET,
          currentProjects: [],
          completedProducts: INITIAL_GAME_STATE.STARTING_PRODUCTS,
          enhancementProjects: []
        },
        competitors: COMPETITORS.map(comp => ({
          name: comp.name,
          price: comp.initialPrice,
          marketShare: comp.initialMarketShare,
          strategy: comp.strategy
        })),
        gameEvents: [{
          id: '1',
          type: 'memo',
          title: levelMemo.title,
          content: levelMemo.content,
          severity: 'info',
          year: 1,
          acknowledged: false
        }],
        history: [] // Initialize empty history for new sessions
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
      
      // Save historical snapshot before processing
      const revenue = processedResults.marketing.unitsSold * processedResults.marketing.price;
      const netIncome = revenue - 
        (processedResults.marketing.unitsSold * 500) - 
        processedResults.marketing.advertisingBudget - 
        processedResults.research.rdBudget;
      
      const snapshot: YearlySnapshot = {
        year: processedResults.session.year,
        revenue,
        netIncome,
        cash: processedResults.finances.cash,
        marketShare: processedResults.marketing.marketShare,
        unitsSold: processedResults.marketing.unitsSold,
        price: processedResults.marketing.price,
        advertisingBudget: processedResults.marketing.advertisingBudget,
        totalAssets: processedResults.finances.totalAssets,
        totalEquity: processedResults.finances.totalEquity,
        competitors: processedResults.competitors.map(c => ({ ...c }))
      };
      
      // Add to history
      processedResults.history = [
        ...(state.gameState.history || []),
        snapshot
      ];
      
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
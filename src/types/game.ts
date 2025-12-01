// Game state types based on original Business Simulator

export interface GameSession {
  id: string;
  name: string;
  companyName: string;
  stockSymbol: string;
  playerName: string;
  level: GameLevel;
  year: number;
  createdAt: Date;
  lastSaved: Date;
}

export enum GameLevel {
  STARTUP = 1,      // Level I: Start-Up Phase
  GROWTH = 2,       // Level II: Growth Phase  
  INDEPENDENCE = 3, // Level III: Independence Phase
  NEW_PRODUCTS = 4, // Level IV: New Products Phase
  NEW_MARKETS = 5   // Level V: New Markets Phase
}

export interface YearlySnapshot {
  year: number;
  revenue: number;
  netIncome: number;
  cash: number;
  marketShare: number;
  unitsSold: number;
  price: number;
  advertisingBudget: number;
  totalAssets: number;
  totalEquity: number;
  competitors: CompetitorState[];
}

export interface GameState {
  session: GameSession;
  finances: FinancialState;
  operations: OperationsState;
  marketing: MarketingState;
  research: ResearchState;
  competitors: CompetitorState[];
  gameEvents: GameEvent[];
  history?: YearlySnapshot[]; // Historical data for charts
}

export interface FinancialState {
  cash: number;
  inventory: number;
  plant: number;
  totalAssets: number;
  shortTermDebt: number;
  longTermDebt: number;
  commonStock: number;
  retainedEarnings: number;
  totalEquity: number;
}

export interface OperationsState {
  productionCapacity: number;
  productionLevel: number;
  inventoryLevel: number;
  plantExpansion: number;
  manufacturingCost: number;
}

export interface MarketingState {
  price: number;
  advertisingBudget: number;
  salesForce: number;
  marketShare: number;
  unitsSold: number;
}

export interface ResearchState {
  rdBudget: number;
  currentProjects: string[];
  completedProducts: string[];
  enhancementProjects: string[];
}

export interface CompetitorState {
  name: string;
  price: number;
  marketShare: number;
  strategy: 'aggressive' | 'conservative' | 'innovative';
}

export interface GameEvent {
  id: string;
  type: 'memo' | 'market_change' | 'competitor_action' | 'financial_alert' | 'crisis' | 'achievement' | 'bankruptcy';
  title: string;
  content: string;
  severity: 'info' | 'warning' | 'critical' | 'success' | 'error';
  year: number;
  acknowledged: boolean;
}

export interface Decision {
  price?: number;
  advertisingBudget?: number;
  productionLevel?: number;
  plantExpansion?: number;
  rdBudget?: number;
  [key: string]: number | undefined;
}

export interface ProFormaData {
  salesProjection: number;
  revenue: number;
  costOfGoodsSold: number;
  grossProfit: number;
  operatingExpenses: number;
  netIncome: number;
  cashFlow: number;
}

// Menu navigation types
export type MenuOption = 
  | 'decisions' 
  | 'proforma'
  | 'process' 
  | 'reports' 
  | 'journal' 
  | 'memos' 
  | 'help'
  | 'save' 
  | 'load' 
  | 'retire';

export interface MenuState {
  currentScreen: MenuOption | 'main';
  previousScreen?: MenuOption | 'main';
  breadcrumb: string[];
}
// Game Data extracted from original DOS Business Simulator files
// This file contains all the initial values, constants, and content from the original game

export interface LevelMemo {
  level: number;
  title: string;
  content: string;
}

export interface HelpContent {
  id: number;
  title: string;
  content: string;
}

export interface CompetitorData {
  name: string;
  initialPrice: number;
  initialMarketShare: number;
  strategy: 'conservative' | 'aggressive' | 'innovative';
  description?: string;
}

// Level progression memos extracted from MEMO files
export const LEVEL_MEMOS: LevelMemo[] = [
  {
    level: 1,
    title: 'Welcome to LEVEL I: THE START-UP PHASE',
    content: `An inventor has recently perfected household robot technology (PetBots). Unable to capitalize it on his own, the inventor has let the patent rights expire. The technology is now freely available.
As a veteran of the robotics industry you have formed your own company, forged a short-term relationship with an Asian supplier, and successfully raised $500,000 of capital through Renaissance Technologies, a venture capital firm.

* Your Mission is to successfully introduce, market, finance and develop this market opportunity.
* Your Objective is to successfully manage through all five levels of the simulation, to maximize your personal wealth and to defeat the competition.

Your task will not be easy. Four giants in electronics, Tandy Corp., Texas Instruments, Hewlett-Packard, and Apple Computer have each recognized the market opportunity and have spun off intrapreneurial subsidiaries to capitalize on the potential. Your competition will be backed by these veteran companies and their young entrepreneurial CEOs.

NOW, Read your Business Plan for more information.`
  },
  {
    level: 2,
    title: 'Congratulations you have entered LEVEL II: THE GROWTH PHASE!',
    content: `Now that your company has begun to establish itself, you have decided to have your Asian Supplier stop manufacturing Pet-Bots for you after this year. Therefore, you are going to have to build, finance, and operate your own factory and in the process take your company public in an Initial Public Offering (IPO) by selling Common Stock on the Over-The-Counter Exchange (OTC).

Review your Business Plan for detailed descriptions of your new decisions, reports, financing considerations, and the Pro Forma Planner.`
  },
  {
    level: 3,
    title: 'Congratulations you have entered LEVEL III: THE INDEPENDENCE PHASE!',
    content: `Renaissance Technologies, your venture capital firm, has sold off all of its Common Stock holdings in your company and has left you completely on your own. In order to realize even greater marketing efficiencies, you have decided to replace your independent sales representatives with your own sales force, set a commission policy for your salespeople, and establish a credit policy for your customers. You must also establish and fund a formalized Research & Development department and set specific budgets for R&D expenditures on Pet Bots and other proposed future products. Please read the memos from your Operations department for details on the proposed future products.

Review your Business Plan for detailed descriptions of your new decisions.`
  },
  {
    level: 4,
    title: 'Congratulations you have entered Level IV: THE NEW PRODUCTS PHASE!',
    content: `In this phase you will be introducing new products into the marketplace as they are developed.

Your R&D department will notify you when new products have been completed and are ready for market. In addition, your Marketing department will send you a memo which includes their marketing decision recommendations and sales forecasts.

Review your Business Plan for descriptions of your new decisions.`
  },
  {
    level: 5,
    title: 'Congratulations you have entered the most challenging level, Level V: THE NEW MARKETS PHASE!',
    content: `You have grown large enough to enter new geographical markets beyond the Eastern U.S.A. The two markets into which you can expand are the Western U.S.A. and Canada. Both markets will take three years to reach their full potential once you enter them. When developed to full size, the Western market will be equal in size to the Eastern market, and the Canadian market will be half the size of the Eastern market.`
  }
];

// Competitor data from INTRO.TXT
export const COMPETITORS: CompetitorData[] = [
  {
    name: 'Tandy Corp.',
    initialPrice: 1200,
    initialMarketShare: 25,
    strategy: 'conservative',
    description: 'Conservative pricing strategy, focuses on steady growth'
  },
  {
    name: 'Texas Instruments',
    initialPrice: 1100,
    initialMarketShare: 25,
    strategy: 'aggressive',
    description: 'Aggressive pricing to gain market share quickly'
  },
  {
    name: 'Hewlett-Packard',
    initialPrice: 1400,
    initialMarketShare: 25,
    strategy: 'innovative',
    description: 'Innovative products with premium pricing'
  },
  {
    name: 'Apple Computer',
    initialPrice: 1500,
    initialMarketShare: 25,
    strategy: 'innovative',
    description: 'Innovative design and premium brand positioning'
  }
];

// Initial game state values from original game
export const INITIAL_GAME_STATE = {
  // Financial starting values
  STARTING_CASH: 500000, // $500K venture capital from Renaissance Technologies
  STARTING_COMMON_STOCK: 500000,
  STARTING_RETAINED_EARNINGS: 0,
  
  // Operations starting values
  STARTING_PRODUCTION_LEVEL: 1000, // Starting production of 1000 units
  STARTING_PRODUCTION_CAPACITY: 0, // No own capacity in Level I (uses Asian supplier)
  STARTING_MANUFACTURING_COST: 600, // Cost per unit from Asian supplier
  
  // Marketing starting values
  STARTING_PRICE: 1000, // Starting price of $1000 per unit
  STARTING_ADVERTISING_BUDGET: 50000, // Starting ad budget of $50K
  STARTING_MARKET_SHARE: 0, // New company, no market share yet
  
  // Research starting values
  STARTING_RD_BUDGET: 0, // R&D not available until Level III
  STARTING_PRODUCTS: ['PetBots'], // Initial product
  
  // Market constants
  BASE_MARKET_SIZE: 10000, // Base market size in units
  MARKET_GROWTH_RATE_LEVEL_1: 0.15, // 15% growth in Level I
  MARKET_GROWTH_RATE_LEVEL_2: 0.12, // 12% growth in Level II
  MARKET_GROWTH_RATE_LEVEL_3: 0.10, // 10% growth in Level III
  MARKET_GROWTH_RATE_LEVEL_4: 0.08, // 8% growth in Level IV
  MARKET_GROWTH_RATE_LEVEL_5: 0.06, // 6% growth in Level V
  
  // Price elasticity and market dynamics
  PRICE_ELASTICITY: 1.5, // How sensitive demand is to price changes
  ADVERTISING_EFFECTIVENESS: 0.3, // How effective advertising is at driving sales
  BASE_MANUFACTURING_COST: 500, // Base manufacturing cost
  OVERHEAD_RATE: 0.15, // 15% overhead rate
  
  // Level progression thresholds
  LEVEL_2_TRIGGER: {
    metric: 'revenue' as const,
    threshold: 2000000 // $2M revenue to advance to Level II
  },
  LEVEL_3_TRIGGER: {
    metric: 'marketShare' as const,
    threshold: 15 // 15% market share to advance to Level III
  },
  LEVEL_4_TRIGGER: {
    metric: 'netWorth' as const,
    threshold: 10000000 // $10M net worth to advance to Level IV
  },
  LEVEL_5_TRIGGER: {
    metric: 'newProducts' as const,
    threshold: 3 // 3 new products launched to advance to Level V
  },
  
  // Production capacity by level
  MAX_PRODUCTION_CAPACITY: {
    1: 0, // Uses Asian supplier
    2: 50000, // Level II capacity
    3: 100000, // Level III capacity
    4: 200000, // Level IV capacity
    5: 500000 // Level V capacity
  },
  
  // Plant depreciation (from MEMO.6)
  PLANT_DEPRECIATION_RATE: 0.1, // ~10% of capacity removed per year due to wear
  PLANT_REMOVAL_THRESHOLD: 1000, // Units removed per shift when heavily used
  
  // New market expansion (Level V)
  WESTERN_MARKET_SIZE_MULTIPLIER: 1.0, // Equal to Eastern market
  CANADIAN_MARKET_SIZE_MULTIPLIER: 0.5, // Half of Eastern market
  MARKET_DEVELOPMENT_YEARS: 3 // Years to reach full potential
};

// Help content structure (can be expanded with actual HELP file content)
export const HELP_CONTENT: Record<string, string> = {
  mainMenu: `You are currently viewing the Main Menu. Your options at this time are:

[1] MAKE DECISIONS - Making these decisions will determine how well your company does in the marketplace.
[2] PROCESS DECISIONS. This is how you tell the system to run the simulation for one year.
[3] View your company's ANNUAL REPORT - These reports will provide you with all available operating and financial information about your company.
[4] Read THE JOURNAL - The Journal contains the financial, economic and industry information normally found in the business press.
[5] Read MEMOS - Messages from your Vice-Presidents.

[L] LOAD SESSION - Load a saved session from disk.
[S] SAVE SESSION - Save the status of your current session on disk.
[R] RETIRE - This is how you leave BUSINESS SIMULATOR and return to DOS.`,
  
  journal: `You are looking at The Business Journal, a major daily business newspaper.

You may look at any of the sections of this newspaper by entering one of the numbers listed next to the section titles.

Pressing the [P] key will print a copy of the entire Journal on the printer.

Use the [Esc] key to go back to the Main Menu.`
};

// Memo templates extracted from MEMO files
export interface MemoTemplate {
  id: string;
  title: string;
  content: string;
  level?: number;
  trigger?: 'plant_depreciation' | 'rd_budget' | 'product_enhancement' | 'low_cash';
}

export const MEMO_TEMPLATES: MemoTemplate[] = [
  {
    id: 'plant-depreciation',
    title: 'Status of Plant',
    content: `To: President.
From: D. Regan
Regarding: Status of Plant.

Dear M. President:

Due to heavy use of our plant, we had to remove ~1 thousand units (per shift) of worn-out plant from service last year. This leaves us with a total capacity for ~4 of ~3 thousand units per shift.

Thousands of units per shift
~2 Total + expansion            ~5
- Plant removed from service       - ~1
  -------------                     ---
~4 Total                        ~3

Sincerely,

D. Regan
Vice President Operations`,
    trigger: 'plant_depreciation'
  },
  {
    id: 'rd-budget-required',
    title: 'Status of Product Development',
    content: `To: President
From: C. Weinberger
Regarding: Status of Product Development.

Dear Mr. President:

Due to heavy product development costs, we need a minimum development budget this year for development of new product lines.

Sincerely,

C. Weinberger
Vice President, Research & Development.`,
    trigger: 'rd_budget'
  },
  {
    id: 'product-enhancement-complete',
    title: 'Product Line Enhancements Complete',
    content: `To: President
From: J. Poindexter
Regarding: Product Line Enhancements

Dear M. President:

We have successfully completed product line enhancements. These enhancements should increase sales anywhere from 5% to 15%.

Sincerely,

J. Poindexter
Vice President, Strategic Planning`,
    trigger: 'product_enhancement'
  }
];

// Introduction text from INTRO.TXT
export const INTRODUCTION_TEXT = `Reality Development Corp's software teams have created numerous business simulations for use within major corporations and leading business schools. Now, with Business Simulator, independent executives and budding entrepreneurs can also experience the same powerful business simulation technology...

Shortly, you will enter the first of five progressive levels of simulation. Each level challenges you, as the CEO, to make increasingly sophisticated business decisions and strategic choices. With Business Simulator, you can practice corporate strategy and then observe the results without the downside risk that comes with running a real world business.

Business Simulator comes with four powerful features that help you succeed. Press the:

    [C] Consulting key - to get valuable expert advice when making decisions;
    [T] Tutorial key   - to review key business terminology and concepts;
    [A] Analysis key   - to help you evaluate your competitive status;
    [F1] Help key      - to show you where you are in the program and which keys are available.

If this is your first session, you should use the [F1] key liberally.

Now imagine you are the President of a dynamic startup company formed to capitalize on newly available robot technology. To get started, your company forges a short-term relationship with a product supplier and successfully raises $500,000 in venture capital. As CEO, you now have control over all the decisions and resources needed to guide your company to over $1 billion in sales and gain multinational corporate status.

  * Your Mission:   To successfully introduce, market, finance and develop this business opportunity.

  * Your Objective: To successfully manage through all five levels of the simulation, to maximize your personal wealth, and to defeat the competition.

Your task will not be easy. Four giants in electronics, Tandy Corp., Texas Instruments, Hewlett-Packard, and Apple Computer have each recognized the market opportunity and have spun off intrapreneurial subsidiaries to capitalize on the potential. Your competition will be backed by these veteran companies and their young entrepreneurial CEOs.`;


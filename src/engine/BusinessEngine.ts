// Business Simulation Engine - Based on Original DOS Game Logic
import { GameState, Decision, CompetitorState, GameEvent, GameLevel } from '../types/game';

export class BusinessEngine {
  // Market constants based on original game
  private static readonly BASE_MARKET_SIZE = 10000;
  private static readonly PRICE_ELASTICITY = 1.5;
  private static readonly ADVERTISING_EFFECTIVENESS = 0.3;
  private static readonly BASE_MANUFACTURING_COST = 500;
  private static readonly OVERHEAD_RATE = 0.15;

  // Level-specific parameters
  private static readonly LEVEL_CONFIGS = {
    [GameLevel.STARTUP]: {
      maxProductionCapacity: 0, // Uses Asian supplier
      rdAvailable: false,
      salesForceAvailable: false,
      competitorAggression: 0.8,
      marketGrowthRate: 0.15,
      nextLevelTrigger: { metric: 'revenue', threshold: 2000000 } // $2M revenue
    },
    [GameLevel.GROWTH]: {
      maxProductionCapacity: 50000,
      rdAvailable: false,
      salesForceAvailable: false,
      competitorAggression: 1.0,
      marketGrowthRate: 0.12,
      nextLevelTrigger: { metric: 'marketShare', threshold: 15 } // 15% market share
    },
    [GameLevel.INDEPENDENCE]: {
      maxProductionCapacity: 100000,
      rdAvailable: true,
      salesForceAvailable: true,
      competitorAggression: 1.2,
      marketGrowthRate: 0.10,
      nextLevelTrigger: { metric: 'netWorth', threshold: 10000000 } // $10M net worth
    },
    [GameLevel.NEW_PRODUCTS]: {
      maxProductionCapacity: 200000,
      rdAvailable: true,
      salesForceAvailable: true,
      competitorAggression: 1.4,
      marketGrowthRate: 0.08,
      nextLevelTrigger: { metric: 'newProducts', threshold: 3 } // 3 new products launched
    },
    [GameLevel.NEW_MARKETS]: {
      maxProductionCapacity: 500000,
      rdAvailable: true,
      salesForceAvailable: true,
      competitorAggression: 1.6,
      marketGrowthRate: 0.06,
      nextLevelTrigger: null // Final level
    }
  };

  /**
   * Process a complete business year simulation
   */
  static processYear(gameState: GameState, decisions: Decision): GameState {
    const config = this.LEVEL_CONFIGS[gameState.session.level];
    
    // Update competitor strategies
    const updatedCompetitors = this.updateCompetitors(gameState.competitors, gameState.session.level);
    
    // Calculate market dynamics
    const marketData = this.calculateMarketDynamics(gameState, decisions, updatedCompetitors);
    
    // Calculate financial results
    const financialResults = this.calculateFinancialResults(gameState, decisions, marketData);
    
    // Generate events and memos
    const newEvents = this.generateEvents(gameState, financialResults, marketData);
    
    // Check for level advancement
    const newLevel = this.checkLevelAdvancement(gameState, financialResults);
    
    // Update game state
    const newGameState: GameState = {
      ...gameState,
      session: {
        ...gameState.session,
        year: gameState.session.year + 1,
        level: newLevel,
        lastSaved: new Date()
      },
      finances: financialResults.finances,
      operations: {
        ...gameState.operations,
        productionLevel: decisions.productionLevel || gameState.operations.productionLevel,
        plantExpansion: decisions.plantExpansion || 0,
        manufacturingCost: this.calculateManufacturingCost(gameState.session.level, decisions)
      },
      marketing: {
        ...gameState.marketing,
        price: decisions.price || gameState.marketing.price,
        advertisingBudget: decisions.advertisingBudget || gameState.marketing.advertisingBudget,
        unitsSold: marketData.unitsSold,
        marketShare: marketData.marketShare
      },
      research: {
        ...gameState.research,
        rdBudget: decisions.rdBudget || gameState.research.rdBudget
      },
      competitors: updatedCompetitors,
      gameEvents: [...gameState.gameEvents, ...newEvents]
    };

    return newGameState;
  }

  /**
   * Calculate market dynamics including demand, competition, and sales
   */
  private static calculateMarketDynamics(
    gameState: GameState, 
    decisions: Decision, 
    competitors: CompetitorState[]
  ) {
    const config = this.LEVEL_CONFIGS[gameState.session.level];
    const currentPrice = decisions.price || gameState.marketing.price;
    const currentAdSpend = decisions.advertisingBudget || gameState.marketing.advertisingBudget;
    
    // Calculate base market size with growth
    const baseMarketSize = this.BASE_MARKET_SIZE * (1 + config.marketGrowthRate) ** (gameState.session.year - 1);
    
    // Calculate market attractiveness based on price positioning
    const averageCompetitorPrice = competitors.reduce((sum, comp) => sum + comp.price, 0) / competitors.length;
    const priceAttractiveness = this.calculatePriceAttractiveness(currentPrice, averageCompetitorPrice);
    
    // Calculate advertising effectiveness
    const totalMarketAdSpend = competitors.reduce((sum, comp) => sum + (comp.marketShare * 100000), currentAdSpend);
    const adShareOfVoice = currentAdSpend / totalMarketAdSpend;
    const advertisingMultiplier = 1 + (adShareOfVoice * this.ADVERTISING_EFFECTIVENESS);
    
    // Calculate demand for player's product
    const baseDemand = baseMarketSize * 0.2; // Player starts with potential 20% market
    const priceDemand = baseDemand * priceAttractiveness;
    const finalDemand = priceDemand * advertisingMultiplier;
    
    // Apply production constraints (Level I uses Asian supplier, no constraints)
    const maxProduction = gameState.session.level === GameLevel.STARTUP 
      ? finalDemand 
      : Math.min(finalDemand, gameState.operations.productionCapacity + (decisions.productionLevel || 0));
    
    const unitsSold = Math.max(0, Math.min(finalDemand, maxProduction));
    const marketShare = (unitsSold / baseMarketSize) * 100;
    
    return {
      baseMarketSize,
      unitsSold: Math.round(unitsSold),
      marketShare,
      averageCompetitorPrice,
      priceAttractiveness
    };
  }

  /**
   * Calculate price attractiveness based on competitive positioning
   */
  private static calculatePriceAttractiveness(playerPrice: number, avgCompetitorPrice: number): number {
    if (avgCompetitorPrice === 0) return 1;
    
    const priceRatio = playerPrice / avgCompetitorPrice;
    
    // Price elasticity curve: lower prices increase demand, but with diminishing returns
    if (priceRatio <= 0.8) {
      return 1.5; // Significant price advantage
    } else if (priceRatio <= 0.9) {
      return 1.3; // Moderate price advantage
    } else if (priceRatio <= 1.1) {
      return 1.0; // Competitive pricing
    } else if (priceRatio <= 1.2) {
      return 0.8; // Premium pricing
    } else {
      return 0.6; // High premium pricing
    }
  }

  /**
   * Calculate complete financial results for the year
   */
  private static calculateFinancialResults(
    gameState: GameState,
    decisions: Decision,
    marketData: any
  ) {
    const currentPrice = decisions.price || gameState.marketing.price;
    const currentAdSpend = decisions.advertisingBudget || gameState.marketing.advertisingBudget;
    const currentRdSpend = decisions.rdBudget || gameState.research.rdBudget;
    const plantExpansion = decisions.plantExpansion || 0;
    
    // Revenue calculation
    const revenue = marketData.unitsSold * currentPrice;
    
    // Cost of Goods Sold
    const unitCost = this.calculateManufacturingCost(gameState.session.level, decisions);
    const cogs = marketData.unitsSold * unitCost;
    
    // Operating expenses
    const operatingExpenses = currentAdSpend + currentRdSpend + (gameState.finances.totalAssets * this.OVERHEAD_RATE);
    
    // Capital expenditures
    const capitalExpenses = plantExpansion;
    
    // Net income calculation
    const grossProfit = revenue - cogs;
    const operatingIncome = grossProfit - operatingExpenses;
    const netIncome = operatingIncome; // Simplified - no interest/taxes in MVP
    
    // Cash flow calculation
    const cashFromOperations = netIncome + (gameState.finances.plant * 0.1); // Depreciation
    const cashFromInvesting = -capitalExpenses;
    const netCashFlow = cashFromOperations + cashFromInvesting;
    
    // Update balance sheet
    const newCash = Math.max(0, gameState.finances.cash + netCashFlow);
    const newPlant = gameState.finances.plant + plantExpansion - (gameState.finances.plant * 0.1); // Depreciation
    const newRetainedEarnings = gameState.finances.retainedEarnings + netIncome;
    const newTotalAssets = newCash + gameState.finances.inventory + newPlant;
    const newTotalEquity = gameState.finances.commonStock + newRetainedEarnings;
    
    return {
      finances: {
        cash: newCash,
        inventory: gameState.finances.inventory,
        plant: newPlant,
        totalAssets: newTotalAssets,
        shortTermDebt: gameState.finances.shortTermDebt,
        longTermDebt: gameState.finances.longTermDebt,
        commonStock: gameState.finances.commonStock,
        retainedEarnings: newRetainedEarnings,
        totalEquity: newTotalEquity
      },
      revenue,
      cogs,
      grossProfit,
      operatingExpenses,
      operatingIncome,
      netIncome,
      cashFlow: netCashFlow
    };
  }

  /**
   * Calculate manufacturing cost based on level and decisions
   */
  private static calculateManufacturingCost(level: GameLevel, decisions: Decision): number {
    let baseCost = this.BASE_MANUFACTURING_COST;
    
    // Level I uses Asian supplier - higher cost but no capital requirement
    if (level === GameLevel.STARTUP) {
      return baseCost * 1.2; // 20% premium for supplier
    }
    
    // Own manufacturing - economies of scale
    const productionLevel = decisions.productionLevel || 0;
    if (productionLevel > 10000) {
      baseCost *= 0.9; // 10% cost reduction for scale
    }
    if (productionLevel > 25000) {
      baseCost *= 0.95; // Additional 5% reduction
    }
    
    return baseCost;
  }

  /**
   * Update competitor strategies and prices
   */
  private static updateCompetitors(competitors: CompetitorState[], level: GameLevel): CompetitorState[] {
    const config = this.LEVEL_CONFIGS[level];
    
    return competitors.map(competitor => {
      let newPrice = competitor.price;
      let newMarketShare = competitor.marketShare;
      
      // Implement competitor AI based on strategy
      switch (competitor.strategy) {
        case 'aggressive':
          // Aggressive competitors cut prices to gain share
          newPrice = Math.max(400, competitor.price * (0.95 - Math.random() * 0.1));
          newMarketShare = Math.min(35, competitor.marketShare * (1 + Math.random() * 0.1));
          break;
          
        case 'conservative':
          // Conservative competitors maintain steady approach
          newPrice = competitor.price * (0.98 + Math.random() * 0.04);
          newMarketShare = competitor.marketShare * (0.95 + Math.random() * 0.1);
          break;
          
        case 'innovative':
          // Innovation-focused competitors invest in R&D, premium pricing
          newPrice = competitor.price * (1.02 + Math.random() * 0.08);
          newMarketShare = competitor.marketShare * (0.9 + Math.random() * 0.2);
          break;
      }
      
      return {
        ...competitor,
        price: Math.round(newPrice),
        marketShare: Math.max(5, Math.min(40, newMarketShare))
      };
    });
  }

  /**
   * Generate contextual events and memos based on game state
   */
  private static generateEvents(gameState: GameState, financialResults: any, marketData: any): GameEvent[] {
    const events: GameEvent[] = [];
    const year = gameState.session.year + 1;
    
    // Cash flow warnings
    if (financialResults.finances.cash < 50000) {
      events.push({
        id: `cash_warning_${year}`,
        type: 'memo',
        title: 'Critical Cash Flow Warning',
        content: `To: President\nFrom: J. Baker, Vice President Finance\nRegarding: Urgent Cash Position\n\nDear Mr. President:\n\nOur cash position has fallen to $${financialResults.finances.cash.toLocaleString()}, which is critically low. Immediate action is required to avoid operational difficulties.\n\nRecommendations:\n1. Consider emergency financing\n2. Reduce discretionary spending\n3. Accelerate collections\n4. Review pricing strategy\n\nSincerely,\nJ. Baker\nVice President, Finance`,
        severity: 'critical',
        year,
        acknowledged: false
      });
    }
    
    // Market performance updates
    if (marketData.marketShare > gameState.marketing.marketShare + 2) {
      events.push({
        id: `market_success_${year}`,
        type: 'memo',
        title: 'Strong Market Performance',
        content: `To: President\nFrom: G. Bush, Vice President Marketing\nRegarding: Market Share Growth\n\nDear Mr. President:\n\nExcellent news! Our market share has increased to ${marketData.marketShare.toFixed(1)}%, up from ${gameState.marketing.marketShare.toFixed(1)}%. Our strategy is working well.\n\nKey factors:\n- Competitive pricing strategy\n- Effective advertising campaigns\n- Strong product positioning\n\nSincerely,\nG. Bush\nVice President, Marketing`,
        severity: 'info',
        year,
        acknowledged: false
      });
    }
    
    // Level advancement notifications
    const newLevel = this.checkLevelAdvancement(gameState, financialResults);
    if (newLevel > gameState.session.level) {
      const levelTitles = {
        [GameLevel.GROWTH]: 'Level II: The Growth Phase',
        [GameLevel.INDEPENDENCE]: 'Level III: The Independence Phase',
        [GameLevel.NEW_PRODUCTS]: 'Level IV: The New Products Phase',
        [GameLevel.NEW_MARKETS]: 'Level V: The New Markets Phase'
      };
      
      events.push({
        id: `level_advance_${newLevel}`,
        type: 'memo',
        title: `Congratulations - ${levelTitles[newLevel as keyof typeof levelTitles]}`,
        content: this.getLevelAdvancementMessage(newLevel),
        severity: 'info',
        year,
        acknowledged: false
      });
    }
    
    return events;
  }

  /**
   * Check if player qualifies for level advancement
   */
  private static checkLevelAdvancement(gameState: GameState, financialResults: any): GameLevel {
    const currentLevel = gameState.session.level;
    const year = gameState.session.year;
    const cash = financialResults.finances.cash;
    const revenue = financialResults.revenue;
    
    // Level advancement criteria based on original game
    switch (currentLevel) {
      case GameLevel.STARTUP:
        // Advance to Growth after successful operations (typically year 3-4)
        if (year >= 3 && cash > 200000 && revenue > 500000) {
          return GameLevel.GROWTH;
        }
        break;
        
      case GameLevel.GROWTH:
        // Advance to Independence after establishing manufacturing
        if (year >= 6 && cash > 500000 && gameState.finances.plant > 1000000) {
          return GameLevel.INDEPENDENCE;
        }
        break;
        
      case GameLevel.INDEPENDENCE:
        // Advance to New Products after R&D success
        if (year >= 9 && gameState.research.rdBudget > 100000 && revenue > 2000000) {
          return GameLevel.NEW_PRODUCTS;
        }
        break;
        
      case GameLevel.NEW_PRODUCTS:
        // Advance to New Markets after multi-product success
        if (year >= 12 && revenue > 5000000 && gameState.marketing.marketShare > 15) {
          return GameLevel.NEW_MARKETS;
        }
        break;
    }
    
    return currentLevel;
  }

  /**
   * Get level advancement message content
   */
  private static getLevelAdvancementMessage(level: GameLevel): string {
    const messages = {
      [GameLevel.GROWTH]: `Congratulations! You have entered LEVEL II: THE GROWTH PHASE!\n\nNow that your company has begun to establish itself, you have decided to have your Asian Supplier stop manufacturing Pet-Bots for you after this year. Therefore, you are going to have to build, finance, and operate your own factory and in the process take your company public in an Initial Public Offering (IPO) by selling Common Stock on the Over-The-Counter Exchange (OTC).\n\nReview your Business Plan for detailed descriptions of your new decisions, reports, financing considerations, and the Pro Forma Planner.`,
      
      [GameLevel.INDEPENDENCE]: `Congratulations! You have entered LEVEL III: THE INDEPENDENCE PHASE!\n\nRenaissance Technologies, your venture capital firm, has sold off all of its Common Stock holdings in your company and has left you completely on your own. In order to realize even greater marketing efficiencies, you have decided to replace your independent sales representatives with your own sales force, set a commission policy for your salespeople, and establish a credit policy for your customers. You must also establish and fund a formalized Research & Development department and set specific budgets for R&D expenditures on Pet Bots and other proposed future products.\n\nReview your Business Plan for detailed descriptions of your new decisions.`,
      
      [GameLevel.NEW_PRODUCTS]: `Congratulations! You have entered Level IV: THE NEW PRODUCTS PHASE!\n\nIn this phase you will be introducing new products into the marketplace as they are developed. Your R&D department will notify you when new products have been completed and are ready for market. In addition, your Marketing department will send you a memo which includes their marketing decision recommendations and sales forecasts.\n\nReview your Business Plan for descriptions of your new decisions.`,
      
      [GameLevel.NEW_MARKETS]: `Congratulations! You have entered the most challenging level, Level V: THE NEW MARKETS PHASE!\n\nYou have grown large enough to enter new geographical markets beyond the Eastern U.S.A. The two markets into which you can expand are the Western U.S.A. and Canada. Both markets will take three years to reach their full potential once you enter them. When developed to full size, the Western market will be equal in size to the Eastern market, and the Canadian market will be half the size of the Eastern market.`
    };
    
    return messages[level] || 'Level advancement achieved!';
  }


  /**
   * Calculate Pro-Forma projections
   */
  static calculateProForma(gameState: GameState, decisions: Decision, salesProjection: number) {
    const price = decisions.price || gameState.marketing.price;
    const adSpend = decisions.advertisingBudget || gameState.marketing.advertisingBudget;
    const rdSpend = decisions.rdBudget || gameState.research.rdBudget;
    
    const projectedRevenue = salesProjection * price;
    const projectedCOGS = salesProjection * this.calculateManufacturingCost(gameState.session.level, decisions);
    const projectedGrossProfit = projectedRevenue - projectedCOGS;
    const projectedOperatingExpenses = adSpend + rdSpend + (gameState.finances.totalAssets * this.OVERHEAD_RATE);
    const projectedNetIncome = projectedGrossProfit - projectedOperatingExpenses;
    const projectedCashFlow = projectedNetIncome + (gameState.finances.plant * 0.1);
    
    return {
      salesProjection,
      revenue: projectedRevenue,
      costOfGoodsSold: projectedCOGS,
      grossProfit: projectedGrossProfit,
      operatingExpenses: projectedOperatingExpenses,
      netIncome: projectedNetIncome,
      cashFlow: projectedCashFlow
    };
  }

  /**
   * Check if player meets level progression criteria
   */
  static checkLevelProgression(gameState: GameState): { shouldAdvance: boolean; newLevel?: GameLevel; message?: string } {
    const currentLevel = gameState.session.level;
    const config = this.LEVEL_CONFIGS[currentLevel];
    
    if (!config.nextLevelTrigger) {
      return { shouldAdvance: false }; // Already at max level
    }

    const trigger = config.nextLevelTrigger;
    let currentValue = 0;
    let metricName = '';

    switch (trigger.metric) {
      case 'revenue':
        currentValue = gameState.marketing.unitsSold * gameState.marketing.price;
        metricName = 'annual revenue';
        break;
      case 'marketShare':
        currentValue = gameState.marketing.marketShare;
        metricName = 'market share';
        break;
      case 'netWorth':
        currentValue = gameState.finances.totalEquity;
        metricName = 'net worth';
        break;
      case 'newProducts':
        currentValue = gameState.research.completedProducts.length;
        metricName = 'products developed';
        break;
      default:
        return { shouldAdvance: false };
    }

    if (currentValue >= trigger.threshold) {
      const newLevel = (currentLevel + 1) as GameLevel;
      const newLevelName = this.getLevelName(newLevel);
      
      return {
        shouldAdvance: true,
        newLevel,
        message: `Congratulations! You have achieved ${metricName} of ${currentValue.toLocaleString()} and qualified for ${newLevelName}!`
      };
    }

    return { shouldAdvance: false };
  }

  /**
   * Advance player to next level
   */
  static advanceToNextLevel(gameState: GameState, newLevel: GameLevel): GameState {
    const levelEvents = this.generateLevelTransitionEvents(gameState.session.level, newLevel);
    
    return {
      ...gameState,
      session: {
        ...gameState.session,
        level: newLevel
      },
      gameEvents: [...gameState.gameEvents, ...levelEvents]
    };
  }

  /**
   * Generate events for level transitions
   */
  private static generateLevelTransitionEvents(oldLevel: GameLevel, newLevel: GameLevel): GameEvent[] {
    const events: GameEvent[] = [];
    
    switch (newLevel) {
      case GameLevel.GROWTH:
        events.push({
          id: Date.now().toString(),
          type: 'memo',
          title: 'Level II: Growth Phase Unlocked',
          content: 'Your Asian supplier relationship has ended. You must now build your own manufacturing facilities and prepare for an IPO. New factory construction options are now available.',
          severity: 'info',
          year: 0, // Will be set by caller
          acknowledged: false
        });
        break;
        
      case GameLevel.INDEPENDENCE:
        events.push({
          id: Date.now().toString(),
          type: 'memo',
          title: 'Level III: Independence Phase Unlocked',
          content: 'You have achieved independence from venture capital! You can now establish your own sales force, implement credit policies, and build a formalized R&D department.',
          severity: 'info',
          year: 0,
          acknowledged: false
        });
        break;
        
      case GameLevel.NEW_PRODUCTS:
        events.push({
          id: Date.now().toString(),
          type: 'memo',
          title: 'Level IV: New Products Phase Unlocked',
          content: 'Your R&D efforts have paid off! You can now launch new products and manage multiple product lines. Market introduction strategies are now critical.',
          severity: 'info',
          year: 0,
          acknowledged: false
        });
        break;
        
      case GameLevel.NEW_MARKETS:
        events.push({
          id: Date.now().toString(),
          type: 'memo',
          title: 'Level V: New Markets Phase Unlocked',
          content: 'Congratulations on reaching the final level! You can now expand into Western USA and Canadian markets while maintaining your existing operations.',
          severity: 'info',
          year: 0,
          acknowledged: false
        });
        break;
    }
    
    return events;
  }

  /**
   * Get level name string
   */
  private static getLevelName(level: GameLevel): string {
    switch (level) {
      case GameLevel.STARTUP: return "Level I: The Start-Up Phase";
      case GameLevel.GROWTH: return "Level II: The Growth Phase";
      case GameLevel.INDEPENDENCE: return "Level III: The Independence Phase";
      case GameLevel.NEW_PRODUCTS: return "Level IV: The New Products Phase";
      case GameLevel.NEW_MARKETS: return "Level V: The New Markets Phase";
      default: return "Unknown Level";
    }
  }

  /**
   * Generate bankruptcy and crisis scenarios
   */
  static generateCrisisEvents(gameState: GameState): GameEvent[] {
    const events: GameEvent[] = [];
    const currentYear = gameState.session.year;
    
    // Economic recession scenario (random chance)
    if (Math.random() < 0.15 && currentYear > 2) {
      events.push({
        id: `crisis_recession_${Date.now()}`,
        type: 'crisis',
        title: 'Economic Recession Forecast',
        content: 'Economic indicators suggest a possible recession in the next 2-3 years. Consumer spending may decline by 15-25%. Consider adjusting pricing strategies and reducing inventory levels.',
        severity: 'warning',
        year: currentYear,
        acknowledged: false
      });
    }

    // Supply chain disruption
    if (Math.random() < 0.1 && gameState.session.level === GameLevel.STARTUP) {
      events.push({
        id: `crisis_supply_${Date.now()}`,
        type: 'crisis',
        title: 'Asian Supplier Disruption',
        content: 'Your Asian supplier reports potential delivery delays due to shipping disruptions. Manufacturing costs may increase by 10-15% and delivery times may extend by 2-3 weeks.',
        severity: 'warning',
        year: currentYear,
        acknowledged: false
      });
    }

    // Technology disruption
    if (Math.random() < 0.12 && currentYear > 3) {
      events.push({
        id: `crisis_tech_${Date.now()}`,
        type: 'crisis',
        title: 'Technology Disruption Alert',
        content: 'A new technology breakthrough by a startup could potentially disrupt the PetBot market. Increased R&D investment may be necessary to remain competitive.',
        severity: 'warning',
        year: currentYear,
        acknowledged: false
      });
    }

    // Regulatory changes
    if (Math.random() < 0.08 && currentYear > 4) {
      events.push({
        id: `crisis_regulatory_${Date.now()}`,
        type: 'crisis',
        title: 'New Safety Regulations',
        content: 'Government is considering new safety regulations for electronic toys. Compliance costs could add $50-75 per unit. Public hearings scheduled for next quarter.',
        severity: 'warning',
        year: currentYear,
        acknowledged: false
      });
    }

    return events;
  }

  /**
   * Check if company should declare bankruptcy
   */
  static checkBankruptcy(gameState: GameState): boolean {
    const { finances } = gameState;
    
    // Bankruptcy conditions based on original game logic
    const totalDebt = finances.shortTermDebt + finances.longTermDebt;
    const netWorth = finances.totalEquity;
    const cashPosition = finances.cash;
    
    // Critical bankruptcy conditions
    if (cashPosition < -100000) return true; // Severely negative cash
    if (netWorth < -500000) return true; // Negative net worth beyond recovery
    if (totalDebt > 0 && netWorth / totalDebt < 0.1) return true; // Debt-to-equity ratio too high
    if (finances.totalAssets < totalDebt) return true; // Liabilities exceed assets
    
    return false;
  }

  /**
   * Generate bankruptcy event and end game
   */
  static generateBankruptcyEvent(gameState: GameState): GameEvent {
    const { finances } = gameState;
    const netWorth = finances.totalEquity;
    const totalDebt = finances.shortTermDebt + finances.longTermDebt;
    
    let bankruptcyReason = 'insufficient cash flow and negative net worth';
    if (finances.cash < -100000) {
      bankruptcyReason = 'severe cash flow crisis';
    } else if (totalDebt > 0 && finances.totalAssets < totalDebt) {
      bankruptcyReason = 'liabilities exceed assets';
    }

    return {
      id: `bankruptcy_${Date.now()}`,
      type: 'bankruptcy',
      title: 'BANKRUPTCY DECLARATION',
      content: `Your company has been forced to declare bankruptcy due to ${bankruptcyReason}. 
      
Final Financial Position:
• Net Worth: ${netWorth < 0 ? '-' : ''}$${Math.abs(netWorth).toLocaleString()}
• Cash Position: ${finances.cash < 0 ? '-' : ''}$${Math.abs(finances.cash).toLocaleString()}
• Total Debt: $${totalDebt.toLocaleString()}

The board of directors has voted to liquidate all assets. Better luck in your next venture!`,
      severity: 'error',
      year: gameState.session.year,
      acknowledged: false
    };
  }
}
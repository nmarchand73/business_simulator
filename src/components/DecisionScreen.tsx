import { useState, useEffect, useCallback } from 'react';
import { useGame } from '../context/GameContext';
import { Decision } from '../types/game';
import { TrendingUp, Factory, Lightbulb, ClipboardList } from 'lucide-react';

export default function DecisionScreen() {
  const { gameState, makeDecisions } = useGame();
  const [decisions, setDecisions] = useState<Decision>({});
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  
  // Initialize decisions when gameState is available
  useEffect(() => {
    if (gameState) {
      const initialDecisions = {
        price: gameState.marketing.price || 1000,
        advertisingBudget: gameState.marketing.advertisingBudget || 50000,
        productionLevel: gameState.operations.productionLevel || 1000,
        plantExpansion: gameState.operations.plantExpansion || 0,
        rdBudget: gameState.research.rdBudget || 0
      };
      setDecisions(initialDecisions);
      
      // Load any existing draft
      const draftKey = `draft_decisions_${gameState.session.id}`;
      const savedDraft = localStorage.getItem(draftKey);
      if (savedDraft) {
        try {
          const draftData = JSON.parse(savedDraft);
          setDecisions(draftData);
          setLastSaved(new Date(draftData.lastSaved));
        } catch (error) {
          console.warn('Failed to load draft decisions:', error);
        }
      }
    }
  }, [gameState]);

  // Auto-save draft decisions
  const saveDraft = useCallback(() => {
    if (gameState && Object.keys(decisions).length > 0) {
      const draftData = {
        ...decisions,
        lastSaved: new Date().toISOString()
      };
      const draftKey = `draft_decisions_${gameState.session.id}`;
      localStorage.setItem(draftKey, JSON.stringify(draftData));
      setLastSaved(new Date());
    }
  }, [decisions, gameState]);

  // Auto-save with debouncing
  useEffect(() => {
    const timer = setTimeout(() => {
      saveDraft();
    }, 2000); // Save 2 seconds after last change

    return () => clearTimeout(timer);
  }, [decisions, saveDraft]);
  
  const [usePercentage, setUsePercentage] = useState<{[key: string]: boolean}>({});

  if (!gameState) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-600">No Active Session</h2>
          <p className="text-gray-500">Please create a new session to make decisions.</p>
        </div>
      </div>
    );
  }

  const handleDecisionChange = (key: keyof Decision, value: string) => {
    const numValue = parseFloat(value) || 0;
    setDecisions(prev => ({
      ...prev,
      [key]: numValue
    }));
  };

  const handlePercentageChange = (key: keyof Decision, percentValue: string) => {
    const percent = parseFloat(percentValue) || 0;
    const currentValue = getCurrentValue(key);
    const newValue = currentValue * (1 + percent / 100);
    setDecisions(prev => ({
      ...prev,
      [key]: Math.max(0, newValue)
    }));
  };

  const getCurrentValue = (key: keyof Decision): number => {
    switch (key) {
      case 'price': return gameState.marketing.price;
      case 'advertisingBudget': return gameState.marketing.advertisingBudget;
      case 'productionLevel': return gameState.operations.productionLevel;
      case 'plantExpansion': return gameState.operations.plantExpansion;
      case 'rdBudget': return gameState.research.rdBudget;
      default: return 0;
    }
  };

  const validateDecision = (key: keyof Decision, value: number) => {
    const warnings: string[] = [];
    const errors: string[] = [];
    const current = getCurrentValue(key);
    const changePercent = current > 0 ? ((value - current) / current) * 100 : 0;

    switch (key) {
      case 'price':
        if (value < 100) {
          errors.push("Price must be at least $100 to cover basic costs");
        }
        if (value > current * 2) {
          warnings.push("Price increase >100% may severely reduce demand");
        } else if (value > current * 1.5) {
          warnings.push("Price increase >50% may significantly reduce demand");
        }
        if (value < current * 0.7) {
          warnings.push("Price cut >30% may trigger a price war");
        }
        break;
        
      case 'advertisingBudget':
        if (value > gameState.finances.cash * 0.5) {
          warnings.push("Advertising budget >50% of cash may strain finances");
        }
        if (value < current * 0.5 && current > 0) {
          warnings.push("Reducing advertising >50% may hurt market share");
        }
        break;
        
      case 'productionLevel':
        if (value > gameState.operations.productionCapacity * 1.2) {
          warnings.push("Production >120% of capacity requires overtime (higher costs)");
        }
        if (value < current * 0.5 && current > 0) {
          warnings.push("Reducing production >50% may signal market exit");
        }
        break;
        
      case 'plantExpansion':
        if (value > gameState.finances.cash * 0.8) {
          warnings.push("Plant expansion >80% of cash may cause liquidity issues");
        }
        break;
        
      case 'rdBudget':
        if (value > gameState.finances.cash * 0.3) {
          warnings.push("R&D budget >30% of cash may strain operations");
        }
        break;
    }

    return { 
      warnings, 
      errors, 
      isValid: errors.length === 0,
      risk: warnings.length > 0 ? 'medium' : changePercent > 25 ? 'low' : 'none'
    };
  };

  const getDecisionFeedback = (key: keyof Decision, value: number) => {
    const validation = validateDecision(key, value);
    const current = getCurrentValue(key);
    const change = value - current;
    const changePercent = current > 0 ? (change / current) * 100 : 0;

    let contextualTip = "";
    switch (key) {
      case 'price':
        if (change > 0) {
          contextualTip = `Higher prices increase profit margins but may reduce sales volume`;
        } else if (change < 0) {
          contextualTip = `Lower prices may increase market share but reduce profit per unit`;
        }
        break;
      case 'advertisingBudget':
        if (change > 0) {
          contextualTip = `Increased advertising can boost brand awareness and sales`;
        } else if (change < 0) {
          contextualTip = `Reduced advertising may save costs but could hurt market position`;
        }
        break;
    }

    return { ...validation, contextualTip, changePercent };
  };

  const validateAllDecisions = () => {
    const allErrors: string[] = [];
    const allWarnings: string[] = [];
    
    Object.entries(decisions).forEach(([key, value]) => {
      if (value !== undefined) {
        const validation = validateDecision(key as keyof Decision, value);
        allErrors.push(...validation.errors);
        allWarnings.push(...validation.warnings);
      }
    });

    return { errors: allErrors, warnings: allWarnings, isValid: allErrors.length === 0 };
  };

  const handleSubmitDecisions = () => {
    const validation = validateAllDecisions();
    
    if (!validation.isValid) {
      // Show friendly error message instead of harsh alert
      const errorMessage = `Please review the following issues before saving your strategy:

${validation.errors.map(error => `• ${error}`).join('\n')}

💡 Tip: Check the guidance below each field for help with valid ranges.`;
      
      alert(errorMessage);
      return;
    }

    if (validation.warnings.length > 0) {
      const confirmed = confirm(`📋 Strategy Review - Please Confirm:

${validation.warnings.map(warning => `• ${warning}`).join('\n')}

These decisions may have significant impact on your business. Would you like to proceed with this strategy?`);
      
      if (!confirmed) return;
    }

    makeDecisions(decisions);
    
    // Clear draft after successful save
    if (gameState) {
      const draftKey = `draft_decisions_${gameState.session.id}`;
      localStorage.removeItem(draftKey);
      setLastSaved(null);
    }
    
    // Show confirmation and navigate back
    alert(`🎉 Strategy Saved Successfully!

📊 Your Year ${gameState.session.year + 1} Business Plan:
• Price: $${decisions.price?.toLocaleString()}
• Advertising Budget: $${decisions.advertisingBudget?.toLocaleString()}
• Production Level: ${decisions.productionLevel?.toLocaleString()} units
• Plant Expansion: $${decisions.plantExpansion?.toLocaleString()}
${gameState.session.level >= 3 ? `• R&D Budget: $${decisions.rdBudget?.toLocaleString()}` : ''}

🚀 Ready for the next step! You can now:
1. Review Pro-Forma Analysis to see projected results
2. Process Year to execute your strategy
3. Check Annual Report for detailed outcomes

Great strategic thinking! 💪`);
  };

  const decisionCategories = [
    {
      title: 'Marketing Decisions',
      icon: TrendingUp,
      color: 'bg-blue-500',
      decisions: [
        {
          key: 'price' as keyof Decision,
          label: 'Product Price per Unit',
          description: 'Set the selling price for your PetBot products',
          unit: '$',
          min: 100,
          max: 5000,
          step: 10
        },
        {
          key: 'advertisingBudget' as keyof Decision,
          label: 'Advertising Budget',
          description: 'Annual marketing and advertising expenditure',
          unit: '$',
          min: 0,
          max: 1000000,
          step: 1000
        }
      ]
    },
    {
      title: 'Operations Decisions',
      icon: Factory,
      color: 'bg-green-500',
      decisions: [
        {
          key: 'productionLevel' as keyof Decision,
          label: 'Production Level',
          description: 'Number of units to produce this year',
          unit: 'units',
          min: 0,
          max: 50000,
          step: 100
        },
        {
          key: 'plantExpansion' as keyof Decision,
          label: 'Plant Expansion',
          description: 'Investment in additional manufacturing capacity',
          unit: '$',
          min: 0,
          max: 5000000,
          step: 10000
        }
      ]
    }
  ];

  // Add R&D category for Level III+
  if (gameState.session.level >= 3) {
    decisionCategories.push({
      title: 'Research & Development',
      icon: Lightbulb,
      color: 'bg-purple-500',
      decisions: [
        {
          key: 'rdBudget' as keyof Decision,
          label: 'R&D Budget',
          description: 'Annual research and development expenditure',
          unit: '$',
          min: 0,
          max: 2000000,
          step: 5000
        }
      ]
    });
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="card p-6 mb-6 bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 space-y-3 sm:space-y-0">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-500 text-white p-2 sm:p-3 rounded-lg">
              <ClipboardList size={20} className="sm:w-6 sm:h-6" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Strategic Planning</h1>
              <p className="text-sm sm:text-base text-blue-600 font-medium">Year {gameState.session.year + 1} Business Decisions</p>
            </div>
          </div>
          
          {/* Auto-save indicator */}
          {lastSaved && (
            <div className="text-xs sm:text-sm text-gray-500 flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span>Draft saved {lastSaved.toLocaleTimeString()}</span>
            </div>
          )}
        </div>
        
        <p className="text-gray-700 mb-4">
          Set your business strategy for the upcoming year. These decisions will determine your company's 
          performance in the marketplace and impact your financial results.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-3 sm:p-4 bg-blue-100 rounded-lg">
            <h3 className="font-semibold text-blue-900 mb-2 text-sm sm:text-base">💡 Decision Tips</h3>
            <ul className="text-xs sm:text-sm text-blue-800 space-y-1">
              <li>• Higher prices = more profit per unit, but fewer sales</li>
              <li>• More advertising = higher market awareness</li>
              <li>• Production capacity limits your sales potential</li>
              {gameState.session.level >= 2 && <li>• Plant expansion increases future capacity</li>}
              {gameState.session.level >= 3 && <li>• R&D investments enable new products</li>}
            </ul>
          </div>
          
          <div className="p-3 sm:p-4 bg-green-100 rounded-lg">
            <h3 className="font-semibold text-green-900 mb-2 text-sm sm:text-base">📊 Input Methods</h3>
            <ul className="text-xs sm:text-sm text-green-800 space-y-1">
              <li>• Enter exact values directly</li>
              <li>• Or use percentage changes from last year</li>
              <li>• Check the "%" box to switch input modes</li>
              <li>• Review current vs new values below each field</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {decisionCategories.map((category) => (
          <div key={category.title} className="card p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className={`${category.color} text-white p-2 rounded-lg`}>
                <category.icon size={24} />
              </div>
              <h2 className="text-xl font-semibold text-gray-900">{category.title}</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {category.decisions.map((decision) => (
                <div key={decision.key} className="border border-gray-200 rounded-lg p-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {decision.label}
                  </label>
                  <p className="text-xs text-gray-500 mb-3">{decision.description}</p>
                  
                  <div className="space-y-3">
                    {/* Percentage Input Option */}
                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id={`${decision.key}-percent`}
                        checked={usePercentage[decision.key] || false}
                        onChange={(e) => setUsePercentage(prev => ({
                          ...prev,
                          [decision.key]: e.target.checked
                        }))}
                        className="rounded"
                      />
                      <label 
                        htmlFor={`${decision.key}-percent`}
                        className="text-sm text-gray-600"
                      >
                        Use percentage change from last year
                      </label>
                    </div>

                    {usePercentage[decision.key] ? (
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-gray-500">Last year:</span>
                        <span className="font-mono text-sm">
                          {decision.unit}{getCurrentValue(decision.key).toLocaleString()}
                        </span>
                        <input
                          type="number"
                          placeholder="0"
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                          onChange={(e) => handlePercentageChange(decision.key, e.target.value)}
                        />
                        <span className="text-sm text-gray-500">%</span>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-gray-500">{decision.unit}</span>
                        <input
                          type="number"
                          min={decision.min}
                          max={decision.max}
                          step={decision.step}
                          value={decisions[decision.key] || 0}
                          onChange={(e) => handleDecisionChange(decision.key, e.target.value)}
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                        />
                      </div>
                    )}

                    {/* Current vs New Value Display */}
                    <div className="text-xs text-gray-500 space-y-1">
                      <div>Current: {decision.unit}{getCurrentValue(decision.key).toLocaleString()}</div>
                      <div>New: {decision.unit}{(decisions[decision.key] || 0).toLocaleString()}</div>
                      {decisions[decision.key] !== getCurrentValue(decision.key) && (
                        <div className={`font-medium ${
                          (decisions[decision.key] || 0) > getCurrentValue(decision.key) 
                            ? 'text-green-600' 
                            : 'text-red-600'
                        }`}>
                          Change: {((decisions[decision.key] || 0) - getCurrentValue(decision.key) >= 0 ? '+' : '')}
                          {decision.unit}{((decisions[decision.key] || 0) - getCurrentValue(decision.key)).toLocaleString()}
                        </div>
                      )}
                    </div>

                    {/* Real-time Validation Feedback */}
                    {decisions[decision.key] !== undefined && decisions[decision.key] !== getCurrentValue(decision.key) && (
                      <div className="mt-2 space-y-1">
                        {(() => {
                          const feedback = getDecisionFeedback(decision.key, decisions[decision.key] || 0);
                          return (
                            <>
                              {feedback.errors.length > 0 && (
                                <div className="text-xs text-red-700 bg-red-50 border border-red-200 rounded p-2">
                                  <div className="font-medium">❌ Error:</div>
                                  {feedback.errors.map((error, i) => (
                                    <div key={i}>• {error}</div>
                                  ))}
                                </div>
                              )}
                              {feedback.warnings.length > 0 && (
                                <div className="text-xs text-orange-700 bg-orange-50 border border-orange-200 rounded p-2">
                                  <div className="font-medium">⚠️ Warning:</div>
                                  {feedback.warnings.map((warning, i) => (
                                    <div key={i}>• {warning}</div>
                                  ))}
                                </div>
                              )}
                              {feedback.contextualTip && feedback.errors.length === 0 && (
                                <div className="text-xs text-blue-700 bg-blue-50 border border-blue-200 rounded p-2">
                                  <div className="font-medium">💡 Impact:</div>
                                  <div>• {feedback.contextualTip}</div>
                                  {Math.abs(feedback.changePercent) > 10 && (
                                    <div>• {Math.abs(feedback.changePercent).toFixed(0)}% change from last year</div>
                                  )}
                                </div>
                              )}
                            </>
                          );
                        })()}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Submit Decisions */}
      <div className="card p-4 sm:p-6 mt-6 bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
          <div className="flex-1">
            <h3 className="text-lg sm:text-xl font-semibold text-gray-900 flex items-center">
              <TrendingUp className="mr-2 text-green-600 sm:w-6 sm:h-6" size={20} />
              Finalize Your Strategy
            </h3>
            <p className="text-sm sm:text-base text-gray-700 mt-1">
              Ready to commit to your Year {gameState.session.year + 1} business strategy? 
              You can review the Pro-Forma analysis before processing.
            </p>
          </div>
          <button
            onClick={handleSubmitDecisions}
            className={`px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 w-full sm:w-auto ${
              validateAllDecisions().isValid 
                ? 'btn btn-primary' 
                : 'btn bg-red-500 text-white hover:bg-red-600'
            }`}
          >
            {validateAllDecisions().isValid 
              ? '🎯 Save Strategy' 
              : '❌ Fix Errors to Save'
            }
          </button>
        </div>
      </div>

      {/* Quick Summary */}
      <div className="mt-4 p-6 bg-gradient-to-r from-gray-50 to-blue-50 rounded-lg border border-gray-200">
        <h4 className="font-semibold text-gray-900 mb-4 flex items-center">
          📋 Strategy Summary
        </h4>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="bg-white p-3 rounded-lg shadow-sm">
            <span className="text-xs text-gray-500 uppercase font-medium">Price per Unit</span>
            <div className="font-bold text-lg text-gray-900">${decisions.price?.toLocaleString()}</div>
            {getCurrentValue('price') !== decisions.price && (
              <div className={`text-xs font-medium ${(decisions.price || 0) > getCurrentValue('price') ? 'text-green-600' : 'text-red-600'}`}>
                {(decisions.price || 0) > getCurrentValue('price') ? '↗ +' : '↘ '}{Math.abs((decisions.price || 0) - getCurrentValue('price')).toLocaleString()}
                <span className="ml-1 opacity-75">
                  {(decisions.price || 0) > getCurrentValue('price') ? 'Increase' : 'Decrease'}
                </span>
              </div>
            )}
          </div>
          <div className="bg-white p-3 rounded-lg shadow-sm">
            <span className="text-xs text-gray-500 uppercase font-medium">Advertising</span>
            <div className="font-bold text-lg text-gray-900">${decisions.advertisingBudget?.toLocaleString()}</div>
            {getCurrentValue('advertisingBudget') !== decisions.advertisingBudget && (
              <div className={`text-xs font-medium ${(decisions.advertisingBudget || 0) > getCurrentValue('advertisingBudget') ? 'text-green-600' : 'text-red-600'}`}>
                {(decisions.advertisingBudget || 0) > getCurrentValue('advertisingBudget') ? '↗ +' : '↘ '}{Math.abs((decisions.advertisingBudget || 0) - getCurrentValue('advertisingBudget')).toLocaleString()}
                <span className="ml-1 opacity-75">
                  {(decisions.advertisingBudget || 0) > getCurrentValue('advertisingBudget') ? 'Increase' : 'Decrease'}
                </span>
              </div>
            )}
          </div>
          <div className="bg-white p-3 rounded-lg shadow-sm">
            <span className="text-xs text-gray-500 uppercase font-medium">Production</span>
            <div className="font-bold text-lg text-gray-900">{decisions.productionLevel?.toLocaleString()}</div>
            <div className="text-xs text-gray-500">units</div>
          </div>
          <div className="bg-white p-3 rounded-lg shadow-sm">
            <span className="text-xs text-gray-500 uppercase font-medium">Plant Expansion</span>
            <div className="font-bold text-lg text-gray-900">${decisions.plantExpansion?.toLocaleString()}</div>
            {getCurrentValue('plantExpansion') !== decisions.plantExpansion && (
              <div className={`text-xs font-medium ${(decisions.plantExpansion || 0) > getCurrentValue('plantExpansion') ? 'text-green-600' : 'text-red-600'}`}>
                {(decisions.plantExpansion || 0) > getCurrentValue('plantExpansion') ? '↗ +' : '↘ '}{Math.abs((decisions.plantExpansion || 0) - getCurrentValue('plantExpansion')).toLocaleString()}
                <span className="ml-1 opacity-75">
                  {(decisions.plantExpansion || 0) > getCurrentValue('plantExpansion') ? 'Investment' : 'Reduction'}
                </span>
              </div>
            )}
          </div>
          {gameState.session.level >= 3 && (
            <div className="bg-white p-3 rounded-lg shadow-sm">
              <span className="text-xs text-gray-500 uppercase font-medium">R&D Budget</span>
              <div className="font-bold text-lg text-gray-900">${decisions.rdBudget?.toLocaleString()}</div>
              {getCurrentValue('rdBudget') !== decisions.rdBudget && (
                <div className={`text-xs font-medium ${(decisions.rdBudget || 0) > getCurrentValue('rdBudget') ? 'text-green-600' : 'text-red-600'}`}>
                  {(decisions.rdBudget || 0) > getCurrentValue('rdBudget') ? '↗ +' : '↘ '}{Math.abs((decisions.rdBudget || 0) - getCurrentValue('rdBudget')).toLocaleString()}
                  <span className="ml-1 opacity-75">
                    {(decisions.rdBudget || 0) > getCurrentValue('rdBudget') ? 'Investment' : 'Reduction'}
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
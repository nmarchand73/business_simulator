import { useState, useEffect, useCallback } from 'react';
import { useGame } from '../context/GameContext';
import { Decision } from '../types/game';
import { useNavigate } from 'react-router-dom';
import { TrendingUp, Factory, Lightbulb, ClipboardList } from 'lucide-react';
import toast from 'react-hot-toast';
import ConfirmDialog from './ConfirmDialog';

export default function DecisionScreen() {
  const { gameState, makeDecisions } = useGame();
  const navigate = useNavigate();
  const [decisions, setDecisions] = useState<Decision>({});
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [pendingAction, setPendingAction] = useState<(() => void) | null>(null);
  const [warningMessages, setWarningMessages] = useState<string[]>([]);
  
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
      
      // Load any existing draft first
      const draftKey = `draft_decisions_${gameState.session.id}`;
      const savedDraft = localStorage.getItem(draftKey);
      if (savedDraft) {
        try {
          const draftData = JSON.parse(savedDraft);
          // Remove lastSaved from draft data before setting decisions
          const { lastSaved: draftLastSaved, ...draftDecisions } = draftData;
          // Only use draft if it has valid decision values
          if (Object.keys(draftDecisions).length > 0) {
            setDecisions(draftDecisions);
            if (draftLastSaved) {
              setLastSaved(new Date(draftLastSaved));
            }
          } else {
            setDecisions(initialDecisions);
          }
        } catch (error) {
          console.warn('Failed to load draft decisions:', error);
          setDecisions(initialDecisions);
        }
      } else {
        setDecisions(initialDecisions);
      }
      // Mark initial load as complete after a short delay
      setTimeout(() => setIsInitialLoad(false), 100);
    }
  }, [gameState]);

  // Auto-save draft decisions
  const saveDraft = useCallback(() => {
    if (gameState && !isInitialLoad) {
      // Only save if we have meaningful decision data
      const hasDecisions = decisions.price !== undefined || 
                          decisions.advertisingBudget !== undefined ||
                          decisions.productionLevel !== undefined ||
                          decisions.plantExpansion !== undefined ||
                          decisions.rdBudget !== undefined;
      
      if (hasDecisions) {
        const draftData = {
          ...decisions,
          lastSaved: new Date().toISOString()
        };
        const draftKey = `draft_decisions_${gameState.session.id}`;
        try {
          localStorage.setItem(draftKey, JSON.stringify(draftData));
          setLastSaved(new Date());
        } catch (error) {
          console.warn('Failed to save draft decisions:', error);
        }
      }
    }
  }, [decisions, gameState, isInitialLoad]);

  // Auto-save with debouncing
  useEffect(() => {
    if (isInitialLoad) return; // Don't auto-save on initial load
    
    const timer = setTimeout(() => {
      saveDraft();
    }, 2000); // Save 2 seconds after last change

    return () => clearTimeout(timer);
  }, [decisions, saveDraft, isInitialLoad]);
  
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
      // Show friendly error toast
      toast.error(
        `Please review the following issues:\n${validation.errors.map(e => `• ${e}`).join('\n')}`,
        { duration: 6000 }
      );
      return;
    }

    if (validation.warnings.length > 0) {
      // Show confirmation dialog for warnings
      setWarningMessages(validation.warnings);
      setPendingAction(() => () => {
        saveDecisions();
      });
      setShowConfirmDialog(true);
      return;
    }

    saveDecisions();
  };

  const saveDecisions = () => {
    makeDecisions(decisions);
    
    // Clear draft after successful save
    if (gameState) {
      try {
        const draftKey = `draft_decisions_${gameState.session.id}`;
        localStorage.removeItem(draftKey);
        setLastSaved(null);
      } catch (error) {
        console.warn('Failed to clear draft decisions:', error);
      }
    }
    
    // Show success toast with summary
    toast.success(
      `Strategy saved! Ready for Year ${gameState.session.year + 1}`,
      { duration: 4000 }
    );
  };

  const handleContinueToProForma = () => {
    saveDecisions();
    navigate('/game/proforma');
  };

  const handleContinueToMainMenu = () => {
    saveDecisions();
    navigate('/game');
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
    <div className="max-w-6xl mx-auto">
      {/* Header Section */}
      <div className="card p-6 md:p-8 mb-8 bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 border-l-4 border-blue-500 shadow-lg">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6 space-y-4 lg:space-y-0">
          <div className="flex items-center space-x-4">
            <div className="bg-blue-600 text-white p-3 rounded-xl shadow-md">
              <ClipboardList size={28} />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-1">Strategic Planning</h1>
              <p className="text-base md:text-lg text-blue-700 font-semibold">Year {gameState.session.year + 1} Business Decisions</p>
            </div>
          </div>
          
          {/* Auto-save indicator */}
          {lastSaved && (
            <div className="flex items-center space-x-2 px-4 py-2 bg-green-100 rounded-full border border-green-300">
              <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-green-800">Draft saved {lastSaved.toLocaleTimeString()}</span>
            </div>
          )}
        </div>
        
        <p className="text-gray-700 text-base md:text-lg mb-6 leading-relaxed">
          Set your business strategy for the upcoming year. These decisions will determine your company's 
          performance in the marketplace and impact your financial results.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 md:p-5 bg-blue-100/80 rounded-xl border border-blue-200">
            <h3 className="font-bold text-blue-900 mb-3 text-base md:text-lg flex items-center">
              <span className="mr-2">💡</span> Decision Tips
            </h3>
            <ul className="text-sm md:text-base text-blue-800 space-y-2">
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Higher prices = more profit per unit, but fewer sales</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>More advertising = higher market awareness</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Production capacity limits your sales potential</span>
              </li>
              {gameState.session.level >= 2 && (
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Plant expansion increases future capacity</span>
                </li>
              )}
              {gameState.session.level >= 3 && (
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>R&D investments enable new products</span>
                </li>
              )}
            </ul>
          </div>
          
          <div className="p-4 md:p-5 bg-green-100/80 rounded-xl border border-green-200">
            <h3 className="font-bold text-green-900 mb-3 text-base md:text-lg flex items-center">
              <span className="mr-2">📊</span> Input Methods
            </h3>
            <ul className="text-sm md:text-base text-green-800 space-y-2">
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Enter exact values directly</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Or use percentage changes from last year</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Check the "%" box to switch input modes</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Review current vs new values below each field</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="space-y-8">
        {decisionCategories.map((category) => (
          <div key={category.title} className="card p-6 md:p-8 shadow-md">
            <div className="flex items-center space-x-4 mb-6 pb-4 border-b border-gray-200">
              <div className={`${category.color} text-white p-3 rounded-xl shadow-md`}>
                <category.icon size={28} />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">{category.title}</h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {category.decisions.map((decision) => (
                <div key={decision.key} className="border-2 border-gray-200 rounded-xl p-5 md:p-6 hover:border-primary-300 hover:shadow-md transition-all bg-white">
                  <label className="block text-base md:text-lg font-semibold text-gray-900 mb-2">
                    {decision.label}
                  </label>
                  <p className="text-sm text-gray-600 mb-4 leading-relaxed">{decision.description}</p>
                  
                  <div className="space-y-3">
                    {/* Percentage Input Option */}
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-3">
                      <div className="flex items-center space-x-2 mb-2">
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
                          className="text-sm font-semibold text-gray-900 cursor-pointer"
                        >
                          Use percentage change from last year
                        </label>
                      </div>
                      <p className="text-xs text-gray-600 ml-6">
                        {usePercentage[decision.key] 
                          ? `Enter a percentage (e.g., +10 for 10% increase, -5 for 5% decrease)`
                          : `Enter the exact value directly, or check this box to use percentage changes`}
                      </p>
                    </div>

                    {usePercentage[decision.key] ? (
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <span className="text-sm font-medium text-gray-700">Base value:</span>
                          <span className="font-mono text-sm font-semibold bg-gray-100 px-2 py-1 rounded">
                            {decision.unit}{getCurrentValue(decision.key).toLocaleString()}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <input
                            type="number"
                            placeholder="0"
                            className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-base font-semibold"
                            onChange={(e) => handlePercentageChange(decision.key, e.target.value)}
                            data-tutorial={
                              decision.key === 'price' ? 'price-input' :
                              decision.key === 'advertisingBudget' ? 'advertising-input' :
                              decision.key === 'productionLevel' ? 'production-input' : undefined
                            }
                          />
                          <span className="text-base font-semibold text-gray-700 px-3 py-3 bg-gray-100 rounded-xl">%</span>
                        </div>
                        <p className="text-xs text-gray-500">
                          Enter positive number for increase (e.g., 10 = +10%), negative for decrease (e.g., -5 = -5%)
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <span className="text-base font-semibold text-gray-700 px-3 py-3 bg-gray-100 rounded-xl">
                            {decision.unit}
                          </span>
                          <input
                            type="number"
                            min={decision.min}
                            max={decision.max}
                            step={decision.step}
                            value={decisions[decision.key] || 0}
                            onChange={(e) => handleDecisionChange(decision.key, e.target.value)}
                            className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-base font-semibold"
                            placeholder={`Enter value (${decision.unit}${decision.min.toLocaleString()} - ${decision.unit}${decision.max.toLocaleString()})`}
                            data-tutorial={
                              decision.key === 'price' ? 'price-input' :
                              decision.key === 'advertisingBudget' ? 'advertising-input' :
                              decision.key === 'productionLevel' ? 'production-input' : undefined
                            }
                          />
                        </div>
                        <p className="text-xs text-gray-500">
                          Range: {decision.unit}{decision.min.toLocaleString()} - {decision.unit}{decision.max.toLocaleString()}
                        </p>
                      </div>
                    )}

                    {/* Current vs New Value Display */}
                    <div className="mt-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div>
                          <div className="text-xs text-gray-500 mb-1">Current Value</div>
                          <div className="font-semibold text-gray-700">
                            {decision.unit}{getCurrentValue(decision.key).toLocaleString()}
                          </div>
                        </div>
                        <div>
                          <div className="text-xs text-gray-500 mb-1">New Value</div>
                          <div className={`font-semibold ${
                            decisions[decision.key] !== getCurrentValue(decision.key)
                              ? (decisions[decision.key] || 0) > getCurrentValue(decision.key)
                                ? 'text-green-600'
                                : 'text-red-600'
                              : 'text-gray-700'
                          }`}>
                            {decision.unit}{(decisions[decision.key] || 0).toLocaleString()}
                          </div>
                        </div>
                      </div>
                      {decisions[decision.key] !== undefined && decisions[decision.key] !== getCurrentValue(decision.key) && (
                        <div className={`mt-2 pt-2 border-t border-gray-300 text-sm font-semibold ${
                          (decisions[decision.key] || 0) > getCurrentValue(decision.key) 
                            ? 'text-green-600' 
                            : 'text-red-600'
                        }`}>
                          <span className="mr-1">
                            {(decisions[decision.key] || 0) > getCurrentValue(decision.key) ? '↑' : '↓'}
                          </span>
                          Change: {((decisions[decision.key] || 0) - getCurrentValue(decision.key) >= 0 ? '+' : '')}
                          {decision.unit}{Math.abs((decisions[decision.key] || 0) - getCurrentValue(decision.key)).toLocaleString()}
                          ({Math.round(((decisions[decision.key] || 0) - getCurrentValue(decision.key)) / getCurrentValue(decision.key) * 100)}%)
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
      <div className="card p-6 md:p-8 mt-8 bg-gradient-to-r from-green-50 via-blue-50 to-indigo-50 border-2 border-green-300 shadow-lg">
        <div className="flex flex-col space-y-6">
          <div className="flex-1">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 flex items-center mb-3">
              <TrendingUp className="mr-3 text-green-600" size={32} />
              Finalize Your Strategy
            </h3>
            <p className="text-base md:text-lg text-gray-700 leading-relaxed">
              Ready to commit to your Year {gameState.session.year + 1} business strategy? 
              You can review the Pro-Forma analysis before processing.
            </p>
          </div>
          
          <div className="flex flex-col md:flex-row gap-4">
            <button
              onClick={handleSubmitDecisions}
              className={`flex-1 px-8 py-4 text-lg font-bold shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-200 rounded-xl ${
                validateAllDecisions().isValid 
                  ? 'btn btn-primary' 
                  : 'bg-red-600 text-white hover:bg-red-700'
              }`}
            >
              {validateAllDecisions().isValid 
                ? '💾 Save Strategy' 
                : '❌ Fix Errors to Save'
              }
            </button>
            
            {validateAllDecisions().isValid && (
              <>
                <button
                  onClick={handleContinueToProForma}
                  className="flex-1 btn bg-indigo-600 text-white hover:bg-indigo-700 px-8 py-4 text-lg font-bold shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-200 rounded-xl"
                >
                  📊 Save & Review Pro-Forma
                </button>
                <button
                  onClick={handleContinueToMainMenu}
                  className="flex-1 btn btn-secondary px-8 py-4 text-lg font-bold rounded-xl"
                >
                  💾 Save & Return to Menu
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Confirmation Dialog */}
      <ConfirmDialog
        isOpen={showConfirmDialog}
        onClose={() => {
          setShowConfirmDialog(false);
          setPendingAction(null);
        }}
        onConfirm={() => {
          if (pendingAction) {
            pendingAction();
          }
        }}
        title="Strategy Review - Please Confirm"
        message={warningMessages.map(warning => `• ${warning}`).join('\n') + 
                 '\n\nThese decisions may have significant impact on your business. Would you like to proceed with this strategy?'}
        type="warning"
        confirmText="Proceed"
        cancelText="Review Again"
      />

      {/* Quick Summary */}
      <div className="mt-8 p-6 md:p-8 bg-gradient-to-r from-gray-50 to-blue-50 rounded-xl border-2 border-gray-300 shadow-md">
        <h4 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 flex items-center">
          <span className="mr-2">📋</span> Strategy Summary
        </h4>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-6">
          <div className="bg-white p-4 md:p-5 rounded-xl shadow-md border border-gray-200">
            <span className="text-xs text-gray-500 uppercase font-semibold tracking-wide">Price per Unit</span>
            <div className="font-bold text-xl md:text-2xl text-gray-900 mt-2">${decisions.price?.toLocaleString()}</div>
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
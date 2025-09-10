import { useState, useEffect } from 'react';
import { useGame } from '../context/GameContext';
import { Decision } from '../types/game';
import { Calculator, TrendingUp, FileText, DollarSign } from 'lucide-react';

export default function ProFormaScreen() {
  const { gameState, calculateProForma } = useGame();
  const [activeTab, setActiveTab] = useState('projections');
  const [salesProjection, setSalesProjection] = useState(1000);
  const [testDecisions, setTestDecisions] = useState<Decision>({
    price: gameState?.marketing.price || 1000,
    advertisingBudget: gameState?.marketing.advertisingBudget || 50000,
    productionLevel: gameState?.operations.productionLevel || 1000,
    plantExpansion: 0,
    rdBudget: gameState?.research.rdBudget || 0
  });
  const [proFormaResults, setProFormaResults] = useState<any>(null);

  useEffect(() => {
    if (gameState) {
      const results = calculateProForma(testDecisions, salesProjection);
      setProFormaResults(results);
    }
  }, [gameState, testDecisions, salesProjection, calculateProForma]);

  if (!gameState) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-600">No Active Session</h2>
          <p className="text-gray-500">Please create a new session to use Pro-Forma planning.</p>
        </div>
      </div>
    );
  }

  const tabs = [
    {
      id: 'projections',
      title: 'Sales Projections',
      icon: TrendingUp,
      description: 'Enter sales forecasts for planning'
    },
    {
      id: 'income',
      title: 'Pro-Forma Income Statement',
      icon: FileText,
      description: 'Projected profit and loss'
    },
    {
      id: 'balance',
      title: 'Pro-Forma Balance Sheet',
      icon: DollarSign,
      description: 'Projected financial position'
    }
  ];

  const handleDecisionChange = (key: keyof Decision, value: number) => {
    setTestDecisions(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const renderSalesProjections = () => (
    <div className="space-y-6">
      <div className="card p-6">
        <h3 className="text-xl font-semibold mb-4">Sales Projection Screen</h3>
        <p className="text-gray-600 mb-6">
          Enter a forecast of unit sales. The Planner uses these sales projections and your decisions 
          to generate the Pro-Forma Income Statement and Pro-Forma Balance Sheet.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Sales Projection Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Projected Unit Sales
            </label>
            <input
              type="number"
              min="0"
              max="100000"
              step="100"
              value={salesProjection}
              onChange={(e) => setSalesProjection(parseInt(e.target.value) || 0)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500"
            />
            <p className="text-xs text-gray-500 mt-1">Units expected to sell this year</p>
          </div>
          
          {/* Test Decisions */}
          <div className="space-y-4">
            <h4 className="font-medium text-gray-900">Test Decisions</h4>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Price per Unit
              </label>
              <input
                type="number"
                min="100"
                max="5000"
                value={testDecisions.price || 0}
                onChange={(e) => handleDecisionChange('price', parseInt(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Advertising Budget
              </label>
              <input
                type="number"
                min="0"
                max="1000000"
                step="1000"
                value={testDecisions.advertisingBudget || 0}
                onChange={(e) => handleDecisionChange('advertisingBudget', parseInt(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500"
              />
            </div>
            
            {gameState.session.level >= 3 && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  R&D Budget
                </label>
                <input
                  type="number"
                  min="0"
                  max="500000"
                  step="5000"
                  value={testDecisions.rdBudget || 0}
                  onChange={(e) => handleDecisionChange('rdBudget', parseInt(e.target.value) || 0)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500"
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Current vs Pro-Forma Comparison */}
      {proFormaResults && (
        <div className="card p-6">
          <h4 className="text-lg font-semibold mb-4">Scenario Comparison</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="font-semibold">Projected Revenue</div>
              <div className="text-lg font-mono text-green-600">
                ${proFormaResults.revenue.toLocaleString()}
              </div>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="font-semibold">Projected Profit</div>
              <div className={`text-lg font-mono ${
                proFormaResults.netIncome >= 0 ? 'text-green-600' : 'text-red-600'
              }`}>
                ${proFormaResults.netIncome.toLocaleString()}
              </div>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="font-semibold">Cash Flow</div>
              <div className={`text-lg font-mono ${
                proFormaResults.cashFlow >= 0 ? 'text-green-600' : 'text-red-600'
              }`}>
                ${proFormaResults.cashFlow.toLocaleString()}
              </div>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="font-semibold">Units Sold</div>
              <div className="text-lg font-mono text-blue-600">
                {salesProjection.toLocaleString()}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderProFormaIncome = () => {
    if (!proFormaResults) return <div>Loading...</div>;

    return (
      <div className="space-y-6">
        <div className="card p-6">
          <h3 className="text-xl font-semibold mb-4">Pro-Forma Income Statement</h3>
          <p className="text-gray-600 mb-6">
            This is a "pro-forma" projection of Profitability based upon YOUR decisions and YOUR sales 
            assumptions. This statement is updated whenever a decision or sales projection is changed.
          </p>
          
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
            <p className="text-sm text-yellow-800">
              <strong>REMEMBER!!!</strong> This projection is only as good as your sales forecasts! 
              It does not take into account the uncertainties of the marketplace. Your actual 
              results may be poorer (or better) than this Pro-Forma!
            </p>
          </div>

          <div className="space-y-4">
            {/* Revenue Section */}
            <div className="border-b pb-4">
              <h4 className="font-semibold text-gray-900 mb-3">Revenue</h4>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>Projected Unit Sales:</div>
                <div className="text-right font-mono">{salesProjection.toLocaleString()}</div>
                <div></div>
                
                <div>Price per Unit:</div>
                <div className="text-right font-mono">${(testDecisions.price || 0).toLocaleString()}</div>
                <div></div>
                
                <div className="font-semibold border-t pt-2">Total Revenue:</div>
                <div className="text-right font-mono font-semibold border-t pt-2">
                  ${proFormaResults.revenue.toLocaleString()}
                </div>
                <div className="border-t pt-2"></div>
              </div>
            </div>

            {/* Cost of Goods Sold */}
            <div className="border-b pb-4">
              <h4 className="font-semibold text-gray-900 mb-3">Cost of Goods Sold</h4>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>Unit Cost:</div>
                <div className="text-right font-mono">
                  ${(proFormaResults.costOfGoodsSold / salesProjection).toFixed(0)}
                </div>
                <div></div>
                
                <div className="font-semibold border-t pt-2">Total COGS:</div>
                <div className="text-right font-mono font-semibold border-t pt-2">
                  ${proFormaResults.costOfGoodsSold.toLocaleString()}
                </div>
                <div className="border-t pt-2"></div>
              </div>
            </div>

            {/* Gross Profit */}
            <div className="border-b pb-4">
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="font-semibold">Gross Profit:</div>
                <div className="text-right font-mono font-semibold">
                  ${proFormaResults.grossProfit.toLocaleString()}
                </div>
                <div></div>
              </div>
            </div>

            {/* Operating Expenses */}
            <div className="border-b pb-4">
              <h4 className="font-semibold text-gray-900 mb-3">Operating Expenses</h4>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>Advertising:</div>
                <div className="text-right font-mono">
                  ${(testDecisions.advertisingBudget || 0).toLocaleString()}
                </div>
                <div></div>
                
                {gameState.session.level >= 3 && (
                  <>
                    <div>Research & Development:</div>
                    <div className="text-right font-mono">
                      ${(testDecisions.rdBudget || 0).toLocaleString()}
                    </div>
                    <div></div>
                  </>
                )}
                
                <div>Other Operating Expenses:</div>
                <div className="text-right font-mono">
                  ${(proFormaResults.operatingExpenses - (testDecisions.advertisingBudget || 0) - (testDecisions.rdBudget || 0)).toLocaleString()}
                </div>
                <div></div>
                
                <div className="font-semibold border-t pt-2">Total Operating Expenses:</div>
                <div className="text-right font-mono font-semibold border-t pt-2">
                  ${proFormaResults.operatingExpenses.toLocaleString()}
                </div>
                <div className="border-t pt-2"></div>
              </div>
            </div>

            {/* Net Income */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="grid grid-cols-3 gap-4 text-lg font-semibold">
                <div>Net Income:</div>
                <div className={`text-right font-mono ${
                  proFormaResults.netIncome >= 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  ${proFormaResults.netIncome.toLocaleString()}
                </div>
                <div></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderProFormaBalance = () => {
    if (!proFormaResults) return <div>Loading...</div>;

    return (
      <div className="space-y-6">
        <div className="card p-6">
          <h3 className="text-xl font-semibold mb-4">Pro-Forma Balance Sheet</h3>
          <p className="text-gray-600 mb-6">
            This is a "pro-forma" projection of financial strength based upon YOUR decisions and YOUR sales 
            assumptions. This statement is updated whenever a decision or sales projection is changed.
          </p>
          
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
            <p className="text-sm text-yellow-800">
              <strong>REMEMBER!!!</strong> This projection is only as good as your sales forecasts! 
              It does not take into account the uncertainties of the marketplace. Your actual 
              results may be poorer (or better) than this Pro-Forma!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Assets */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-4 text-lg">Assets (Projected)</h4>
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>Cash:</div>
                  <div className="text-right font-mono">
                    ${(gameState.finances.cash + proFormaResults.cashFlow).toLocaleString()}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>Inventory:</div>
                  <div className="text-right font-mono">
                    ${gameState.finances.inventory.toLocaleString()}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>Plant & Equipment:</div>
                  <div className="text-right font-mono">
                    ${(gameState.finances.plant + (testDecisions.plantExpansion || 0)).toLocaleString()}
                  </div>
                </div>
                <div className="border-t pt-2 grid grid-cols-2 gap-4 text-sm font-semibold">
                  <div>Total Assets:</div>
                  <div className="text-right font-mono">
                    ${(gameState.finances.cash + proFormaResults.cashFlow + gameState.finances.inventory + gameState.finances.plant + (testDecisions.plantExpansion || 0)).toLocaleString()}
                  </div>
                </div>
              </div>
            </div>

            {/* Liabilities & Equity */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-4 text-lg">Liabilities & Equity (Projected)</h4>
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>Short-term Debt:</div>
                  <div className="text-right font-mono">
                    ${gameState.finances.shortTermDebt.toLocaleString()}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>Long-term Debt:</div>
                  <div className="text-right font-mono">
                    ${gameState.finances.longTermDebt.toLocaleString()}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>Common Stock:</div>
                  <div className="text-right font-mono">
                    ${gameState.finances.commonStock.toLocaleString()}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>Retained Earnings:</div>
                  <div className="text-right font-mono">
                    ${(gameState.finances.retainedEarnings + proFormaResults.netIncome).toLocaleString()}
                  </div>
                </div>
                <div className="border-t pt-2 grid grid-cols-2 gap-4 text-sm font-semibold">
                  <div>Total Liab. & Equity:</div>
                  <div className="text-right font-mono">
                    ${(gameState.finances.shortTermDebt + gameState.finances.longTermDebt + gameState.finances.commonStock + gameState.finances.retainedEarnings + proFormaResults.netIncome).toLocaleString()}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'projections': return renderSalesProjections();
      case 'income': return renderProFormaIncome();
      case 'balance': return renderProFormaBalance();
      default: return renderSalesProjections();
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="card p-6 mb-6">
        <div className="flex items-center space-x-3 mb-4">
          <Calculator className="text-primary-600" size={32} />
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Pro-Forma Planner</h1>
            <p className="text-gray-600">
              Test scenarios and aid in financial planning
            </p>
          </div>
        </div>
        
        <p className="text-gray-600">
          The Pro-Forma Planner consists of 3 screens and allows you to do WHAT IF analysis in a flash! 
          Whenever a decision or sales projection is changed, the Pro-Forma statements are automatically updated.
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="card p-4 mb-6">
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-4 py-3 rounded-lg transition-colors ${
                activeTab === tab.id
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <tab.icon size={16} />
              <span className="font-medium">{tab.title}</span>
            </button>
          ))}
        </div>
        
        <div className="mt-3 text-sm text-gray-600">
          {tabs.find(t => t.id === activeTab)?.description}
        </div>
      </div>

      {/* Content */}
      {renderContent()}

      {/* Instructions */}
      <div className="card p-4 mt-6">
        <h3 className="font-semibold text-gray-900 mb-2">How to Use the Pro-Forma Planner</h3>
        <div className="text-sm text-gray-600 space-y-1">
          <p>• Start with the Sales Projections tab to enter your forecast and test decisions</p>
          <p>• View the Pro-Forma Income Statement to see projected profitability</p>
          <p>• Check the Pro-Forma Balance Sheet to understand financial position impact</p>
          <p>• All projections update automatically when you change inputs</p>
          <p>• Use this for strategic planning and "what-if" scenario analysis</p>
        </div>
      </div>
    </div>
  );
}
import { useState } from 'react';
import { useGame } from '../context/GameContext';
import { FileText, TrendingUp, DollarSign, PieChart, BarChart3 } from 'lucide-react';

export default function ReportsScreen() {
  const { gameState } = useGame();
  const [activeReport, setActiveReport] = useState('income');

  if (!gameState) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-600">No Active Session</h2>
          <p className="text-gray-500">Please create a new session to view reports.</p>
        </div>
      </div>
    );
  }

  const reports = [
    {
      id: 'income',
      title: 'Income Statement',
      icon: TrendingUp,
      description: 'Revenue, expenses, and profitability analysis'
    },
    {
      id: 'balance',
      title: 'Balance Sheet', 
      icon: BarChart3,
      description: 'Assets, liabilities, and equity position'
    },
    {
      id: 'operations',
      title: 'Operations Report',
      icon: PieChart,
      description: 'Production, sales, and operational metrics'
    },
    {
      id: 'market',
      title: 'Market Analysis',
      icon: DollarSign,
      description: 'Market share, pricing, and competitive position'
    }
  ];

  const renderIncomeStatement = () => (
    <div className="space-y-6">
      <div className="card p-6">
        <h3 className="text-xl font-semibold mb-4">Income Statement - Year {gameState.session.year}</h3>
        
        <div className="space-y-4">
          {/* Revenue Section */}
          <div className="border-b pb-4">
            <h4 className="font-semibold text-gray-900 mb-2">Revenue</h4>
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div>Units Sold:</div>
              <div className="text-right font-mono">{gameState.marketing.unitsSold.toLocaleString()}</div>
              <div></div>
              
              <div>Average Price:</div>
              <div className="text-right font-mono">${gameState.marketing.price.toLocaleString()}</div>
              <div></div>
              
              <div className="font-semibold">Total Revenue:</div>
              <div className="text-right font-mono font-semibold">
                ${(gameState.marketing.unitsSold * gameState.marketing.price).toLocaleString()}
              </div>
              <div></div>
            </div>
          </div>

          {/* Cost Section */}
          <div className="border-b pb-4">
            <h4 className="font-semibold text-gray-900 mb-2">Cost of Goods Sold</h4>
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div>Manufacturing Cost per Unit:</div>
              <div className="text-right font-mono">$500</div>
              <div></div>
              
              <div className="font-semibold">Total COGS:</div>
              <div className="text-right font-mono font-semibold">
                ${(gameState.marketing.unitsSold * 500).toLocaleString()}
              </div>
              <div></div>
            </div>
          </div>

          {/* Operating Expenses */}
          <div className="border-b pb-4">
            <h4 className="font-semibold text-gray-900 mb-2">Operating Expenses</h4>
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div>Advertising:</div>
              <div className="text-right font-mono">${gameState.marketing.advertisingBudget.toLocaleString()}</div>
              <div></div>
              
              {gameState.session.level >= 3 && (
                <>
                  <div>Research & Development:</div>
                  <div className="text-right font-mono">${gameState.research.rdBudget.toLocaleString()}</div>
                  <div></div>
                </>
              )}
              
              <div className="font-semibold">Total Operating Expenses:</div>
              <div className="text-right font-mono font-semibold">
                ${(gameState.marketing.advertisingBudget + gameState.research.rdBudget).toLocaleString()}
              </div>
              <div></div>
            </div>
          </div>

          {/* Net Income */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <div className="grid grid-cols-3 gap-4 text-lg font-semibold">
              <div>Net Income:</div>
              <div className="text-right font-mono">
                ${((gameState.marketing.unitsSold * gameState.marketing.price) - 
                   (gameState.marketing.unitsSold * 500) - 
                   gameState.marketing.advertisingBudget - 
                   gameState.research.rdBudget).toLocaleString()}
              </div>
              <div></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderBalanceSheet = () => (
    <div className="space-y-6">
      <div className="card p-6">
        <h3 className="text-xl font-semibold mb-4">Balance Sheet - Year {gameState.session.year}</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Assets */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4 text-lg">Assets</h4>
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>Cash:</div>
                <div className="text-right font-mono">${gameState.finances.cash.toLocaleString()}</div>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>Inventory:</div>
                <div className="text-right font-mono">${gameState.finances.inventory.toLocaleString()}</div>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>Plant & Equipment:</div>
                <div className="text-right font-mono">${gameState.finances.plant.toLocaleString()}</div>
              </div>
              <div className="border-t pt-2 grid grid-cols-2 gap-4 text-sm font-semibold">
                <div>Total Assets:</div>
                <div className="text-right font-mono">${gameState.finances.totalAssets.toLocaleString()}</div>
              </div>
            </div>
          </div>

          {/* Liabilities & Equity */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4 text-lg">Liabilities & Equity</h4>
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>Short-term Debt:</div>
                <div className="text-right font-mono">${gameState.finances.shortTermDebt.toLocaleString()}</div>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>Long-term Debt:</div>
                <div className="text-right font-mono">${gameState.finances.longTermDebt.toLocaleString()}</div>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>Common Stock:</div>
                <div className="text-right font-mono">${gameState.finances.commonStock.toLocaleString()}</div>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>Retained Earnings:</div>
                <div className="text-right font-mono">${gameState.finances.retainedEarnings.toLocaleString()}</div>
              </div>
              <div className="border-t pt-2 grid grid-cols-2 gap-4 text-sm font-semibold">
                <div>Total Liab. & Equity:</div>
                <div className="text-right font-mono">${gameState.finances.totalEquity.toLocaleString()}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderOperationsReport = () => (
    <div className="space-y-6">
      <div className="card p-6">
        <h3 className="text-xl font-semibold mb-4">Operations Report - Year {gameState.session.year}</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Production</h4>
            <div className="space-y-3 text-sm">
              <div className="grid grid-cols-2 gap-4">
                <div>Production Capacity:</div>
                <div className="text-right font-mono">{gameState.operations.productionCapacity.toLocaleString()} units</div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>Production Level:</div>
                <div className="text-right font-mono">{gameState.operations.productionLevel.toLocaleString()} units</div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>Capacity Utilization:</div>
                <div className="text-right font-mono">
                  {gameState.operations.productionCapacity > 0 
                    ? ((gameState.operations.productionLevel / gameState.operations.productionCapacity) * 100).toFixed(1)
                    : '0'
                  }%
                </div>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Sales</h4>
            <div className="space-y-3 text-sm">
              <div className="grid grid-cols-2 gap-4">
                <div>Units Sold:</div>
                <div className="text-right font-mono">{gameState.marketing.unitsSold.toLocaleString()}</div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>Market Share:</div>
                <div className="text-right font-mono">{gameState.marketing.marketShare.toFixed(1)}%</div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>Average Selling Price:</div>
                <div className="text-right font-mono">${gameState.marketing.price.toLocaleString()}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderMarketAnalysis = () => (
    <div className="space-y-6">
      <div className="card p-6">
        <h3 className="text-xl font-semibold mb-4">Market Analysis - Year {gameState.session.year}</h3>
        
        <div className="space-y-6">
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Competitive Position</h4>
            <div className="space-y-3">
              {gameState.competitors.map((competitor, index) => (
                <div key={index} className="grid grid-cols-4 gap-4 p-3 bg-gray-50 rounded text-sm">
                  <div className="font-medium">{competitor.name}</div>
                  <div className="text-right">Market Share: {competitor.marketShare.toFixed(1)}%</div>
                  <div className="text-right">Price: ${competitor.price.toLocaleString()}</div>
                  <div className="text-right capitalize">Strategy: {competitor.strategy}</div>
                </div>
              ))}
              
              <div className="grid grid-cols-4 gap-4 p-3 bg-primary-50 rounded text-sm font-medium">
                <div className="text-primary-900">{gameState.session.companyName}</div>
                <div className="text-right text-primary-900">Market Share: {gameState.marketing.marketShare.toFixed(1)}%</div>
                <div className="text-right text-primary-900">Price: ${gameState.marketing.price.toLocaleString()}</div>
                <div className="text-right text-primary-900">Strategy: Your Company</div>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Performance Metrics</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="card p-4 text-center">
                <div className="text-2xl font-bold text-primary-600">{gameState.marketing.marketShare.toFixed(1)}%</div>
                <div className="text-sm text-gray-600">Market Share</div>
              </div>
              <div className="card p-4 text-center">
                <div className="text-2xl font-bold text-green-600">${gameState.marketing.price.toLocaleString()}</div>
                <div className="text-sm text-gray-600">Selling Price</div>
              </div>
              <div className="card p-4 text-center">
                <div className="text-2xl font-bold text-blue-600">{gameState.marketing.unitsSold.toLocaleString()}</div>
                <div className="text-sm text-gray-600">Units Sold</div>
              </div>
              <div className="card p-4 text-center">
                <div className="text-2xl font-bold text-purple-600">
                  ${(gameState.marketing.unitsSold * gameState.marketing.price).toLocaleString()}
                </div>
                <div className="text-sm text-gray-600">Total Revenue</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderReport = () => {
    switch (activeReport) {
      case 'income': return renderIncomeStatement();
      case 'balance': return renderBalanceSheet();
      case 'operations': return renderOperationsReport();
      case 'market': return renderMarketAnalysis();
      default: return renderIncomeStatement();
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="card p-6 mb-6">
        <div className="flex items-center space-x-3 mb-4">
          <FileText className="text-primary-600" size={32} />
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Annual Report</h1>
            <p className="text-gray-600">
              {gameState.session.companyName} - Year {gameState.session.year}
            </p>
          </div>
        </div>
        
        <p className="text-gray-600">
          Review your company's financial and operational performance. 
          Use the tabs below to navigate between different report sections.
        </p>
      </div>

      {/* Report Navigation */}
      <div className="card p-4 mb-6">
        <div className="flex flex-wrap gap-2">
          {reports.map((report) => (
            <button
              key={report.id}
              onClick={() => setActiveReport(report.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                activeReport === report.id
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <report.icon size={16} />
              <span>{report.title}</span>
            </button>
          ))}
        </div>
        
        <div className="mt-3 text-sm text-gray-600">
          {reports.find(r => r.id === activeReport)?.description}
        </div>
      </div>

      {/* Report Content */}
      {renderReport()}

      {/* Export Options */}
      <div className="card p-4 mt-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-gray-900">Export Report</h3>
            <p className="text-sm text-gray-600">Save or print the current report</p>
          </div>
          <div className="space-x-2">
            <button 
              onClick={() => window.print()}
              className="btn btn-secondary"
            >
              Print Report (P)
            </button>
            <button 
              onClick={() => alert('PDF export feature coming soon!')}
              className="btn btn-primary"
            >
              Export PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
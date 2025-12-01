import { useState } from 'react';
import { useGame } from '../context/GameContext';
import { FileText, TrendingUp, DollarSign, PieChart, BarChart3, Printer, LineChart } from 'lucide-react';
import RevenueTrendChart from './charts/RevenueTrendChart';
import MarketShareChart from './charts/MarketShareChart';
import CompetitorComparisonChart from './charts/CompetitorComparisonChart';
import FinancialDashboard from './charts/FinancialDashboard';

export default function ReportsScreen() {
  const { gameState } = useGame();
  const [activeReport, setActiveReport] = useState('dashboard');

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
      id: 'dashboard',
      title: 'Financial Dashboard',
      icon: LineChart,
      description: 'Interactive charts and key performance metrics'
    },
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
    },
    {
      id: 'visualizations',
      title: 'Charts & Visualizations',
      icon: LineChart,
      description: 'Revenue trends, market share, and competitor comparisons'
    }
  ];

  const renderIncomeStatement = () => (
    <div className="space-y-6">
      <div className="card p-6 md:p-8 shadow-md">
        <div className="mb-6">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Income Statement</h3>
          <p className="text-sm text-gray-600">Year {gameState.session.year} - Shows your company's profitability</p>
        </div>
        
        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6 rounded-r-lg">
          <p className="text-sm text-blue-800">
            <strong>What is an Income Statement?</strong> It shows your revenue, expenses, and net income 
            (profit or loss) for the year. A positive net income means you made a profit.
          </p>
        </div>
        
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
      <div className="card p-6 md:p-8 shadow-md">
        <div className="mb-6">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Balance Sheet</h3>
          <p className="text-sm text-gray-600">Year {gameState.session.year} - Shows your company's financial position</p>
        </div>
        
        <div className="bg-purple-50 border-l-4 border-purple-500 p-4 mb-6 rounded-r-lg">
          <p className="text-sm text-purple-800">
            <strong>What is a Balance Sheet?</strong> It shows what you own (assets), what you owe (liabilities), 
            and your ownership stake (equity). The equation <strong>Assets = Liabilities + Equity</strong> must always balance.
          </p>
        </div>
        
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
      case 'dashboard': 
        return (
          <div>
            <FinancialDashboard 
              history={gameState.history || []} 
              currentYear={gameState.session.year}
            />
          </div>
        );
      case 'income': return renderIncomeStatement();
      case 'balance': return renderBalanceSheet();
      case 'operations': return renderOperationsReport();
      case 'market': return renderMarketAnalysis();
      case 'visualizations':
        return (
          <div className="space-y-6">
            <RevenueTrendChart history={gameState.history || []} />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <MarketShareChart gameState={gameState} />
              <div className="card p-6">
                <h3 className="text-lg font-semibold mb-4">Competitor Analysis</h3>
                <CompetitorComparisonChart gameState={gameState} />
              </div>
            </div>
          </div>
        );
      default: return (
        <div>
          <FinancialDashboard 
            history={gameState.history || []} 
            currentYear={gameState.session.year}
          />
        </div>
      );
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header Section */}
      <div className="card p-6 md:p-8 mb-8 bg-gradient-to-r from-purple-50 via-pink-50 to-indigo-50 border-l-4 border-purple-500 shadow-lg">
        <div className="flex items-center space-x-4 mb-4">
          <div className="bg-purple-600 text-white p-3 rounded-xl shadow-md">
            <FileText size={32} />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-1">Annual Report</h1>
            <p className="text-base md:text-lg text-purple-700 font-semibold">
              {gameState.session.companyName} - Year {gameState.session.year}
            </p>
          </div>
        </div>
        
        <p className="text-gray-700 text-base md:text-lg leading-relaxed">
          Review your company's financial and operational performance. 
          Use the tabs below to navigate between different report sections.
        </p>
      </div>

      {/* Report Navigation */}
      <div className="card p-4 md:p-6 mb-8 shadow-md">
        <div className="flex flex-wrap gap-3 mb-4" id="report-tabs-container">
          {reports.map((report) => (
            <button
              key={report.id}
              onClick={() => setActiveReport(report.id)}
              className={`flex items-center space-x-2 px-5 py-3 rounded-xl transition-all duration-200 font-semibold ${
                activeReport === report.id
                  ? 'bg-purple-600 text-white shadow-lg transform scale-105'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:shadow-md'
              }`}
              data-tutorial={
                report.id === 'dashboard' ? 'dashboard-tab' :
                report.id === 'income' ? 'income-tab' :
                report.id === 'balance' ? 'balance-tab' : undefined
              }
              style={{ position: 'relative' }}
            >
              <report.icon size={20} />
              <span className="text-base">{report.title}</span>
            </button>
          ))}
        </div>
        
        <div className="text-base text-gray-700 font-medium">
          {reports.find(r => r.id === activeReport)?.description}
        </div>
      </div>

      {/* Report Content */}
      {renderReport()}

      {/* Export Options */}
      <div className="card p-4 mt-6 no-print">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-gray-900">Export Report</h3>
            <p className="text-sm text-gray-600">Save or print the current report</p>
          </div>
          <div className="space-x-2">
            <button 
              onClick={() => window.print()}
              className="btn btn-secondary flex items-center space-x-2"
              aria-label="Print report"
            >
              <Printer size={16} />
              <span>Print Report</span>
            </button>
          </div>
        </div>
      </div>

      {/* Print Styles */}
      <style>{`
        @media print {
          .no-print {
            display: none !important;
          }
          body {
            background: white;
          }
          .card {
            box-shadow: none;
            border: 1px solid #e5e7eb;
            page-break-inside: avoid;
          }
          h1, h2, h3 {
            page-break-after: avoid;
          }
        }
      `}</style>
    </div>
  );
}
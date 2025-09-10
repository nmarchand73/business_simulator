import { useState } from 'react';
import { useGame } from '../context/GameContext';
import { useNavigate } from 'react-router-dom';
import { 
  ClipboardList, 
  Play, 
  FileText, 
  Newspaper, 
  Mail, 
  Save, 
  Upload, 
  LogOut,
  TrendingUp,
  Building2,
  Calculator
} from 'lucide-react';

export default function MainMenu() {
  const { gameState, processYear } = useGame();
  const navigate = useNavigate();

  if (!gameState) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-600 mb-4">No Active Session</h2>
          <p className="text-gray-500">Please create a new session or load an existing one.</p>
        </div>
      </div>
    );
  }

  // Check if decisions have been made this year
  const decisionsReady = gameState.marketing.price > 0 && gameState.marketing.advertisingBudget >= 0;
  
  // Track Pro-Forma review state (in a real app, this would be in game state)
  const [proFormaReviewed] = useState(false);
  
  // Enhanced workflow state tracking
  const workflowState = {
    decisionsCompleted: decisionsReady,
    proFormaReviewed: proFormaReviewed,
    readyToProcess: decisionsReady // Can process with or without Pro-Forma review
  };

  const menuItems = [
    {
      id: 'decisions',
      title: 'Make Decisions',
      description: 'Set your pricing, marketing budget, production levels, and strategic investments for the upcoming year.',
      icon: ClipboardList,
      color: 'bg-blue-500',
      status: decisionsReady ? 'ready' : 'pending',
      priority: 1
    },
    {
      id: 'proforma',
      title: 'Pro-Forma Analysis',
      description: 'Preview the projected financial impact of your decisions before processing them.',
      icon: Calculator,
      color: 'bg-indigo-500',
      status: decisionsReady ? 'available' : 'disabled',
      priority: 2
    },
    {
      id: 'process',
      title: 'Process Year',
      description: '🎯 Execute your decisions and advance to the next year of business simulation.',
      icon: Play,
      color: 'bg-green-500',
      action: () => handleProcessYear(),
      status: decisionsReady ? 'ready' : 'disabled',
      priority: 3
    },
    {
      id: 'reports',
      title: 'Annual Report',
      description: 'Comprehensive financial statements, performance metrics, and operational data.',
      icon: FileText,
      color: 'bg-purple-500',
      status: 'available',
      priority: 4
    },
    {
      id: 'journal',
      title: 'Business Journal',
      description: 'Industry news, market trends, and economic insights that affect your business.',
      icon: Newspaper,
      color: 'bg-orange-500',
      status: 'available',
      priority: 5
    },
    {
      id: 'memos',
      title: 'Executive Memos',
      description: 'Important messages and recommendations from your management team.',
      icon: Mail,
      color: 'bg-red-500',
      status: 'available',
      priority: 6
    },
    {
      id: 'save',
      title: 'Save Game',
      description: 'Save your current progress to continue later.',
      icon: Save,
      color: 'bg-gray-500',
      status: 'available',
      priority: 7
    }
  ];

  const secondaryItems = [
    {
      id: 'load',
      title: 'Load Session',
      description: 'Load a saved session from storage.',
      icon: Upload
    },
    {
      id: 'retire',
      title: 'Retire',
      description: 'This is how you leave Business Simulator.',
      icon: LogOut
    }
  ];

  const handleProcessYear = async () => {
    if (!decisionsReady) return;
    
    const confirmed = window.confirm(`🎯 Process Year ${gameState.session.year + 1}
    
Are you ready to execute your business strategy?

This will:
• Apply your pricing and marketing decisions
• Run the market simulation for one year
• Generate financial results and performance metrics
• Advance to Year ${gameState.session.year + 2}

⚠️ This action cannot be undone. Continue?`);
    
    if (confirmed) {
      try {
        processYear();
        // Show success message
        setTimeout(() => {
          alert(`🎉 Year ${gameState.session.year} Complete!

Your business simulation has been processed successfully.

📊 Key Results:
• Market performance has been calculated
• Financial statements have been updated
• New business events may have occurred

📋 What's Next:
• Review your Annual Report for detailed results
• Check Executive Memos for important updates
• Plan your strategy for Year ${gameState.session.year + 1}`);
        }, 1000);
      } catch (error) {
        alert('❌ Error processing year. Please try again.');
      }
    }
  };

  const handleMenuClick = (item: any) => {
    if (item.status === 'disabled') {
      return; // Don't allow disabled actions
    }
    
    if (item.action) {
      item.action();
    } else {
      navigate(`/game/${item.id}`);
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Company Status Header */}
      <div className="card p-6 mb-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Building2 className="text-primary-600" size={48} />
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{gameState.session.companyName}</h1>
              <p className="text-lg text-gray-600">
                Stock Symbol: <span className="font-mono font-bold">{gameState.session.stockSymbol}</span>
              </p>
              <p className="text-sm text-gray-500">
                CEO: {gameState.session.playerName} • Year {gameState.session.year} • Level {gameState.session.level}
              </p>
            </div>
          </div>
          
          <div className="text-right">
            <div className="flex items-center space-x-2 mb-2">
              <TrendingUp className="text-green-600" size={20} />
              <span className="text-2xl font-bold text-green-600">
                ${gameState.finances.cash.toLocaleString()}
              </span>
            </div>
            <p className="text-sm text-gray-500">Available Cash</p>
            {gameState.marketing.marketShare > 0 && (
              <p className="text-sm text-gray-600">
                Market Share: {gameState.marketing.marketShare.toFixed(1)}%
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Current Level Information */}
      <div className="card p-6 mb-8 bg-gradient-to-r from-primary-50 to-primary-100">
        <h2 className="text-xl font-semibold text-primary-900 mb-2">
          {getLevelTitle(gameState.session.level)}
        </h2>
        <p className="text-primary-800">
          {getLevelDescription(gameState.session.level)}
        </p>
      </div>

      {/* Workflow Progress */}
      <div className="card p-6 mb-8 bg-gradient-to-r from-blue-50 to-green-50">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">📋 Year {gameState.session.year} Workflow</h2>
        <div className="flex items-center space-x-4 overflow-x-auto pb-2">
          {[
            { 
              step: 1, 
              title: 'Make Decisions', 
              id: 'decisions', 
              ready: workflowState.decisionsCompleted, 
              status: workflowState.decisionsCompleted ? 'completed' : 'current',
              clickable: true 
            },
            { 
              step: 2, 
              title: 'Review Pro-Forma', 
              id: 'proforma', 
              ready: workflowState.decisionsCompleted, 
              status: workflowState.proFormaReviewed ? 'completed' : workflowState.decisionsCompleted ? 'available' : 'locked',
              clickable: workflowState.decisionsCompleted 
            },
            { 
              step: 3, 
              title: 'Process Year', 
              id: 'process', 
              ready: workflowState.readyToProcess, 
              status: workflowState.readyToProcess ? 'ready' : 'locked',
              clickable: workflowState.readyToProcess 
            }
          ].map((step, index) => (
            <div key={step.id} className="flex items-center">
              <button
                onClick={() => step.clickable && navigate(`/game/${step.id}`)}
                disabled={!step.clickable}
                className={`flex items-center space-x-2 px-4 py-3 rounded-lg transition-all border-2 ${
                  step.status === 'completed' 
                    ? 'bg-green-100 text-green-800 border-green-300 shadow-md hover:bg-green-200' 
                    : step.status === 'current'
                    ? 'bg-blue-100 text-blue-800 border-blue-300 shadow-md ring-2 ring-blue-200 hover:bg-blue-200'
                    : step.status === 'available'
                    ? 'bg-yellow-50 text-yellow-800 border-yellow-300 hover:bg-yellow-100'
                    : step.status === 'ready'
                    ? 'bg-green-50 text-green-700 border-green-400 shadow-lg animate-pulse hover:bg-green-100'
                    : 'bg-gray-100 text-gray-500 border-gray-200 cursor-not-allowed'
                } ${step.clickable ? 'cursor-pointer' : 'cursor-not-allowed'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                  step.status === 'completed' 
                    ? 'bg-green-600 text-white' 
                    : step.status === 'current'
                    ? 'bg-blue-600 text-white animate-pulse'
                    : step.status === 'available'
                    ? 'bg-yellow-500 text-white'
                    : step.status === 'ready'
                    ? 'bg-green-600 text-white animate-bounce'
                    : 'bg-gray-400 text-white'
                }`}>
                  {step.status === 'completed' ? '✓' : 
                   step.status === 'current' ? '▶' :
                   step.status === 'available' ? step.step :
                   step.status === 'ready' ? '🚀' :
                   step.step}
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-medium">{step.title}</span>
                  <span className="text-xs opacity-75">
                    {step.status === 'completed' ? 'Completed' :
                     step.status === 'current' ? 'In Progress' :
                     step.status === 'available' ? 'Available' :
                     step.status === 'ready' ? 'Ready to Execute!' :
                     'Locked'}
                  </span>
                </div>
              </button>
              {index < 2 && (
                <div className={`w-8 h-0.5 mx-2 ${step.ready ? 'bg-green-300' : 'bg-gray-300'}`} />
              )}
            </div>
          ))}
        </div>
        {!workflowState.decisionsCompleted && (
          <p className="text-sm text-blue-700 mt-3 flex items-center">
            <ClipboardList size={16} className="mr-2" />
            Start by making your business decisions for Year {gameState.session.year + 1}
          </p>
        )}
        {workflowState.decisionsCompleted && !workflowState.readyToProcess && (
          <p className="text-sm text-yellow-700 mt-3 flex items-center">
            <Calculator size={16} className="mr-2" />
            Decisions saved! Consider reviewing Pro-Forma analysis, then process the year.
          </p>
        )}
        {workflowState.readyToProcess && (
          <p className="text-sm text-green-700 mt-3 flex items-center">
            <Play size={16} className="mr-2" />
            🚀 Ready to process your decisions and advance to Year {gameState.session.year + 1}!
            {workflowState.proFormaReviewed && (
              <span className="ml-2 text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                Pro-Forma Reviewed ✓
              </span>
            )}
          </p>
        )}
      </div>

      {/* Primary Workflow - Simplified */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">🎯 Your Next Steps</h2>
        
        {/* Show primary action prominently */}
        {!workflowState.decisionsCompleted && (
          <div className="mb-6 p-4 sm:p-6 bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-lg">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
              <div className="flex items-center space-x-3 sm:space-x-4">
                <div className="bg-blue-500 text-white p-2 sm:p-3 rounded-lg">
                  <ClipboardList size={20} className="sm:w-6 sm:h-6" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-semibold text-blue-900">Start Your Strategy</h3>
                  <p className="text-sm sm:text-base text-blue-700">Make your business decisions for Year {gameState.session.year + 1}</p>
                </div>
              </div>
              <button
                onClick={() => navigate('/game/decisions')}
                onKeyDown={(e) => e.key === 'Enter' && navigate('/game/decisions')}
                className="btn btn-primary text-base sm:text-lg px-4 sm:px-6 py-2 sm:py-3 w-full sm:w-auto focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
                aria-label="Make business decisions for the upcoming year"
              >
                Make Decisions →
              </button>
            </div>
          </div>
        )}

        {/* Show workflow steps when decisions are ready */}
        {workflowState.decisionsCompleted && (
          <div className="mb-6 p-4 sm:p-6 bg-gradient-to-r from-green-50 to-blue-50 border-2 border-green-200 rounded-lg">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
              <div className="flex items-center space-x-3 sm:space-x-4">
                <div className="bg-green-500 text-white p-2 sm:p-3 rounded-lg">
                  <Play size={20} className="sm:w-6 sm:h-6" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-semibold text-green-900">Ready to Execute!</h3>
                  <p className="text-sm sm:text-base text-green-700">Your decisions are saved. Process the year to see results.</p>
                </div>
              </div>
              <button
                onClick={handleProcessYear}
                onKeyDown={(e) => e.key === 'Enter' && handleProcessYear()}
                className="btn bg-green-600 text-white hover:bg-green-700 text-base sm:text-lg px-4 sm:px-6 py-2 sm:py-3 w-full sm:w-auto focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
                aria-label="Process the current year and advance to next year"
              >
                Process Year 🚀
              </button>
            </div>
          </div>
        )}

        {/* Secondary actions in a more compact layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {menuItems.filter(item => item.priority <= 3 && item.id !== 'decisions' && item.id !== 'process').map((item) => (
            <button
              key={item.id}
              onClick={() => handleMenuClick(item)}
              onKeyDown={(e) => e.key === 'Enter' && handleMenuClick(item)}
              disabled={item.status === 'disabled'}
              className={`menu-item text-left group h-24 flex items-center space-x-3 relative ${
                item.status === 'disabled' 
                  ? 'opacity-60 cursor-not-allowed' 
                  : 'hover:shadow-md focus:ring-2 focus:ring-primary-500 focus:ring-offset-2'
              } transition-all duration-200`}
              aria-label={`${item.title}: ${item.description}`}
            >
              <div className={`${item.color} text-white p-2 rounded-lg ${
                item.status !== 'disabled' ? 'group-hover:scale-110' : ''
              } transition-transform`}>
                <item.icon size={20} />
              </div>
              <div className="flex-1">
                <h3 className={`font-medium ${
                  item.status !== 'disabled' 
                    ? 'text-gray-900 group-hover:text-primary-600' 
                    : 'text-gray-500'
                } transition-colors`}>
                  {item.title}
                </h3>
                <p className={`text-sm ${
                  item.status !== 'disabled' ? 'text-gray-600' : 'text-gray-400'
                }`}>
                  {item.description}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Information & Reports */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-700 mb-4">📊 Business Intelligence</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {menuItems.filter(item => item.priority > 3 && item.priority < 7).map((item) => (
            <button
              key={item.id}
              onClick={() => handleMenuClick(item)}
              onKeyDown={(e) => e.key === 'Enter' && handleMenuClick(item)}
              className="menu-item text-left group flex items-center justify-between hover:shadow-md transition-all duration-200 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
              aria-label={`${item.title}: ${item.description}`}
            >
              <div className="flex items-center space-x-3">
                <div className={`${item.color} text-white p-2 rounded-lg group-hover:scale-110 transition-transform`}>
                  <item.icon size={20} />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 group-hover:text-primary-600 transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-sm text-gray-600">
                    {item.description}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Session Management */}
      <div>
        <h3 className="text-lg font-semibold text-gray-700 mb-4">💾 Save & Load</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Save Game */}
          {menuItems.filter(item => item.priority === 7).map((item) => (
            <button
              key={item.id}
              onClick={() => handleMenuClick(item)}
              className="menu-item text-left group flex items-center space-x-3 hover:shadow-md transition-all duration-200"
            >
              <div className={`${item.color} text-white p-2 rounded-lg group-hover:scale-110 transition-transform`}>
                <item.icon size={20} />
              </div>
              <div>
                <h4 className="font-medium text-gray-900 group-hover:text-primary-600 transition-colors">
                  {item.title}
                </h4>
                <p className="text-sm text-gray-600">
                  {item.description}
                </p>
              </div>
            </button>
          ))}
          
          {/* Load and Retire */}
          {secondaryItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleMenuClick(item)}
              className="menu-item text-left group flex items-center space-x-3 hover:shadow-md transition-all duration-200"
            >
              <item.icon className="text-gray-500 group-hover:text-primary-600 transition-colors" size={20} />
              <div>
                <h4 className="font-medium text-gray-900 group-hover:text-primary-600 transition-colors">
                  {item.title}
                </h4>
                <p className="text-sm text-gray-600">
                  {item.description}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Help Text */}
      <div className="mt-8 p-6 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg border border-indigo-200">
        <div className="text-center">
          <h4 className="font-semibold text-gray-900 mb-2">🚀 Ready to Build Your Business Empire?</h4>
          <p className="text-sm text-gray-700 mb-3">
            Follow the 3-step workflow above to make strategic decisions and grow your company through 5 challenging levels.
          </p>
          <div className="flex justify-center space-x-4 text-xs text-gray-600">
            <span>💡 Need help? Click the Help button</span>
            <span>📊 Track progress in Annual Reports</span>
            <span>💾 Don't forget to save your game</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function getLevelTitle(level: number): string {
  switch (level) {
    case 1: return "Level I: The Start-Up Phase";
    case 2: return "Level II: The Growth Phase";
    case 3: return "Level III: The Independence Phase";
    case 4: return "Level IV: The New Products Phase";
    case 5: return "Level V: The New Markets Phase";
    default: return "Unknown Level";
  }
}

function getLevelDescription(level: number): string {
  switch (level) {
    case 1: return "Establish your company with venture capital funding and Asian supplier relationships. Focus on basic pricing and marketing decisions.";
    case 2: return "Build your own manufacturing capability and go public. Your Asian supplier relationship ends, requiring factory construction and IPO planning.";
    case 3: return "Achieve independence from venture capital. Establish your own sales force, credit policies, and formalized R&D department.";
    case 4: return "Launch new products developed through R&D. Manage multiple product lines and market introduction strategies.";
    case 5: return "Expand into new geographical markets. Develop Western USA and Canadian markets while maintaining existing operations.";
    default: return "Unknown level description.";
  }
}
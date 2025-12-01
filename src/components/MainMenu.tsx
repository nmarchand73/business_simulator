import { useState, useEffect } from 'react';
import { useGame } from '../context/GameContext';
import { useTutorial } from '../context/TutorialContext';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import ConfirmDialog from './ConfirmDialog';
import { ONBOARDING_TUTORIAL } from '../data/tutorials';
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
  Calculator,
  Loader2
} from 'lucide-react';

export default function MainMenu() {
  const { gameState, processYear } = useGame();
  const { startTutorial, isTutorialCompleted } = useTutorial();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [showProcessConfirm, setShowProcessConfirm] = useState(false);

  // Check if this is first time user and offer onboarding
  useEffect(() => {
    if (gameState && gameState.session.year === 1 && !isTutorialCompleted('onboarding')) {
      // Check if user has completed any actions
      const hasInteracted = localStorage.getItem('bs_has_interacted');
      if (!hasInteracted) {
        // Show onboarding after a short delay
        setTimeout(() => {
          toast.success(
            'Welcome! Click the tutorial button (📚) in the bottom right to learn the basics.',
            { 
              duration: 6000,
              icon: '📚'
            }
          );
          // Also show a button to start tutorial
          setTimeout(() => {
            const shouldStart = window.confirm('Would you like to start the interactive tutorial now?');
            if (shouldStart) {
              startTutorial(ONBOARDING_TUTORIAL);
            }
          }, 3000);
          localStorage.setItem('bs_has_interacted', 'true');
        }, 2000);
      }
    }
  }, [gameState, startTutorial, isTutorialCompleted]);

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

  const handleProcessYear = () => {
    if (!decisionsReady) {
      toast.error('Please make your business decisions first');
      return;
    }
    
    setShowProcessConfirm(true);
  };

  const confirmProcessYear = async () => {
    setIsProcessing(true);
    setShowProcessConfirm(false);
    
    try {
      // Simulate processing time for better UX
      await new Promise(resolve => setTimeout(resolve, 500));
      processYear();
      
      // Show success toast
      setTimeout(() => {
        toast.success(
          `Year ${gameState.session.year} complete! Check your Annual Report for results.`,
          { duration: 5000 }
        );
        setIsProcessing(false);
      }, 1000);
    } catch (error) {
      toast.error('Error processing year. Please try again.');
      setIsProcessing(false);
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
    <div className="max-w-6xl mx-auto" data-tutorial="main-menu">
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

      {/* Main Workflow - Logical Flow */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">🎯 Your Workflow</h2>
        
        {/* Core Workflow Steps - Linear Flow */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
          {/* Step 1: Make Decisions */}
          <button
            onClick={() => navigate('/game/decisions')}
            onKeyDown={(e) => e.key === 'Enter' && navigate('/game/decisions')}
            className={`card p-6 text-left group hover:shadow-lg transition-all duration-200 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 ${
              workflowState.decisionsCompleted 
                ? 'bg-green-50 border-2 border-green-300' 
                : 'bg-blue-50 border-2 border-blue-300 ring-2 ring-blue-200'
            }`}
            aria-label="Make business decisions"
            data-tutorial="decisions-button"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`${workflowState.decisionsCompleted ? 'bg-green-600' : 'bg-blue-600'} text-white p-3 rounded-lg`}>
                <ClipboardList size={24} />
              </div>
              <div className={`px-3 py-1 rounded-full text-sm font-semibold ${
                workflowState.decisionsCompleted 
                  ? 'bg-green-200 text-green-800' 
                  : 'bg-blue-200 text-blue-800'
              }`}>
                {workflowState.decisionsCompleted ? '✓ Done' : 'Step 1'}
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
              Make Decisions
            </h3>
            <p className="text-gray-700 mb-3">
              Set your pricing, advertising, and production levels for Year {gameState.session.year + 1}
            </p>
            {!workflowState.decisionsCompleted && (
              <div className="text-sm text-blue-700 font-medium">Click to start →</div>
            )}
          </button>

          {/* Step 2: Process Year */}
          <button
            onClick={handleProcessYear}
            onKeyDown={(e) => e.key === 'Enter' && handleProcessYear()}
            disabled={!workflowState.readyToProcess || isProcessing}
            className={`card p-6 text-left group hover:shadow-lg transition-all duration-200 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 ${
              workflowState.readyToProcess && !isProcessing
                ? 'bg-green-50 border-2 border-green-400 shadow-lg animate-pulse' 
                : workflowState.decisionsCompleted
                ? 'bg-yellow-50 border-2 border-yellow-300'
                : 'bg-gray-100 border-2 border-gray-300 opacity-60 cursor-not-allowed'
            }`}
            aria-label="Process the year"
            data-tutorial="process-button"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`${
                workflowState.readyToProcess && !isProcessing
                  ? 'bg-green-600 animate-bounce' 
                  : workflowState.decisionsCompleted
                  ? 'bg-yellow-500'
                  : 'bg-gray-400'
              } text-white p-3 rounded-lg`}>
                {isProcessing ? <Loader2 className="animate-spin" size={24} /> : <Play size={24} />}
              </div>
              <div className={`px-3 py-1 rounded-full text-sm font-semibold ${
                workflowState.readyToProcess && !isProcessing
                  ? 'bg-green-200 text-green-800' 
                  : workflowState.decisionsCompleted
                  ? 'bg-yellow-200 text-yellow-800'
                  : 'bg-gray-200 text-gray-600'
              }`}>
                {isProcessing ? 'Processing...' : workflowState.readyToProcess ? '🚀 Ready' : 'Step 2'}
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
              Process Year
            </h3>
            <p className="text-gray-700 mb-3">
              Execute your decisions and advance to the next year of simulation
            </p>
            {workflowState.readyToProcess && !isProcessing && (
              <div className="text-sm text-green-700 font-medium">Click to execute →</div>
            )}
            {!workflowState.decisionsCompleted && (
              <div className="text-sm text-gray-500">Complete Step 1 first</div>
            )}
          </button>

          {/* Step 3: Review Results */}
          <button
            onClick={() => navigate('/game/reports')}
            onKeyDown={(e) => e.key === 'Enter' && navigate('/game/reports')}
            className="card p-6 text-left group hover:shadow-lg transition-all duration-200 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 bg-purple-50 border-2 border-purple-300"
            aria-label="Review annual report"
            data-tutorial="reports-button"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="bg-purple-600 text-white p-3 rounded-lg">
                <FileText size={24} />
              </div>
              <div className="px-3 py-1 rounded-full text-sm font-semibold bg-purple-200 text-purple-800">
                Step 3
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
              Review Results
            </h3>
            <p className="text-gray-700 mb-3">
              Analyze your financial performance, market position, and operational metrics
            </p>
            <div className="text-sm text-purple-700 font-medium">View reports →</div>
          </button>
        </div>

        {/* Workflow Status Message */}
        {!workflowState.decisionsCompleted && (
          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded mb-6">
            <div className="flex items-center">
              <ClipboardList className="text-blue-600 mr-3" size={20} />
              <div>
                <p className="text-blue-900 font-medium">Start by making your business decisions</p>
                <p className="text-blue-700 text-sm">Set your strategy for Year {gameState.session.year + 1} to begin</p>
              </div>
            </div>
          </div>
        )}
        {workflowState.decisionsCompleted && workflowState.readyToProcess && (
          <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded mb-6">
            <div className="flex items-center">
              <Play className="text-green-600 mr-3" size={20} />
              <div>
                <p className="text-green-900 font-medium">Ready to process the year!</p>
                <p className="text-green-700 text-sm">Your decisions are saved. Click "Process Year" to execute your strategy.</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Planning & Analysis Tools */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-700 mb-4">📊 Planning & Analysis</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {menuItems.filter(item => item.id === 'proforma' || item.id === 'reports').map((item) => (
            <button
              key={item.id}
              onClick={() => handleMenuClick(item)}
              onKeyDown={(e) => e.key === 'Enter' && handleMenuClick(item)}
              disabled={item.status === 'disabled'}
              className={`menu-item text-left group flex items-center justify-between hover:shadow-md transition-all duration-200 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 ${
                item.status === 'disabled' ? 'opacity-60 cursor-not-allowed' : ''
              }`}
              aria-label={`${item.title}: ${item.description}`}
              data-tutorial={item.id === 'proforma' ? 'proforma-button' : item.id === 'reports' ? 'reports-button' : undefined}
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

      {/* Information & Intelligence */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-700 mb-4">📰 Information & Intelligence</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {menuItems.filter(item => item.id === 'journal' || item.id === 'memos').map((item) => (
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
              onKeyDown={(e) => e.key === 'Enter' && handleMenuClick(item)}
              className="menu-item text-left group flex items-center space-x-3 hover:shadow-md transition-all duration-200 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
              aria-label={`${item.title}: ${item.description}`}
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
              onKeyDown={(e) => e.key === 'Enter' && handleMenuClick(item)}
              className="menu-item text-left group flex items-center space-x-3 hover:shadow-md transition-all duration-200 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
              aria-label={`${item.title}: ${item.description}`}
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

      {/* Process Year Confirmation Dialog */}
      <ConfirmDialog
        isOpen={showProcessConfirm}
        onClose={() => setShowProcessConfirm(false)}
        onConfirm={confirmProcessYear}
        title={`Process Year ${gameState.session.year + 1}`}
        message={`Are you ready to execute your business strategy?

This will:
• Apply your pricing and marketing decisions
• Run the market simulation for one year
• Generate financial results and performance metrics
• Advance to Year ${gameState.session.year + 2}

⚠️ This action cannot be undone. Continue?`}
        type="warning"
        confirmText="Process Year"
        cancelText="Cancel"
      />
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
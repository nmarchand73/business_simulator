import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { useGame } from '../context/GameContext';
import { useKeyboardShortcuts } from '../hooks/useKeyboardShortcuts';
import Breadcrumbs from './Breadcrumbs';
import TutorialOverlay from './TutorialOverlay';
import TutorialLauncher from './TutorialLauncher';
import { ArrowLeft, Home, HelpCircle } from 'lucide-react';

export default function GameLayout() {
  const { gameState } = useGame();
  const navigate = useNavigate();
  const location = useLocation();
  
  // Redirect to startup if no game state (except for load screen)
  useEffect(() => {
    if (!gameState && !location.pathname.includes('/load')) {
      // Allow access to load screen even without game state
      if (location.pathname !== '/game/load') {
        navigate('/', { replace: true });
      }
    }
  }, [gameState, location.pathname, navigate]);
  
  // Enable keyboard shortcuts
  useKeyboardShortcuts();


  return (
    <div 
      className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-100"
    >
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-14">
            {/* Title */}
            <div className="flex items-center space-x-4">
              <h1 className="text-xl font-semibold text-gray-900">
                Business Simulator
              </h1>
              
              {/* Game Status */}
              {gameState && (
                <div className="text-sm text-gray-500">
                  {gameState.session.companyName} • Year {gameState.session.year} • ${gameState.finances.cash.toLocaleString()}
                </div>
              )}
            </div>

            {/* Navigation Controls */}
            <div className="flex items-center space-x-2">
              <button
                onClick={() => navigate(-1)}
                onKeyDown={(e) => e.key === 'Enter' && navigate(-1)}
                className="text-gray-600 hover:text-gray-900 p-1 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 rounded"
                title="Go Back"
                aria-label="Go back to previous screen"
              >
                <ArrowLeft size={18} />
              </button>
              
              <button
                onClick={() => navigate('/game')}
                onKeyDown={(e) => e.key === 'Enter' && navigate('/game')}
                className="text-gray-600 hover:text-gray-900 p-1 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 rounded"
                title="Main Menu"
                aria-label="Go to main menu"
              >
                <Home size={18} />
              </button>
              
              <button
                onClick={() => navigate('/game/help', { state: { from: location.pathname } })}
                onKeyDown={(e) => e.key === 'Enter' && navigate('/game/help', { state: { from: location.pathname } })}
                className="text-gray-600 hover:text-gray-900 p-1 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 rounded"
                title="Help"
                aria-label="Open help and information"
              >
                <HelpCircle size={18} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs />
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-4 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center text-sm">
            <div className="flex space-x-6">
              <span>Use mouse or keyboard to navigate (F1 for help, shortcuts available)</span>
            </div>
            
            {gameState && (
              <div className="text-gray-400">
                Last Saved: {(() => {
                  try {
                    const lastSaved = gameState.session.lastSaved;
                    const date = lastSaved instanceof Date ? lastSaved : new Date(lastSaved);
                    return date.toLocaleTimeString();
                  } catch (error) {
                    return 'Unknown';
                  }
                })()}
              </div>
            )}
          </div>
        </div>
      </footer>

      {/* Tutorial Overlay */}
      <TutorialOverlay />
      
      {/* Tutorial Launcher */}
      <TutorialLauncher />
    </div>
  );
}
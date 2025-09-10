import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { Play, Upload, HelpCircle } from 'lucide-react';

export default function StartupScreen() {
  const navigate = useNavigate();
  const { createNewSession } = useGame();
  const [showNewSession, setShowNewSession] = useState(false);
  const [sessionForm, setSessionForm] = useState({
    playerName: 'Gordon Gekko',
    companyName: 'Greed Industries',
    stockSymbol: 'GRD',
    sessionName: 'Wall Street Dreams'
  });

  const handleNewSession = () => {
    if (sessionForm.playerName && sessionForm.companyName && sessionForm.stockSymbol) {
      createNewSession({
        name: sessionForm.sessionName || `${sessionForm.companyName} Session`,
        playerName: sessionForm.playerName,
        companyName: sessionForm.companyName,
        stockSymbol: sessionForm.stockSymbol.toUpperCase()
      });
      navigate('/game');
    }
  };

  const handleLoadSession = () => {
    // For MVP, we'll implement a simple load mechanism
    navigate('/game/load');
  };

  if (showNewSession) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-900 to-primary-700 flex items-center justify-center">
        <div className="card p-8 max-w-md w-full mx-4">
          <h2 className="text-2xl font-bold text-center mb-6 text-gray-900">
            Create New Session
          </h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Player Name (up to 20 characters)
              </label>
              <input
                type="text"
                maxLength={20}
                value={sessionForm.playerName}
                onChange={(e) => setSessionForm(prev => ({ ...prev, playerName: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="Enter your name"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Company Name (up to 20 characters)
              </label>
              <input
                type="text"
                maxLength={20}
                value={sessionForm.companyName}
                onChange={(e) => setSessionForm(prev => ({ ...prev, companyName: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="Enter company name"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Stock Symbol (3 characters)
              </label>
              <input
                type="text"
                maxLength={3}
                value={sessionForm.stockSymbol}
                onChange={(e) => setSessionForm(prev => ({ ...prev, stockSymbol: e.target.value.toUpperCase() }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 uppercase"
                placeholder="ABC"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Session Name (optional)
              </label>
              <input
                type="text"
                value={sessionForm.sessionName}
                onChange={(e) => setSessionForm(prev => ({ ...prev, sessionName: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="My First Company"
              />
            </div>
          </div>
          
          <div className="flex space-x-3 mt-6">
            <button
              onClick={() => setShowNewSession(false)}
              className="flex-1 btn btn-secondary"
            >
              Cancel
            </button>
            <button
              onClick={handleNewSession}
              disabled={!sessionForm.playerName || !sessionForm.companyName || !sessionForm.stockSymbol}
              className="flex-1 btn btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Start Game
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-900 to-primary-700 flex items-center justify-center">
      <div className="text-center text-white max-w-4xl mx-auto px-4">
        {/* Title */}
        <h1 className="text-6xl font-bold font-mono mb-4 tracking-wider">
          BUSINESS SIMULATOR
        </h1>
        
        <p className="text-xl mb-2 text-primary-100">
          Strategic Business Management Simulation
        </p>
        
        <p className="text-lg mb-12 text-primary-200">
          Reality Development Corp's Modern Edition
        </p>

        {/* Introduction Text */}
        <div className="card bg-white/10 backdrop-blur-sm p-8 mb-8 text-left">
          <h2 className="text-2xl font-semibold mb-4 text-center">Your Mission</h2>
          <div className="space-y-4 text-primary-100">
            <p>
              You are the President of a dynamic startup company formed to capitalize on newly available 
              robot technology. To get started, your company forges a short-term relationship with a 
              product supplier and successfully raises <strong>$500,000</strong> in venture capital.
            </p>
            
            <p>
              As CEO, you now have control over all the decisions and resources needed to guide your 
              company to over $1 billion in sales and gain multinational corporate status.
            </p>
            
            <div className="bg-primary-800/50 p-4 rounded-lg">
              <p><strong>Your Mission:</strong> To successfully introduce, market, finance and develop this business opportunity.</p>
              <p><strong>Your Objective:</strong> To successfully manage through all five levels of the simulation, to maximize your personal wealth, and to defeat the competition.</p>
            </div>
            
            <p>
              Your task will not be easy. Four giants in electronics—Tandy Corp., Texas Instruments, 
              Hewlett-Packard, and Apple Computer—have each recognized the market opportunity and have 
              spun off intrapreneurial subsidiaries to capitalize on the potential.
            </p>
          </div>
        </div>

        {/* Menu Options */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
          <button
            onClick={() => setShowNewSession(true)}
            className="card bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-all p-6 text-center group"
          >
            <Play className="mx-auto mb-3 text-primary-200 group-hover:text-white" size={32} />
            <h3 className="text-lg font-semibold mb-2">New Session</h3>
            <p className="text-sm text-primary-200">Start a new business simulation</p>
          </button>
          
          <button
            onClick={handleLoadSession}
            className="card bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-all p-6 text-center group"
          >
            <Upload className="mx-auto mb-3 text-primary-200 group-hover:text-white" size={32} />
            <h3 className="text-lg font-semibold mb-2">Load Session</h3>
            <p className="text-sm text-primary-200">Continue a saved game</p>
          </button>
          
          <button
            onClick={() => navigate('/game/help')}
            className="card bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-all p-6 text-center group"
          >
            <HelpCircle className="mx-auto mb-3 text-primary-200 group-hover:text-white" size={32} />
            <h3 className="text-lg font-semibold mb-2">Help & Info</h3>
            <p className="text-sm text-primary-200">Learn how to play</p>
          </button>
        </div>
        
        <div className="mt-8 text-sm text-primary-300">
          Click on any option to select
        </div>
      </div>
    </div>
  );
}
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { Play, Upload, HelpCircle, AlertCircle, CheckCircle } from 'lucide-react';

interface FormErrors {
  playerName?: string;
  companyName?: string;
  stockSymbol?: string;
}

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
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const validateField = (name: string, value: string): string | undefined => {
    switch (name) {
      case 'playerName':
        if (!value.trim()) return 'Player name is required';
        if (value.length > 20) return 'Player name must be 20 characters or less';
        return undefined;
      case 'companyName':
        if (!value.trim()) return 'Company name is required';
        if (value.length > 20) return 'Company name must be 20 characters or less';
        return undefined;
      case 'stockSymbol':
        if (!value.trim()) return 'Stock symbol is required';
        if (value.length !== 3) return 'Stock symbol must be exactly 3 characters';
        if (!/^[A-Z]{3}$/.test(value.toUpperCase())) return 'Stock symbol must be 3 letters';
        return undefined;
      default:
        return undefined;
    }
  };

  const handleFieldChange = (field: string, value: string) => {
    setSessionForm(prev => ({ ...prev, [field]: value }));
    
    if (touched[field]) {
      const error = validateField(field, value);
      setErrors(prev => ({ ...prev, [field]: error }));
    }
  };

  const handleFieldBlur = (field: string) => {
    setTouched(prev => ({ ...prev, [field]: true }));
    const error = validateField(field, sessionForm[field as keyof typeof sessionForm]);
    setErrors(prev => ({ ...prev, [field]: error }));
  };

  const validateAll = (): boolean => {
    const newErrors: FormErrors = {};
    let isValid = true;

    ['playerName', 'companyName', 'stockSymbol'].forEach(field => {
      const error = validateField(field, sessionForm[field as keyof typeof sessionForm]);
      if (error) {
        newErrors[field as keyof FormErrors] = error;
        isValid = false;
      }
    });

    setErrors(newErrors);
    setTouched({ playerName: true, companyName: true, stockSymbol: true });
    return isValid;
  };

  const handleNewSession = () => {
    if (validateAll()) {
      createNewSession({
        name: sessionForm.sessionName || `${sessionForm.companyName} Session`,
        playerName: sessionForm.playerName.trim(),
        companyName: sessionForm.companyName.trim(),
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
      <div className="min-h-screen bg-gradient-to-br from-primary-900 to-primary-700 flex items-center justify-center py-12 px-4">
        <div className="card p-8 md:p-10 max-w-lg w-full mx-4 shadow-2xl">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-2 text-gray-900">
              Create New Session
            </h2>
            <p className="text-gray-600">Set up your company and begin your journey</p>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Player Name (up to 20 characters)
              </label>
              <input
                type="text"
                maxLength={20}
                value={sessionForm.playerName}
                onChange={(e) => handleFieldChange('playerName', e.target.value)}
                onBlur={() => handleFieldBlur('playerName')}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 ${
                  errors.playerName
                    ? 'border-red-500 focus:ring-red-500'
                    : touched.playerName && !errors.playerName
                    ? 'border-green-500 focus:ring-green-500'
                    : 'border-gray-300 focus:ring-primary-500'
                }`}
                placeholder="Enter your name"
                aria-invalid={!!errors.playerName}
                aria-describedby={errors.playerName ? 'playerName-error' : undefined}
              />
              <div className="flex items-center justify-between mt-1">
                <div className="flex items-center space-x-1">
                  {errors.playerName ? (
                    <>
                      <AlertCircle size={14} className="text-red-500" />
                      <span id="playerName-error" className="text-xs text-red-600">{errors.playerName}</span>
                    </>
                  ) : touched.playerName && !errors.playerName ? (
                    <>
                      <CheckCircle size={14} className="text-green-500" />
                      <span className="text-xs text-green-600">Valid</span>
                    </>
                  ) : null}
                </div>
                <span className="text-xs text-gray-500">{sessionForm.playerName.length}/20</span>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Company Name (up to 20 characters)
              </label>
              <input
                type="text"
                maxLength={20}
                value={sessionForm.companyName}
                onChange={(e) => handleFieldChange('companyName', e.target.value)}
                onBlur={() => handleFieldBlur('companyName')}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 ${
                  errors.companyName
                    ? 'border-red-500 focus:ring-red-500'
                    : touched.companyName && !errors.companyName
                    ? 'border-green-500 focus:ring-green-500'
                    : 'border-gray-300 focus:ring-primary-500'
                }`}
                placeholder="Enter company name"
                aria-invalid={!!errors.companyName}
                aria-describedby={errors.companyName ? 'companyName-error' : undefined}
              />
              <div className="flex items-center justify-between mt-1">
                <div className="flex items-center space-x-1">
                  {errors.companyName ? (
                    <>
                      <AlertCircle size={14} className="text-red-500" />
                      <span id="companyName-error" className="text-xs text-red-600">{errors.companyName}</span>
                    </>
                  ) : touched.companyName && !errors.companyName ? (
                    <>
                      <CheckCircle size={14} className="text-green-500" />
                      <span className="text-xs text-green-600">Valid</span>
                    </>
                  ) : null}
                </div>
                <span className="text-xs text-gray-500">{sessionForm.companyName.length}/20</span>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Stock Symbol (3 characters)
              </label>
              <input
                type="text"
                maxLength={3}
                value={sessionForm.stockSymbol}
                onChange={(e) => handleFieldChange('stockSymbol', e.target.value.toUpperCase().replace(/[^A-Z]/g, ''))}
                onBlur={() => handleFieldBlur('stockSymbol')}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 uppercase ${
                  errors.stockSymbol
                    ? 'border-red-500 focus:ring-red-500'
                    : touched.stockSymbol && !errors.stockSymbol
                    ? 'border-green-500 focus:ring-green-500'
                    : 'border-gray-300 focus:ring-primary-500'
                }`}
                placeholder="ABC"
                aria-invalid={!!errors.stockSymbol}
                aria-describedby={errors.stockSymbol ? 'stockSymbol-error' : undefined}
              />
              <div className="flex items-center justify-between mt-1">
                <div className="flex items-center space-x-1">
                  {errors.stockSymbol ? (
                    <>
                      <AlertCircle size={14} className="text-red-500" />
                      <span id="stockSymbol-error" className="text-xs text-red-600">{errors.stockSymbol}</span>
                    </>
                  ) : touched.stockSymbol && !errors.stockSymbol ? (
                    <>
                      <CheckCircle size={14} className="text-green-500" />
                      <span className="text-xs text-green-600">Valid</span>
                    </>
                  ) : null}
                </div>
                <span className="text-xs text-gray-500">{sessionForm.stockSymbol.length}/3</span>
              </div>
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
              <p className="text-xs text-gray-500 mt-1">Optional: Give your session a memorable name</p>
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
              disabled={!!errors.playerName || !!errors.companyName || !!errors.stockSymbol || !sessionForm.playerName || !sessionForm.companyName || !sessionForm.stockSymbol}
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
    <div className="min-h-screen bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700 flex items-center justify-center py-12 px-4">
      <div className="text-center text-white max-w-5xl mx-auto w-full">
        {/* Hero Section */}
        <div className="mb-12">
          <h1 className="text-5xl md:text-7xl font-bold font-mono mb-4 tracking-wider drop-shadow-lg">
            BUSINESS SIMULATOR
          </h1>
          
          <p className="text-xl md:text-2xl mb-2 text-primary-100 font-medium">
            Strategic Business Management Simulation
          </p>
          
          <p className="text-base md:text-lg text-primary-200">
            Reality Development Corp's Modern Edition
          </p>
        </div>

        {/* Introduction Text */}
        <div className="card bg-white/10 backdrop-blur-md border border-white/20 p-6 md:p-10 mb-10 text-left shadow-2xl">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center text-white">Your Mission</h2>
          <div className="space-y-5 text-primary-100 leading-relaxed">
            <p className="text-base md:text-lg">
              You are the President of a dynamic startup company formed to capitalize on newly available 
              robot technology. To get started, your company forges a short-term relationship with a 
              product supplier and successfully raises <strong className="text-white font-bold">$500,000</strong> in venture capital.
            </p>
            
            <p className="text-base md:text-lg">
              As CEO, you now have control over all the decisions and resources needed to guide your 
              company to over <strong className="text-white font-bold">$1 billion</strong> in sales and gain multinational corporate status.
            </p>
            
            <div className="bg-primary-800/60 border-l-4 border-yellow-400 p-5 rounded-lg shadow-lg">
              <p className="mb-2"><strong className="text-white">Your Mission:</strong> To successfully introduce, market, finance and develop this business opportunity.</p>
              <p><strong className="text-white">Your Objective:</strong> To successfully manage through all five levels of the simulation, to maximize your personal wealth, and to defeat the competition.</p>
            </div>
            
            <p className="text-base md:text-lg">
              Your task will not be easy. Four giants in electronics—Tandy Corp., Texas Instruments, 
              Hewlett-Packard, and Apple Computer—have each recognized the market opportunity and have 
              spun off intrapreneurial subsidiaries to capitalize on the potential.
            </p>
          </div>
        </div>

        {/* Menu Options */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-8">
          <button
            onClick={() => setShowNewSession(true)}
            className="card bg-white/20 backdrop-blur-md border border-white/30 hover:bg-white/30 hover:border-white/50 transition-all duration-300 p-8 text-center group transform hover:scale-105 hover:shadow-2xl"
          >
            <div className="bg-primary-600/50 rounded-full p-4 w-20 h-20 mx-auto mb-4 group-hover:bg-primary-500 transition-colors">
              <Play className="mx-auto text-white" size={32} />
            </div>
            <h3 className="text-xl font-bold mb-2 text-white">New Session</h3>
            <p className="text-sm text-primary-100">Start a new business simulation</p>
          </button>
          
          <button
            onClick={handleLoadSession}
            className="card bg-white/20 backdrop-blur-md border border-white/30 hover:bg-white/30 hover:border-white/50 transition-all duration-300 p-8 text-center group transform hover:scale-105 hover:shadow-2xl"
          >
            <div className="bg-primary-600/50 rounded-full p-4 w-20 h-20 mx-auto mb-4 group-hover:bg-primary-500 transition-colors">
              <Upload className="mx-auto text-white" size={32} />
            </div>
            <h3 className="text-xl font-bold mb-2 text-white">Load Session</h3>
            <p className="text-sm text-primary-100">Continue a saved game</p>
          </button>
          
          <button
            onClick={() => navigate('/help')}
            className="card bg-white/20 backdrop-blur-md border border-white/30 hover:bg-white/30 hover:border-white/50 transition-all duration-300 p-8 text-center group transform hover:scale-105 hover:shadow-2xl"
          >
            <div className="bg-primary-600/50 rounded-full p-4 w-20 h-20 mx-auto mb-4 group-hover:bg-primary-500 transition-colors">
              <HelpCircle className="mx-auto text-white" size={32} />
            </div>
            <h3 className="text-xl font-bold mb-2 text-white">Help & Info</h3>
            <p className="text-sm text-primary-100">Learn how to play</p>
          </button>
        </div>
        
        <div className="text-sm text-primary-300 opacity-75">
          Click on any option to begin
        </div>
      </div>
    </div>
  );
}
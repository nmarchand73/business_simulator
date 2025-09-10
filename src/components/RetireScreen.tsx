import { useGame } from '../context/GameContext';
import { useNavigate } from 'react-router-dom';
import { Trophy, DollarSign, Building, LogOut } from 'lucide-react';

export default function RetireScreen() {
  const { gameState } = useGame();
  const navigate = useNavigate();

  if (!gameState) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="card p-8 text-center">
          <h2 className="text-2xl font-semibold text-gray-600 mb-4">No Active Session</h2>
          <p className="text-gray-500">You need an active game session to retire.</p>
        </div>
      </div>
    );
  }

  const handleRetire = () => {
    if (confirm('Are you sure you want to retire and end this session? This action cannot be undone.')) {
      // Clear the current session and return to startup
      navigate('/');
    }
  };

  const calculateFinalScore = () => {
    const netWorth = gameState.finances.totalEquity;
    const marketShare = gameState.marketing.marketShare;
    const yearsInBusiness = gameState.session.year;
    const level = gameState.session.level;
    
    // Simple scoring algorithm
    const baseScore = netWorth / 1000; // $1000 = 1 point
    const marketBonus = marketShare * 100; // 1% market share = 100 points
    const levelBonus = level * 1000; // Each level = 1000 points
    const timeBonus = Math.max(0, (20 - yearsInBusiness) * 100); // Bonus for efficiency
    
    return Math.round(baseScore + marketBonus + levelBonus + timeBonus);
  };

  const getPerformanceRating = (score: number) => {
    if (score >= 50000) return { rating: 'Legendary CEO', color: 'text-purple-600', description: 'Business Hall of Fame' };
    if (score >= 30000) return { rating: 'Outstanding', color: 'text-gold-600', description: 'Top 1% of CEOs' };
    if (score >= 20000) return { rating: 'Excellent', color: 'text-green-600', description: 'Highly Successful' };
    if (score >= 10000) return { rating: 'Good', color: 'text-blue-600', description: 'Solid Performance' };
    if (score >= 5000) return { rating: 'Average', color: 'text-yellow-600', description: 'Room for Improvement' };
    return { rating: 'Needs Work', color: 'text-red-600', description: 'Better Luck Next Time' };
  };

  const finalScore = calculateFinalScore();
  const performance = getPerformanceRating(finalScore);
  const netWorth = gameState.finances.totalEquity;
  const revenue = gameState.marketing.unitsSold * gameState.marketing.price;

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="card p-6 mb-6">
        <div className="flex items-center space-x-3 mb-4">
          <Trophy className="text-primary-600" size={32} />
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Retirement Summary</h1>
            <p className="text-gray-600">Review your business legacy</p>
          </div>
        </div>
      </div>

      {/* Performance Summary */}
      <div className="card p-6 mb-6 bg-gradient-to-r from-primary-50 to-primary-100">
        <div className="text-center mb-6">
          <div className="flex items-center justify-center mb-4">
            <Trophy className={`${performance.color} mr-3`} size={48} />
            <div>
              <h2 className={`text-3xl font-bold ${performance.color}`}>{performance.rating}</h2>
              <p className="text-primary-800">{performance.description}</p>
            </div>
          </div>
          <div className="text-4xl font-bold text-primary-900 mb-2">
            {finalScore.toLocaleString()} Points
          </div>
          <p className="text-primary-700">Final Business Score</p>
        </div>
      </div>

      {/* Financial Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="card p-6">
          <h3 className="text-xl font-semibold mb-4 flex items-center">
            <DollarSign className="text-green-600 mr-2" size={24} />
            Financial Performance
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Net Worth:</span>
              <span className={`font-semibold ${netWorth >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                ${Math.abs(netWorth).toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Final Year Revenue:</span>
              <span className="font-semibold">${revenue.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Cash Position:</span>
              <span className="font-semibold">${gameState.finances.cash.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Market Share:</span>
              <span className="font-semibold">{gameState.marketing.marketShare.toFixed(1)}%</span>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <h3 className="text-xl font-semibold mb-4 flex items-center">
            <Building className="text-blue-600 mr-2" size={24} />
            Business Achievements
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Years in Business:</span>
              <span className="font-semibold">{gameState.session.year}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Level Reached:</span>
              <span className="font-semibold">Level {gameState.session.level}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Products Developed:</span>
              <span className="font-semibold">{gameState.research.completedProducts.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Total Units Sold:</span>
              <span className="font-semibold">{gameState.marketing.unitsSold.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Company Legacy */}
      <div className="card p-6 mb-6">
        <h3 className="text-xl font-semibold mb-4">Company Legacy</h3>
        <div className="bg-gray-50 p-4 rounded-lg">
          <p className="text-gray-700 text-center italic">
            "After {gameState.session.year} years of business, {gameState.session.companyName} has established itself 
            {netWorth > 1000000 ? ' as a major player in the industry' : ' in the competitive marketplace'}. 
            Under the leadership of CEO {gameState.session.playerName}, the company achieved a 
            {gameState.marketing.marketShare > 20 ? 'dominant' : gameState.marketing.marketShare > 10 ? 'strong' : 'respectable'} 
            {' '}market position and built a lasting business legacy."
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold mb-4">What would you like to do?</h3>
        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={() => navigate(-1)}
            className="flex-1 btn btn-secondary"
          >
            Continue Playing
          </button>
          <button
            onClick={() => navigate('/game/save')}
            className="flex-1 btn btn-primary"
          >
            Save & Continue
          </button>
          <button
            onClick={handleRetire}
            className="flex-1 btn bg-red-600 text-white hover:bg-red-700 flex items-center justify-center"
          >
            <LogOut className="mr-2" size={16} />
            Retire & Exit
          </button>
        </div>
      </div>

      {/* Fun Facts */}
      <div className="card p-4 mt-6 bg-gray-50">
        <h4 className="font-semibold text-gray-900 mb-2">Did You Know?</h4>
        <p className="text-sm text-gray-600">
          The original Business Simulator was created in the 1980s and helped train thousands of business students 
          and professionals in strategic decision-making. Your {performance.rating.toLowerCase()} performance puts you 
          {finalScore >= 20000 ? 'among the top players' : 'on the path to business mastery'}!
        </p>
      </div>
    </div>
  );
}
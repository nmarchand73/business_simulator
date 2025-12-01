import { useState, createElement } from 'react';
import { useGame } from '../context/GameContext';
import { Newspaper, TrendingUp, AlertCircle, DollarSign, Globe } from 'lucide-react';

export default function JournalScreen() {
  const { gameState } = useGame();
  const [activeSection, setActiveSection] = useState('economic');

  if (!gameState) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-600">No Active Session</h2>
          <p className="text-gray-500">Please create a new session to view the business journal.</p>
        </div>
      </div>
    );
  }

  // Simulated journal content based on game year and level
  const journalSections = [
    {
      id: 'economic',
      title: 'Economic Indicators',
      icon: TrendingUp,
      color: 'bg-blue-500'
    },
    {
      id: 'industry',
      title: 'Industry News',
      icon: Globe,
      color: 'bg-green-500'
    },
    {
      id: 'market',
      title: 'Market Analysis',
      icon: DollarSign,
      color: 'bg-purple-500'
    },
    {
      id: 'competitors',
      title: 'Competitor Watch',
      icon: AlertCircle,
      color: 'bg-orange-500'
    }
  ];

  const generateEconomicNews = () => [
    {
      headline: "Federal Reserve Maintains Interest Rates",
      content: `The Federal Reserve announced today that interest rates will remain at current levels. Prime lending rate stays at 8.5%. This stability should help businesses with their financing decisions for the coming year.`,
      impact: "Financing costs remain stable for expansion plans."
    },
    {
      headline: "Inflation Holding Steady at 4.2%",
      content: `Consumer Price Index shows inflation at 4.2% annually. Manufacturing costs are expected to rise moderately, but consumer purchasing power remains strong in the robotics sector.`,
      impact: "Moderate cost increases expected in manufacturing."
    },
    {
      headline: "GDP Growth Projected at 3.1%",
      content: `Economic analysts forecast continued growth in the technology sector. Consumer spending on innovative products like household robots shows strong momentum.`,
      impact: "Positive market conditions for new technology products."
    }
  ];

  const generateIndustryNews = () => [
    {
      headline: "Household Robot Market Expands Rapidly",
      content: `The household robot industry is experiencing unprecedented growth. Market analysts predict the sector will reach $2 billion within the next five years as consumer acceptance increases.`,
      impact: "Strong growth potential for PetBot manufacturers."
    },
    {
      headline: "New Manufacturing Technologies Emerge",
      content: `Advanced automation technologies are reducing manufacturing costs by up to 15%. Companies investing in modern facilities are gaining significant competitive advantages.`,
      impact: "Plant modernization could provide cost advantages."
    },
    {
      headline: "Asian Suppliers Facing Capacity Constraints",
      content: `Several Asian manufacturing partners are reporting capacity limitations. Companies relying heavily on external suppliers may need to consider alternative arrangements.`,
      impact: gameState.session.level === 1 ? "May affect current supplier relationships." : "Historical reference to early market conditions."
    }
  ];

  const generateMarketAnalysis = () => [
    {
      headline: "Consumer Price Sensitivity Analysis",
      content: `Recent market research indicates consumers are willing to pay premium prices for innovative household robots, but price competition is intensifying as more players enter the market.`,
      impact: "Pricing strategy becomes increasingly important."
    },
    {
      headline: "Regional Market Opportunities",
      content: gameState.session.level >= 5 
        ? `Western US and Canadian markets show strong potential for household robot adoption. Market penetration in these regions remains below 15%.`
        : `Eastern US market showing strong adoption rates. Future expansion opportunities may exist in other regions.`,
      impact: gameState.session.level >= 5 
        ? "Geographic expansion opportunities available."
        : "Current market penetration strategies showing results."
    },
    {
      headline: "Research & Development Trends",
      content: gameState.session.level >= 3
        ? `Industry R&D spending increased 25% last year. Companies with strong product development programs are capturing larger market shares.`
        : `Industry leaders are investing heavily in research and development to maintain competitive advantages.`,
      impact: gameState.session.level >= 3
        ? "R&D investment critical for competitiveness."
        : "Future R&D capabilities will be important."
    }
  ];

  const generateCompetitorNews = () => [
    {
      headline: "Tandy Corp Subsidiary Reports Strong Quarter",
      content: `Tandy's robotics division announced a 12% increase in market share, driven by aggressive pricing and expanded distribution channels.`,
      impact: "Conservative competitor showing market strength."
    },
    {
      headline: "Texas Instruments Cuts Prices by 15%",
      content: `TI's household robot division implemented significant price reductions to gain market share. Industry analysts expect other manufacturers to respond.`,
      impact: "Aggressive competitor actions may trigger price competition."
    },
    {
      headline: "Apple Computer Announces Innovation Initiative",
      content: `Apple's robotics subsidiary unveiled plans for next-generation household robots with advanced AI capabilities, expected to launch next year.`,
      impact: "Innovation-focused competitor preparing new product launch."
    },
    {
      headline: "Hewlett-Packard Expands Manufacturing",
      content: `HP's robotics division broke ground on a new 200,000 square foot manufacturing facility, indicating confidence in market growth.`,
      impact: "Competitor increasing production capacity significantly."
    }
  ];

  const getNewsContent = () => {
    switch (activeSection) {
      case 'economic': return generateEconomicNews();
      case 'industry': return generateIndustryNews();
      case 'market': return generateMarketAnalysis();
      case 'competitors': return generateCompetitorNews();
      default: return [];
    }
  };

  const newsItems = getNewsContent();

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header Section */}
      <div className="card p-6 md:p-8 mb-8 bg-gradient-to-r from-orange-50 via-amber-50 to-yellow-50 border-l-4 border-orange-500 shadow-lg">
        <div className="flex items-center space-x-4 mb-4">
          <div className="bg-orange-600 text-white p-3 rounded-xl shadow-md">
            <Newspaper size={32} />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-1">The Business Journal</h1>
            <p className="text-base md:text-lg text-orange-700 font-semibold">
              Year {gameState.session.year} - Industry & Economic Intelligence
            </p>
          </div>
        </div>
        
        <p className="text-gray-700 text-base md:text-lg leading-relaxed">
          Stay informed about market conditions, economic indicators, and competitor activities 
          that may impact your business decisions.
        </p>
      </div>

      {/* Section Navigation */}
      <div className="card p-4 md:p-6 mb-8 shadow-md">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {journalSections.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`flex items-center justify-center space-x-2 p-4 rounded-xl transition-all duration-200 font-semibold ${
                activeSection === section.id
                  ? 'bg-orange-600 text-white shadow-lg transform scale-105'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:shadow-md'
              }`}
            >
              <section.icon size={20} />
              <span>{section.title}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Journal Content */}
      <div className="space-y-4">
        {newsItems.map((item, index) => (
          <div key={index} className="card p-6">
            <div className="flex items-start space-x-4">
              <div className={`${journalSections.find(s => s.id === activeSection)?.color} text-white p-2 rounded-lg flex-shrink-0`}>
                {createElement(journalSections.find(s => s.id === activeSection)?.icon || TrendingUp, { size: 20 })}
              </div>
              
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.headline}</h3>
                <p className="text-gray-700 mb-3 leading-relaxed">{item.content}</p>
                
                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-3 rounded">
                  <div className="flex items-center space-x-2">
                    <AlertCircle className="text-yellow-600" size={16} />
                    <span className="text-sm font-medium text-yellow-800">Business Impact:</span>
                  </div>
                  <p className="text-sm text-yellow-700 mt-1">{item.impact}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Economic Indicators Summary */}
      {activeSection === 'economic' && (
        <div className="card p-6 mt-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Key Economic Indicators</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">8.5%</div>
              <div className="text-sm text-gray-600">Prime Rate</div>
              <TrendingUp className="mx-auto mt-1 text-blue-600" size={16} />
            </div>
            <div className="text-center p-4 bg-red-50 rounded-lg">
              <div className="text-2xl font-bold text-red-600">4.2%</div>
              <div className="text-sm text-gray-600">Inflation</div>
              <TrendingUp className="mx-auto mt-1 text-red-600" size={16} />
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">3.1%</div>
              <div className="text-sm text-gray-600">GDP Growth</div>
              <TrendingUp className="mx-auto mt-1 text-green-600" size={16} />
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">125</div>
              <div className="text-sm text-gray-600">Consumer Confidence</div>
              <TrendingUp className="mx-auto mt-1 text-purple-600" size={16} />
            </div>
          </div>
        </div>
      )}

      {/* Market Share Chart */}
      {activeSection === 'competitors' && (
        <div className="card p-6 mt-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Market Share Overview</h3>
          <div className="space-y-3">
            {gameState.competitors.map((competitor, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="font-medium">{competitor.name}</span>
                <div className="flex items-center space-x-3">
                  <div className="w-32 bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-500 h-2 rounded-full" 
                      style={{ width: `${competitor.marketShare}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-mono w-12 text-right">
                    {competitor.marketShare.toFixed(1)}%
                  </span>
                </div>
              </div>
            ))}
            
            <div className="flex items-center justify-between p-3 bg-primary-50 rounded-lg border border-primary-200">
              <span className="font-medium text-primary-900">{gameState.session.companyName}</span>
              <div className="flex items-center space-x-3">
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-primary-600 h-2 rounded-full" 
                    style={{ width: `${gameState.marketing.marketShare}%` }}
                  ></div>
                </div>
                <span className="text-sm font-mono w-12 text-right text-primary-900">
                  {gameState.marketing.marketShare.toFixed(1)}%
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Print Option */}
      <div className="card p-4 mt-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-gray-900">Print Journal</h3>
            <p className="text-sm text-gray-600">Get a printed copy of the current journal section</p>
          </div>
          <button 
            onClick={() => window.print()}
            className="btn btn-primary"
          >
            Print Section (P)
          </button>
        </div>
      </div>
    </div>
  );
}
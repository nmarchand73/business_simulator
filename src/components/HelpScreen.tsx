import { useState, useEffect, useMemo } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useKeyboardShortcuts } from '../hooks/useKeyboardShortcuts';
import { ChevronLeft, ChevronRight, BookOpen, Lightbulb, DollarSign, Users, BarChart3, Settings, Search, X } from 'lucide-react';

interface HelpTopic {
  id: string;
  title: string;
  icon: any;
  content: string;
  category: 'basics' | 'gameplay' | 'strategy' | 'reference';
}

const helpTopics: HelpTopic[] = [
  {
    id: 'overview',
    title: 'Game Overview',
    icon: BookOpen,
    category: 'basics',
    content: `Business Simulator is a comprehensive business strategy game where you manage a company through five progressive levels:

Level I: Start-Up Phase - Begin with venture capital funding and Asian supplier relationships
Level II: Growth Phase - Build manufacturing facilities and go public  
Level III: Independence Phase - Establish sales force and R&D department
Level IV: New Products Phase - Launch multiple product lines
Level V: New Markets Phase - Expand into new geographical markets

Your goal is to make strategic decisions about pricing, production, marketing, and R&D to grow your company and advance through each level while avoiding bankruptcy.`
  },
  {
    id: 'decisions',
    title: 'Making Decisions',
    icon: Settings,
    category: 'gameplay',
    content: `Each year you must make key business decisions:

PRICING STRATEGY
• Set the selling price for your products
• Consider competitor pricing and market demand
• Higher prices = more profit per unit but fewer sales
• Lower prices = more market share but lower margins

PRODUCTION PLANNING  
• Determine production levels based on demand forecasts
• Balance inventory costs with stockout risks
• Consider manufacturing capacity constraints

MARKETING BUDGET
• Allocate budget for advertising campaigns
• Higher advertising = increased market awareness and sales
• Track return on marketing investment

R&D INVESTMENT (Level III+)
• Fund research and development projects
• Develop new products and enhance existing ones
• Innovation drives long-term competitive advantage`
  },
  {
    id: 'proforma',
    title: 'Pro-Forma Analysis',
    icon: BarChart3,
    category: 'gameplay',
    content: `The Pro-Forma tool helps you preview the financial impact of your decisions before committing:

WHAT-IF ANALYSIS
• Test different pricing strategies
• Model various production scenarios  
• Evaluate marketing spend effectiveness
• Compare R&D investment options

KEY PROJECTIONS
• Revenue forecasts based on sales projections
• Cost of goods sold calculations
• Operating expense estimates
• Net income and cash flow projections

Use this tool to optimize your decisions and avoid costly mistakes. Make changes to see real-time updates to your financial projections.`
  },
  {
    id: 'competitors',
    title: 'Understanding Competitors',
    icon: Users,
    category: 'strategy',
    content: `You compete against four AI-controlled companies, each with distinct strategies:

TANDY CORP - Conservative Strategy
• Focuses on steady market share
• Moderate pricing and marketing spend
• Reliable but unexciting performance

TEXAS INSTRUMENTS - Aggressive Strategy  
• Pursues market share growth
• Competitive pricing and heavy marketing
• Can be unpredictable in responses

HEWLETT-PACKARD - Innovative Strategy
• Invests heavily in R&D
• Premium pricing for advanced products
• Long-term competitive threat

APPLE COMPUTER - Innovative Strategy
• High-end market positioning
• Strong brand and premium pricing
• Quality-focused approach

Monitor competitor actions in the Journal and adjust your strategy accordingly. They will respond to your moves, so anticipate their reactions.`
  },
  {
    id: 'finances',
    title: 'Financial Management',
    icon: DollarSign,
    category: 'strategy',
    content: `Effective financial management is crucial for survival and growth:

CASH FLOW MANAGEMENT
• Monitor cash position carefully
• Avoid negative cash that can trigger bankruptcy
• Plan for seasonal variations and unexpected events

DEBT AND EQUITY
• Balance debt financing with equity
• Understand interest costs and repayment schedules
• Consider going public at appropriate time (Level II)

BANKRUPTCY TRIGGERS
• Severe negative cash position (-$100,000+)
• Net worth below -$500,000
• Debt-to-equity ratio exceeding safe limits
• Liabilities exceeding total assets

GROWTH METRICS
• Track revenue growth and market share
• Monitor profit margins and return on investment
• Build net worth to qualify for level advancement`
  },
  {
    id: 'reports',
    title: 'Using Reports',
    icon: BarChart3,
    category: 'reference',
    content: `The Annual Report provides comprehensive financial and operational data:

FINANCIAL STATEMENTS
• Income Statement - Revenue, expenses, and profit
• Balance Sheet - Assets, liabilities, and equity
• Cash Flow Statement - Sources and uses of cash

OPERATIONAL METRICS
• Production capacity and utilization
• Inventory levels and turnover
• Market share and competitive position
• Sales force effectiveness (Level III+)

COMPETITOR ANALYSIS  
• Competitor pricing and market share
• Industry trends and market dynamics
• Benchmarking your performance

Review reports carefully after each year to identify trends, problems, and opportunities. Use this data to refine your strategy for the following year.`
  },
  {
    id: 'progression',
    title: 'Level Progression',
    icon: Lightbulb,
    category: 'strategy',
    content: `Advance through levels by meeting specific criteria:

LEVEL I → LEVEL II
• Achieve $2 million in annual revenue
• Demonstrates market viability

LEVEL II → LEVEL III  
• Capture 15% market share
• Shows competitive strength

LEVEL III → LEVEL IV
• Build net worth to $10 million
• Proves financial stability

LEVEL IV → LEVEL V
• Launch 3 new products successfully
• Confirms innovation capability

Each level introduces new challenges:
• More aggressive competitors
• Additional decision complexity
• Greater financial requirements
• New strategic options

Plan your strategy to meet advancement criteria while maintaining financial stability.`
  },
  {
    id: 'tips',
    title: 'Strategy Tips',
    icon: Lightbulb,
    category: 'strategy',
    content: `Key strategies for success:

START-UP PHASE (Level I)
• Focus on establishing market presence
• Price competitively to gain initial market share
• Invest in marketing to build brand awareness
• Manage cash carefully with limited resources

GROWTH PHASE (Level II)
• Build manufacturing capacity
• Prepare for IPO to raise capital
• Balance growth with profitability
• Monitor competitor responses

LATER LEVELS
• Diversify product portfolio through R&D
• Establish strong competitive positions
• Manage multiple product lines effectively
• Expand into new markets strategically

GENERAL PRINCIPLES
• Use Pro-Forma analysis before major decisions
• Monitor cash flow religiously
• React to competitor moves quickly
• Plan for random market events
• Build financial reserves for crises`
  }
];

interface HelpScreenProps {
  standalone?: boolean;
}

export default function HelpScreen({ standalone = false }: HelpScreenProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedTopic, setSelectedTopic] = useState<HelpTopic>(helpTopics[0]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [previousPath, setPreviousPath] = useState<string>('/');
  const [searchQuery, setSearchQuery] = useState('');

  // Track previous location for back navigation
  useEffect(() => {
    if (location.state?.from) {
      setPreviousPath(location.state.from);
    } else if (!standalone) {
      setPreviousPath('/game');
    }
  }, [location, standalone]);

  // Enable keyboard shortcuts (F1, T, etc.) - always call hook (handles standalone internally)
  useKeyboardShortcuts();

  const handleBack = () => {
    if (standalone) {
      navigate('/');
    } else {
      navigate(previousPath);
    }
  };

  // Filter topics based on search query
  const filteredTopics = useMemo(() => {
    if (!searchQuery.trim()) return helpTopics;
    
    const query = searchQuery.toLowerCase();
    return helpTopics.filter(topic => 
      topic.title.toLowerCase().includes(query) ||
      topic.content.toLowerCase().includes(query) ||
      topic.category.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  const categories = {
    basics: filteredTopics.filter(t => t.category === 'basics'),
    gameplay: filteredTopics.filter(t => t.category === 'gameplay'), 
    strategy: filteredTopics.filter(t => t.category === 'strategy'),
    reference: filteredTopics.filter(t => t.category === 'reference')
  };

  const navigateToTopic = (direction: 'prev' | 'next') => {
    const topics = filteredTopics.length > 0 ? filteredTopics : helpTopics;
    const currentTopicIndex = topics.findIndex(t => t.id === selectedTopic.id);
    const newIndex = direction === 'prev' 
      ? Math.max(0, currentTopicIndex - 1)
      : Math.min(topics.length - 1, currentTopicIndex + 1);
    
    if (topics[newIndex]) {
      setCurrentIndex(helpTopics.findIndex(t => t.id === topics[newIndex].id));
      setSelectedTopic(topics[newIndex]);
    }
  };

  const selectTopic = (topic: HelpTopic) => {
    setSelectedTopic(topic);
    setCurrentIndex(helpTopics.findIndex(t => t.id === topic.id));
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <BookOpen className="text-primary-600" size={32} />
          <h1 className="text-3xl font-bold text-gray-900">Business Simulator Help</h1>
        </div>
        <button
          onClick={handleBack}
          className="btn-secondary"
        >
          {standalone ? 'Back to Start' : 'Back to Game'}
        </button>
      </div>

      {/* Search Bar */}
      <div className="card p-4 mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search help topics..."
            className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              aria-label="Clear search"
            >
              <X size={18} />
            </button>
          )}
        </div>
        {searchQuery && (
          <p className="text-sm text-gray-600 mt-2">
            Found {filteredTopics.length} topic{filteredTopics.length !== 1 ? 's' : ''} matching "{searchQuery}"
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Topic Navigation */}
        <div className="lg:col-span-1">
          <div className="card p-4 sticky top-4">
            <h3 className="font-semibold text-gray-900 mb-4">Help Topics</h3>
            
            {filteredTopics.length === 0 && searchQuery ? (
              <div className="text-center py-8 text-gray-500">
                <Search size={48} className="mx-auto mb-4 text-gray-300" />
                <p>No topics found matching "{searchQuery}"</p>
                <button
                  onClick={() => setSearchQuery('')}
                  className="mt-4 text-primary-600 hover:text-primary-700 text-sm"
                >
                  Clear search
                </button>
              </div>
            ) : (
              Object.entries(categories).map(([categoryKey, topics]) => 
                topics.length > 0 && (
                  <div key={categoryKey} className="mb-4">
                    <h4 className="text-sm font-medium text-gray-600 uppercase tracking-wide mb-2">
                      {categoryKey === 'basics' ? 'Getting Started' :
                       categoryKey === 'gameplay' ? 'Game Mechanics' :
                       categoryKey === 'strategy' ? 'Strategy Guide' : 'Reference'}
                    </h4>
                    <div className="space-y-1">
                      {topics.map((topic) => (
                    <button
                      key={topic.id}
                      onClick={() => selectTopic(topic)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                        selectedTopic.id === topic.id
                          ? 'bg-primary-100 text-primary-700 font-medium'
                          : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                      }`}
                    >
                      <div className="flex items-center space-x-2">
                        <topic.icon size={16} />
                        <span>{topic.title}</span>
                      </div>
                      </button>
                      ))}
                    </div>
                  </div>
                )
              )
            )}
          </div>
        </div>

        {/* Content Area */}
        <div className="lg:col-span-3">
          <div className="card p-6">
            {/* Topic Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <selectedTopic.icon className="text-primary-600" size={24} />
                <h2 className="text-2xl font-bold text-gray-900">{selectedTopic.title}</h2>
              </div>
              
              {/* Navigation Buttons */}
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => navigateToTopic('prev')}
                  disabled={currentIndex === 0 || filteredTopics.length === 0}
                  className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ChevronLeft size={16} />
                  Previous
                </button>
                <button
                  onClick={() => navigateToTopic('next')}
                  disabled={currentIndex === filteredTopics.length - 1 || filteredTopics.length === 0}
                  className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>

            {/* Topic Content */}
            <div className="prose prose-lg max-w-none">
              <div className="whitespace-pre-line text-gray-700 leading-relaxed">
                {selectedTopic.content}
              </div>
            </div>

            {/* Topic Counter */}
            <div className="mt-8 pt-4 border-t border-gray-200">
              <p className="text-sm text-gray-500 text-center">
                Topic {currentIndex + 1} of {helpTopics.length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Start Guide */}
      <div className="mt-8 card p-6 bg-gradient-to-r from-blue-50 to-indigo-50">
        <h3 className="text-xl font-bold text-blue-900 mb-4">Quick Start Guide</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <div className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center mx-auto mb-2 text-sm font-bold">1</div>
            <h4 className="font-medium text-blue-900">Make Decisions</h4>
            <p className="text-sm text-blue-700">Set pricing, production, and marketing strategies</p>
          </div>
          <div className="text-center">
            <div className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center mx-auto mb-2 text-sm font-bold">2</div>
            <h4 className="font-medium text-blue-900">Use Pro-Forma</h4>
            <p className="text-sm text-blue-700">Preview financial impact before committing</p>
          </div>
          <div className="text-center">
            <div className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center mx-auto mb-2 text-sm font-bold">3</div>
            <h4 className="font-medium text-blue-900">Process Year</h4>
            <p className="text-sm text-blue-700">Run simulation and review results</p>
          </div>
        </div>
      </div>

      {/* Navigation Tips */}
      <div className="mt-6 card p-4">
        <h4 className="font-semibold text-gray-900 mb-3">Navigation & Keyboard Shortcuts</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="flex items-center space-x-2">
            <span className="text-blue-600">•</span>
            <span className="text-gray-600">Click any menu item to navigate</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-blue-600">•</span>
            <span className="text-gray-600">Use Back button to return</span>
          </div>
          <div className="flex items-center space-x-2">
            <kbd className="px-2 py-1 bg-gray-100 border border-gray-300 rounded text-xs font-mono">F1</kbd>
            <span className="text-gray-600">Open Help</span>
          </div>
          <div className="flex items-center space-x-2">
            <kbd className="px-2 py-1 bg-gray-100 border border-gray-300 rounded text-xs font-mono">T</kbd>
            <span className="text-gray-600">Tutorial (Help)</span>
          </div>
          <div className="flex items-center space-x-2">
            <kbd className="px-2 py-1 bg-gray-100 border border-gray-300 rounded text-xs font-mono">C</kbd>
            <span className="text-gray-600">Consulting (Context Tips)</span>
          </div>
          <div className="flex items-center space-x-2">
            <kbd className="px-2 py-1 bg-gray-100 border border-gray-300 rounded text-xs font-mono">A</kbd>
            <span className="text-gray-600">Analysis (Pro-Forma)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
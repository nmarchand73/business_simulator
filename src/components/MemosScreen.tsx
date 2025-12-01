import { useState } from 'react';
import { useGame } from '../context/GameContext';
import { Mail, AlertTriangle, Info, CheckCircle, User, Calendar } from 'lucide-react';
import toast from 'react-hot-toast';

export default function MemosScreen() {
  const { gameState } = useGame();
  const [selectedMemo, setSelectedMemo] = useState<string | null>(null);

  if (!gameState) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-600">No Active Session</h2>
          <p className="text-gray-500">Please create a new session to view memos.</p>
        </div>
      </div>
    );
  }

  // Generate contextual memos based on game state
  const generateMemos = () => {
    const memos = [...gameState.gameEvents];

    // Add level-specific memos
    if (gameState.session.level === 1) {
      memos.push({
        id: 'operations-1',
        type: 'memo',
        title: 'Manufacturing Partnership Status',
        content: `To: President\nFrom: D. Regan, Vice President Operations\nRegarding: Asian Supplier Relationship\n\nDear Mr. President:\n\nOur manufacturing partnership with our Asian supplier is functioning well. They are currently handling all production of PetBots according to our specifications. Quality control reports show 98% acceptance rates.\n\nThis arrangement allows us to focus on marketing and business development without the capital investment required for our own manufacturing facility.\n\nSincerely,\nD. Regan\nVice President, Operations`,
        severity: 'info',
        year: gameState.session.year,
        acknowledged: false
      });
    }

    if (gameState.session.level >= 2) {
      memos.push({
        id: 'finance-ipo',
        type: 'memo',
        title: 'IPO Preparation Required',
        content: `To: President\nFrom: J. Baker, Vice President Finance\nRegarding: Public Offering Requirements\n\nDear Mr. President:\n\nAs we prepare to transition away from our Asian supplier and build our own manufacturing facility, we will need significant capital investment.\n\nI recommend proceeding with an Initial Public Offering (IPO) on the Over-The-Counter Exchange. This will provide the necessary funding for:\n- Factory construction and equipment\n- Working capital for expanded operations\n- Research and development initiatives\n\nPlease review the Pro-Forma financial projections I've prepared.\n\nSincerely,\nJ. Baker\nVice President, Finance`,
        severity: 'warning',
        year: gameState.session.year,
        acknowledged: false
      });
    }

    if (gameState.session.level >= 3) {
      memos.push({
        id: 'independence-notice',
        type: 'memo',
        title: 'Renaissance Technologies Exit',
        content: `To: President\nFrom: J. Baker, Vice President Finance\nRegarding: Venture Capital Exit\n\nDear Mr. President:\n\nRenaissance Technologies has informed us they will be selling all their Common Stock holdings in our company. This represents their complete exit from our venture.\n\nWhile this demonstrates confidence in our ability to operate independently, we must now:\n- Establish our own sales force and commission policies\n- Implement customer credit policies\n- Fund our own R&D department\n\nWe are now truly independent!\n\nSincerely,\nJ. Baker\nVice President, Finance`,
        severity: 'warning',
        year: gameState.session.year,
        acknowledged: false
      });
    }

    // Add financial warning memos based on cash position
    if (gameState.finances.cash < 100000) {
      memos.push({
        id: 'cash-warning',
        type: 'memo',
        title: 'Cash Flow Concern',
        content: `To: President\nFrom: J. Baker, Vice President Finance\nRegarding: Low Cash Position\n\nDear Mr. President:\n\nI must bring to your attention our current cash position of $${gameState.finances.cash.toLocaleString()}. This level is concerning and may impact our ability to:\n- Meet operational expenses\n- Fund planned investments\n- Take advantage of market opportunities\n\nI recommend immediate action to improve cash flow through:\n- Increased sales efforts\n- Potential financing options\n- Cost reduction measures\n\nSincerely,\nJ. Baker\nVice President, Finance`,
        severity: 'critical',
        year: gameState.session.year,
        acknowledged: false
      });
    }

    // Add market performance memos
    if (gameState.marketing.marketShare > 0) {
      memos.push({
        id: 'market-performance',
        type: 'memo',
        title: 'Market Performance Update',
        content: `To: President\nFrom: G. Bush, Vice President Marketing\nRegarding: Current Market Position\n\nDear Mr. President:\n\nI'm pleased to report our current market performance:\n- Market Share: ${gameState.marketing.marketShare.toFixed(1)}%\n- Units Sold: ${gameState.marketing.unitsSold.toLocaleString()}\n- Average Price: $${gameState.marketing.price.toLocaleString()}\n\n${gameState.marketing.marketShare > 15 
  ? 'Our market position is strong and we are successfully competing against the major corporations.'
  : 'We have room for improvement in market penetration. Consider adjusting pricing and advertising strategies.'}\n\nSincerely,\nG. Bush\nVice President, Marketing`,
        severity: gameState.marketing.marketShare > 15 ? 'info' : 'warning',
        year: gameState.session.year,
        acknowledged: false
      });
    }

    return memos.sort((a, b) => b.year - a.year);
  };

  const memos = generateMemos();

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical': return <AlertTriangle className="text-red-500" size={20} />;
      case 'warning': return <AlertTriangle className="text-yellow-500" size={20} />;
      case 'info': return <Info className="text-blue-500" size={20} />;
      default: return <CheckCircle className="text-green-500" size={20} />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'border-red-500 bg-red-50';
      case 'warning': return 'border-yellow-500 bg-yellow-50';
      case 'info': return 'border-blue-500 bg-blue-50';
      default: return 'border-green-500 bg-green-50';
    }
  };

  const formatMemoContent = (content: string) => {
    return content.split('\n').map((line, index) => (
      <div key={index} className={line.trim() === '' ? 'h-4' : ''}>
        {line}
      </div>
    ));
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header Section */}
      <div className="card p-6 md:p-8 mb-8 bg-gradient-to-r from-red-50 via-pink-50 to-rose-50 border-l-4 border-red-500 shadow-lg">
        <div className="flex items-center space-x-4 mb-4">
          <div className="bg-red-600 text-white p-3 rounded-xl shadow-md">
            <Mail size={32} />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-1">Company Memos</h1>
            <p className="text-base md:text-lg text-red-700 font-semibold">
              Messages from your Vice-Presidents and staff
            </p>
          </div>
        </div>
        
        <p className="text-gray-700 text-base md:text-lg leading-relaxed">
          Stay informed about important company developments, financial status, 
          and operational updates from your management team.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        {/* Memo List */}
        <div className="lg:col-span-1">
          <div className="card p-5 md:p-6 shadow-md">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-5">
              Inbox ({memos.length})
            </h2>
            
            <div className="space-y-2">
              {memos.map((memo) => (
                <button
                  key={memo.id}
                  onClick={() => setSelectedMemo(memo.id)}
                  className={`w-full text-left p-4 rounded-xl border-l-4 transition-all duration-200 ${
                    selectedMemo === memo.id 
                      ? 'bg-primary-50 border-primary-500 shadow-md' 
                      : getSeverityColor(memo.severity)
                  } hover:shadow-md hover:scale-[1.02]`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        {getSeverityIcon(memo.severity)}
                        <h3 className="font-medium text-gray-900 text-sm leading-tight">
                          {memo.title}
                        </h3>
                      </div>
                      <div className="flex items-center space-x-2 text-xs text-gray-500">
                        <Calendar size={12} />
                        <span>Year {memo.year}</span>
                      </div>
                    </div>
                    {!memo.acknowledged && (
                      <div className="w-2 h-2 bg-red-500 rounded-full flex-shrink-0 mt-1"></div>
                    )}
                  </div>
                </button>
              ))}
            </div>
            
            {memos.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                <Mail size={48} className="mx-auto mb-4 text-gray-300" />
                <p className="mb-2">No memos available</p>
                <p className="text-sm">Memos will appear here as you progress through the game</p>
              </div>
            )}
          </div>
        </div>

        {/* Memo Content */}
        <div className="lg:col-span-2">
          {selectedMemo ? (
            <div className="card p-6 md:p-8 shadow-md">
              {(() => {
                const memo = memos.find(m => m.id === selectedMemo);
                if (!memo) return null;

                return (
                  <>
                    <div className="flex items-start justify-between mb-6">
                      <div>
                        <div className="flex items-center space-x-3 mb-2">
                          {getSeverityIcon(memo.severity)}
                          <h2 className="text-xl font-semibold text-gray-900">
                            {memo.title}
                          </h2>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <div className="flex items-center space-x-1">
                            <Calendar size={14} />
                            <span>Year {memo.year}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <User size={14} />
                            <span>Internal Memo</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                        memo.severity === 'critical' ? 'bg-red-100 text-red-800' :
                        memo.severity === 'warning' ? 'bg-yellow-100 text-yellow-800' :
                        memo.severity === 'info' ? 'bg-blue-100 text-blue-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {memo.severity.toUpperCase()}
                      </div>
                    </div>

                    <div className="bg-gray-50 p-6 rounded-lg border-2 border-gray-200">
                      <div className="font-mono text-sm leading-relaxed whitespace-pre-line">
                        {formatMemoContent(memo.content)}
                      </div>
                    </div>

                    <div className="mt-6 flex items-center justify-between">
                      <div className="text-sm text-gray-500">
                        Click on other memos in the inbox to read them
                      </div>
                      <button
                        onClick={() => window.print()}
                        className="btn btn-secondary text-sm"
                      >
                        Print Memo (P)
                      </button>
                    </div>
                  </>
                );
              })()}
            </div>
          ) : (
            <div className="card p-12 text-center">
              <Mail size={64} className="mx-auto mb-4 text-gray-300" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Select a memo to read
              </h3>
              <p className="text-gray-600">
                Choose a memo from the inbox to view its contents
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card p-4 mt-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-gray-900">Memo Management</h3>
            <p className="text-sm text-gray-600">
              {memos.filter(m => !m.acknowledged).length} unread memos
            </p>
          </div>
          <div className="space-x-2">
            <button 
              onClick={() => {
                // Mark all memos as acknowledged
                toast.success('All memos marked as read', { duration: 2000 });
              }}
              className="btn btn-secondary text-sm"
            >
              Mark All Read
            </button>
            <button 
              onClick={() => window.print()}
              className="btn btn-primary text-sm"
            >
              Print All Memos
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
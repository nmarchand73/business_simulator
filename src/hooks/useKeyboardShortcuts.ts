import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import toast from 'react-hot-toast';

/**
 * Keyboard shortcuts hook matching original DOS game functionality:
 * C - Consulting (contextual help/tips)
 * T - Tutorial (help screen)
 * A - Analysis (pro-forma)
 * F1 - Help
 */
export function useKeyboardShortcuts() {
  const navigate = useNavigate();
  const location = useLocation();
  const { gameState } = useGame();

  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      // Don't trigger shortcuts when typing in inputs
      const target = event.target as HTMLElement;
      if (
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable
      ) {
        return;
      }

      // Handle F1 key
      if (event.key === 'F1') {
        event.preventDefault();
        if (location.pathname.startsWith('/game')) {
          navigate('/game/help', { state: { from: location.pathname } });
        } else {
          navigate('/help');
        }
        toast.success('Help opened', { duration: 2000 });
        return;
      }

      // Only handle shortcuts when in game or help (not on startup)
      if (!location.pathname.startsWith('/game') && location.pathname !== '/help') {
        return;
      }

      // Handle other shortcuts
      switch (event.key.toLowerCase()) {
        case 'c':
          // Consulting - Show contextual tips
          event.preventDefault();
          showContextualTips();
          break;

        case 't':
          // Tutorial - Navigate to help
          event.preventDefault();
          navigate('/game/help', { state: { from: location.pathname } });
          toast.success('Tutorial opened', { duration: 2000 });
          break;

        case 'a':
          // Analysis - Navigate to pro-forma
          event.preventDefault();
          if (gameState) {
            const decisionsReady = gameState.marketing.price > 0 && gameState.marketing.advertisingBudget >= 0;
            if (decisionsReady) {
              navigate('/game/proforma');
              toast.success('Pro-Forma Analysis opened', { duration: 2000 });
            } else {
              toast.error('Please make your decisions first', { duration: 3000 });
            }
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => {
      window.removeEventListener('keydown', handleKeyPress);
    };
  }, [navigate, location, gameState]);

  const showContextualTips = () => {
    if (!gameState) {
      toast('No active game session', { duration: 2000 });
      return;
    }

    const tips: string[] = [];
    const currentPath = location.pathname;

    // Context-specific tips based on current screen
    if (currentPath.includes('decisions')) {
      tips.push('💡 Decision Tips:');
      tips.push('• Higher prices = more profit per unit, but fewer sales');
      tips.push('• More advertising = higher market awareness');
      tips.push('• Production capacity limits your sales potential');
      if (gameState.session.level >= 2) {
        tips.push('• Plant expansion increases future capacity');
      }
      if (gameState.session.level >= 3) {
        tips.push('• R&D investments enable new products');
      }
    } else if (currentPath.includes('proforma')) {
      tips.push('💡 Pro-Forma Tips:');
      tips.push('• Use this tool to preview financial impact');
      tips.push('• Adjust sales projections to see different scenarios');
      tips.push('• Review cash flow projections carefully');
      tips.push('• Compare projected vs actual results after processing');
    } else if (currentPath.includes('reports')) {
      tips.push('💡 Report Analysis Tips:');
      tips.push('• Review income statement for profitability');
      tips.push('• Check balance sheet for financial health');
      tips.push('• Monitor cash flow to avoid bankruptcy');
      tips.push('• Compare year-over-year trends');
    } else if (currentPath === '/game') {
      tips.push('💡 Main Menu Tips:');
      tips.push('• Follow the 3-step workflow: Decisions → Pro-Forma → Process');
      tips.push('• Review memos for important updates');
      tips.push('• Check journal for market information');
      tips.push('• Save your game regularly');
    } else {
      tips.push('💡 General Tips:');
      tips.push('• Press F1 for help anytime');
      tips.push('• Press T for tutorial');
      tips.push('• Press A for Pro-Forma analysis');
      tips.push('• Monitor cash flow to avoid bankruptcy');
    }

    // Show tips as toast (multi-line)
    toast(tips.join('\n'), {
      duration: 6000,
      icon: '💡',
      style: {
        whiteSpace: 'pre-line',
        maxWidth: '400px'
      }
    });
  };
}


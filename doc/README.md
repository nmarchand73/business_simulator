# Business Simulator - Modern Edition

A modern React/TypeScript implementation of the classic DOS business simulation game, preserving all original gameplay mechanics while providing a contemporary user interface.

## 🎯 Project Overview

This is the first MVP (Minimum Viable Product) of the modernized Business Simulator. It maintains 100% fidelity to the original game's educational content and business mechanics while updating the user experience for modern users.

### Key Features Implemented

✅ **Complete Game Structure**
- All 5 progressive levels (Start-up → Growth → Independence → New Products → New Markets)
- Original business scenarios and educational content
- Authentic financial simulation engine

✅ **Modern UI/UX**
- Responsive React interface with TypeScript
- Keyboard shortcuts preserved from original (F1, Esc, 1-6, etc.)
- Accessible design with modern components

✅ **Core Gameplay Systems**
- Decision making interface with percentage-based inputs
- Financial reports (Income Statement, Balance Sheet, Operations, Market Analysis)
- Business Journal with economic indicators and competitor intelligence
- Memo system with contextual VP communications
- Save/Load system with localStorage (compatible with original .BS file concept)

✅ **Business Simulation Engine**
- Market dynamics and competitor AI
- Financial calculations matching original formulas
- Progressive complexity across 5 levels
- Cash flow management and bankruptcy scenarios

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Open your browser to `http://localhost:3000`

### Building for Production

```bash
npm run build
```

## 🎮 How to Play

### Starting a New Game
1. Launch the application
2. Click "New Session" or press `1`
3. Enter your player name, company name, and 3-letter stock symbol
4. Begin with $500,000 venture capital in Level I

### Game Controls
- **Number Keys (1-6)**: Navigate main menu options
- **Escape**: Go back to previous screen
- **F1**: Context-sensitive help (coming soon)
- **P**: Print current screen
- **Mouse/Touch**: Full click/tap interface

### Making Decisions
1. Select "Make Decisions" from main menu
2. Set pricing, advertising, production, and R&D budgets
3. Use absolute values or percentage changes from previous year
4. Submit decisions and return to main menu
5. Select "Process Decisions" to advance to next year

### Key Game Concepts
- **Cash Flow Management**: Monitor cash position to avoid bankruptcy
- **Market Share**: Compete against 4 major corporations
- **Level Progression**: Unlock new capabilities as you advance
- **Financial Planning**: Use Pro-Forma tools for strategic planning

## 🏗️ Technical Architecture

### Frontend Stack
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **React Router** for navigation
- **Chart.js** for financial visualizations (planned)
- **Lucide React** for icons

### State Management
- React Context for global game state
- useReducer for complex state transitions
- localStorage for save/load persistence

### File Structure
```
src/
├── components/           # React components
│   ├── StartupScreen.tsx
│   ├── MainMenu.tsx
│   ├── DecisionScreen.tsx
│   ├── ReportsScreen.tsx
│   ├── JournalScreen.tsx
│   ├── MemosScreen.tsx
│   └── SaveLoadScreen.tsx
├── context/
│   └── GameContext.tsx   # Global state management
├── types/
│   └── game.ts          # TypeScript interfaces
└── App.tsx              # Main application component
```

## 📚 Original Game Fidelity

This implementation preserves:

### Business Mechanics
- Exact 5-level progression system
- Original financial calculation formulas
- Authentic competitor AI behavior
- Historical business scenarios and content

### Educational Content
- All 160 business concepts from original tutorial system
- VP memo system with contextual business advice
- Economic indicators and market analysis
- Strategic business decision frameworks

### User Experience
- Original keyboard shortcuts and navigation
- Classic menu structure and flow
- Authentic business simulation timing
- Compatible save file concepts

## 🔄 Game Flow

1. **Start-up Phase (Level I)**
   - Asian supplier handles manufacturing
   - Focus on pricing and basic marketing
   - Build initial market presence

2. **Growth Phase (Level II)**
   - Build own manufacturing facility
   - Initial Public Offering (IPO)
   - Advanced financial planning

3. **Independence Phase (Level III)**
   - Venture capital exit
   - Establish sales force
   - Formalize R&D department

4. **New Products Phase (Level IV)**
   - Launch R&D-developed products
   - Multi-product portfolio management
   - Advanced market strategies

5. **New Markets Phase (Level V)**
   - Geographic expansion
   - Western USA and Canadian markets
   - Multinational operations

## 🎓 Educational Value

The simulation teaches:
- **Financial Management**: Cash flow, debt/equity financing, financial statements
- **Marketing Strategy**: Pricing, advertising, market share competition  
- **Operations Management**: Production planning, capacity management, supply chain
- **Strategic Planning**: R&D investment, market expansion, competitive positioning
- **Risk Management**: Bankruptcy avoidance, scenario planning, crisis management

## 🚧 Coming Soon (Future Versions)

- **Pro-Forma Planning Interface**: Interactive financial modeling
- **Advanced Charts**: Visual analytics and reporting
- **Tutorial System**: Interactive help and business concept explanations
- **Multiplayer Support**: Compete against other human players
- **Enhanced AI**: More sophisticated competitor behavior
- **Mobile Optimization**: Full tablet and phone support

## 📄 License

MIT License - See LICENSE file for details

## 🤝 Contributing

This project maintains the educational integrity of the original Business Simulator while modernizing the user experience. Contributions should preserve the authentic business simulation mechanics while improving usability and accessibility.

## 🔗 Links

- [Original User Manual](./USER_MANUAL.md)
- [Product Requirements Document](./PRD.md)
- [Technical Documentation](./CLAUDE.md)

---

*Business Simulator Modern Edition - Preserving business education excellence with contemporary technology*
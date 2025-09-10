# Product Requirements Document (PRD)
## Business Simulator - Modern UI Modernization

### Document Information
- **Version**: 1.0
- **Date**: 2025-09-10
- **Product**: Business Simulator Modern UI
- **Project Type**: Legacy Software Modernization

---

## 1. Executive Summary

### 1.1 Project Overview
Modernize the user interface of the classic DOS-based Business Simulator while preserving 100% of the original game content, mechanics, and educational value. The project will transform the 1990s text-based interface into a modern web application without altering any gameplay elements.

### 1.2 Key Objectives
- Preserve all original game mechanics and educational content
- Create modern, accessible user interface
- Maintain compatibility with original save files (.BS format)
- Ensure cross-platform compatibility (Windows, macOS, Linux, Web)
- Preserve all keyboard shortcuts and power-user features

---

## 2. Product Vision & Goals

### 2.1 Vision Statement
Transform a vintage business education simulation into a modern, accessible platform that preserves the complete educational experience while providing contemporary usability.

### 2.2 Success Metrics
- 100% functional parity with original DOS version
- Modern UI/UX standards compliance
- Cross-platform deployment capability
- Backward compatibility with existing save files
- Accessibility compliance (WCAG 2.1 AA)

---

## 3. User Requirements

### 3.1 Target Users
- **Primary**: Business school students and educators
- **Secondary**: Corporate training professionals
- **Tertiary**: Nostalgic users of the original simulation

### 3.2 User Stories

#### Business Student
- As a business student, I want to access the simulation from any modern device so I can complete assignments anywhere
- As a business student, I want visual charts and graphs so I can better understand financial performance
- As a business student, I want modern forms so I can input decisions more efficiently

#### Educator
- As an educator, I want to export reports as PDFs so I can review student progress
- As an educator, I want the same educational content so my curriculum remains valid
- As an educator, I want students to access help content easily so they can learn business concepts

#### Corporate Trainer
- As a corporate trainer, I want employees to use familiar modern interfaces so adoption is higher
- As a corporate trainer, I want all original scenarios preserved so training value is maintained

---

## 4. Functional Requirements

### 4.1 Core Game Systems

#### 4.1.1 Five-Level Progression System
**Requirement**: Preserve exact progression through all five levels
- Level I: Start-Up Phase (Venture capital, Asian supplier)
- Level II: Growth Phase (IPO, factory construction)
- Level III: Independence Phase (Venture capital exit, sales force)
- Level IV: New Products Phase (R&D completion, product launches)
- Level V: New Markets Phase (Geographic expansion)

**Acceptance Criteria**:
- All level transitions occur at identical triggers as original
- All decision options appear at correct levels
- All business scenarios maintain original timing and content

#### 4.1.2 Decision Making System
**Requirement**: Maintain all original decision categories and inputs
- Pricing decisions with competitor analysis
- Marketing/advertising budget allocation
- Operations (production, inventory, plant capacity)
- Finance (cash management, debt, equity)
- R&D budgets and project allocation

**Acceptance Criteria**:
- All decision screens accessible via modern forms
- Percentage-based input system preserved (% character functionality)
- Input validation matches original constraints
- Cursor navigation available via arrow keys/tab

#### 4.1.3 Financial Simulation Engine
**Requirement**: Preserve all calculations and financial modeling
- Pro-Forma Planning (3-screen system)
- Cash flow calculations
- Bankruptcy detection and warnings
- Debt/equity financing rules
- Market response algorithms

**Acceptance Criteria**:
- All financial calculations produce identical results to original
- Pro-Forma updates in real-time as in original
- Bankruptcy scenarios trigger at same thresholds
- All economic factors (interest rates, inflation) function identically

### 4.2 User Interface Modernization

#### 4.2.1 Main Navigation
**Requirement**: Convert DOS menu to modern interface
- Main Menu with 6 primary options preserved
- Modern card-based or button layout
- Keyboard shortcuts maintained
- Visual hierarchy and modern design principles

**Acceptance Criteria**:
- All 6 menu options (Make Decisions, Process Decisions, Annual Report, Journal, Memos, Load/Save/Retire) accessible
- ESC key returns to main menu as in original
- Number keys (1-6) access menu items as shortcuts
- Modern icons enhance but don't replace text labels

#### 4.2.2 Decision Entry Interface
**Requirement**: Modernize decision input screens
- Form-based interface replacing cursor navigation
- Dropdown menus, sliders, and input fields
- Real-time validation and feedback
- Preserve percentage-based year-over-year inputs

**Acceptance Criteria**:
- All decision variables accessible via modern form controls
- Percentage input system (%) functions identically
- Input validation prevents invalid entries
- Previous year's decisions shown for reference
- Enter key and cursor keys function as in original

#### 4.2.3 Reports and Analytics
**Requirement**: Transform text reports to visual dashboards
- Annual Report sections converted to modern layouts
- Interactive charts for financial data
- Responsive design for different screen sizes
- Print/export functionality preserved

**Acceptance Criteria**:
- All report sections accessible via navigation
- Financial data displayed in charts (Chart.js/D3.js)
- P key exports reports as PDF (replacing printer output)
- Arrow keys navigate between report sections
- All original data points and calculations visible

#### 4.2.4 Pro-Forma Planning Interface
**Requirement**: Modernize 3-screen pro-forma system
- Sales Projections screen with modern input fields
- Pro-Forma Income Statement with visual formatting
- Pro-Forma Balance Sheet with modern layout
- Real-time updates when projections change

**Acceptance Criteria**:
- All three screens accessible via tabs or navigation
- Sales projections update income statement and balance sheet instantly
- "WHAT IF" analysis functionality preserved
- All warnings about projection accuracy maintained

#### 4.2.5 Tutorial and Help System
**Requirement**: Modernize context-sensitive help
- Convert F1 help to modern modal/tooltip system
- Preserve all 160+ business concept explanations
- Search functionality for tutorial content
- Context-sensitive help based on current screen

**Acceptance Criteria**:
- F1 key opens help for current context
- All tutorial content from TMASTER.DEX accessible
- Search function finds relevant business concepts
- Tutorial navigation with previous/next functionality
- Consulting, Tutorial, Analysis modes preserved

#### 4.2.6 Communication Systems
**Requirement**: Modernize memo and journal systems
- Memo inbox with notification system
- Business journal as modern news feed
- Preserve all original content and timing
- Export functionality for all communications

**Acceptance Criteria**:
- All 20 memo types trigger at correct times
- Memo content identical to original (including "loan shark" scenarios)
- Business journal sections accessible via modern navigation
- All economic and industry information preserved

### 4.3 Save/Load System
**Requirement**: Maintain full compatibility with original save system
- .BS file format compatibility
- 8-character filename limitation preserved
- Save/load functionality identical to original
- Session management for multiple saved games

**Acceptance Criteria**:
- Original .BS files can be loaded in modern version
- New saves compatible with original DOS version
- Save/delete/rename functionality preserved
- File naming conventions maintained (8 chars + special characters)

### 4.4 Multiplayer Support
**Requirement**: Preserve 2-player functionality
- Two-player sessions with company separation
- "Closed session" privacy options
- Player identification and stock symbols
- Turn-based decision processing

**Acceptance Criteria**:
- Two players can create companies in single session
- Company reports hidden between players in closed sessions
- Player names and company names up to 20 characters
- Three-character stock symbols preserved

---

## 5. Technical Requirements

### 5.1 Technology Stack

#### Frontend
- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS for modern UI components
- **Charts**: Chart.js for financial visualizations
- **Build**: Vite for fast development and building

#### Backend
- **Runtime**: Node.js with Express framework
- **Database**: SQLite for save/load functionality
- **File System**: Maintain .BS file format compatibility
- **API**: RESTful API wrapping original game logic

#### Deployment
- **Desktop**: Electron for native desktop application
- **Web**: Progressive Web App (PWA) for browser access
- **Mobile**: Responsive web design for tablet/mobile

### 5.2 Architecture Requirements

#### Game Logic Preservation
- Extract business logic from original .OVL files
- Create API layer that mirrors original function calls
- Preserve all random number generation algorithms
- Maintain identical calculation formulas

#### Data Migration
- Parse original overlay files for game rules
- Extract tutorial content from TUTCON files
- Preserve all memo and help text
- Maintain original scenario data

#### Performance Requirements
- Load time under 3 seconds for initial app launch
- Decision processing under 1 second (match original speed)
- Report generation under 2 seconds
- Smooth animations and transitions (60fps)

---

## 6. Non-Functional Requirements

### 6.1 Usability
- Modern UI/UX best practices
- Keyboard navigation fully preserved
- Touch-friendly controls for tablet use
- Accessibility compliance (WCAG 2.1 AA)
- Color contrast ratios meet accessibility standards

### 6.2 Compatibility
- Windows 10/11 (Electron app)
- macOS 10.15+ (Electron app)
- Linux (AppImage/snap distribution)
- Modern web browsers (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+)
- Tablet devices (iPad, Android tablets)

### 6.3 Performance
- Memory usage under 500MB
- Disk space under 200MB installed
- Offline functionality for all core features
- Save file sizes identical to original (~9KB per .BS file)

### 6.4 Security
- No network requirements for core functionality
- Local save file encryption option
- No user data collection
- Offline-first architecture

---

## 7. Constraints & Assumptions

### 7.1 Project Constraints
- **No Gameplay Changes**: Zero modifications to game mechanics
- **Content Preservation**: All original text and scenarios maintained
- **Educational Value**: Must preserve complete learning objectives
- **Timeline**: 4-month development window
- **Budget**: Self-funded project, minimize external dependencies

### 7.2 Technical Constraints
- Must run on systems without DOS emulation
- Cannot require internet connection for core features
- Must preserve exact save file format for backward compatibility
- Original game logic must remain mathematically identical

### 7.3 Assumptions
- Users have basic computer literacy
- Modern hardware sufficient for web browser/Electron app
- Original game documentation available for reference
- No copyright restrictions on modernization effort

---

## 8. User Experience Requirements

### 8.1 Visual Design
- Clean, modern interface following Material Design or similar principles
- Dark/light theme options
- Consistent color scheme throughout application
- Professional appearance suitable for educational environment

### 8.2 Navigation
- Intuitive navigation matching modern software patterns
- Breadcrumb navigation for complex screens
- Quick access to frequently used features
- Help always accessible via F1 or help button

### 8.3 Accessibility
- Screen reader compatibility
- Keyboard-only navigation possible
- High contrast mode available
- Scalable font sizes
- Color-blind friendly palette

---

## 9. Testing Requirements

### 9.1 Functional Testing
- All original game scenarios must pass validation
- Financial calculations verified against original results
- Save/load functionality tested with original files
- Cross-platform compatibility verified

### 9.2 Usability Testing
- User testing with business students
- Educator feedback on educational value preservation
- Accessibility testing with assistive technologies
- Performance testing on minimum system requirements

### 9.3 Compatibility Testing
- Original .BS files load correctly
- New saves work in original DOS version
- All platforms render identically
- Keyboard shortcuts function across all platforms

---

## 10. Success Criteria

### 10.1 Launch Criteria
- 100% functional parity with original DOS version
- All educational content preserved and accessible
- Modern UI passes usability testing
- Cross-platform deployment successful
- Documentation complete for users and educators

### 10.2 Post-Launch Metrics
- User adoption by educational institutions
- Positive feedback on usability improvements
- Zero reported gameplay/calculation discrepancies
- Successful completion of all five simulation levels
- Educator approval for curriculum integration

---

## 11. Timeline & Milestones

### Phase 1: Foundation (Month 1)
- Extract and analyze original game logic
- Set up development environment and build pipeline
- Create basic UI framework and navigation
- Implement save/load compatibility layer

### Phase 2: Core Gameplay (Month 2)
- Implement decision entry interfaces
- Build simulation processing engine
- Create basic reporting system
- Test financial calculation accuracy

### Phase 3: Advanced Features (Month 3)
- Complete Pro-Forma planning interface
- Implement tutorial and help systems
- Build memo and journal interfaces
- Add charts and visualizations

### Phase 4: Polish & Launch (Month 4)
- Cross-platform testing and optimization
- Documentation and user guides
- Final usability testing and bug fixes
- Deployment and distribution setup

---

## 12. Risk Assessment

### 12.1 Technical Risks
- **High**: Complexity of extracting original game logic from binary files
- **Medium**: Maintaining mathematical precision in calculations
- **Low**: Modern UI framework implementation

### 12.2 Project Risks
- **Medium**: Timeline constraints for complete feature parity
- **Low**: User acceptance of modernized interface
- **Low**: Cross-platform compatibility issues

### 12.3 Mitigation Strategies
- Allocate extra time for reverse engineering original algorithms
- Implement comprehensive automated testing for calculations
- Regular user feedback throughout development process
- Parallel development for multiple platforms

---

## Appendix A: Original Game Reference

### File Structure Analysis
- **BS.EXE**: Main executable (54KB)
- **BS.OVL**: Primary game logic (265KB)
- **BSDATA.OVL**: Data processing routines (40KB)
- **BSDISK.OVL**: File I/O operations (23KB)
- **BSGRAPH.OVL**: Graphics and display (26KB)
- **TUTCON/**: Tutorial and educational content (118KB)
- **HELP/**: Context-sensitive help files (17 files)
- **MEMO/**: Business scenario memos (18 files)

### Educational Content Inventory
- 160 business concepts indexed in TMASTER.DEX
- 5-level progressive difficulty system
- Complete financial modeling and analysis tools
- Strategic business decision simulation
- Market competition and economic factor modeling
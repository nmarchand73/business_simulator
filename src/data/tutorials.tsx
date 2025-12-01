import { Step } from 'react-joyride';
import React from 'react';

export interface Tutorial {
  id: string;
  name: string;
  description: string;
  steps: Step[];
  category: 'onboarding' | 'feature' | 'advanced';
  path?: string; // Optional path to navigate to before starting tutorial
}

// Helper component for formatted tutorial content
const TutorialContent: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="tutorial-content">
    <h3 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '12px', color: '#111827' }}>{title}</h3>
    <div style={{ fontSize: '14px', lineHeight: '1.6', color: '#374151' }}>
      {children}
    </div>
  </div>
);

export const ONBOARDING_TUTORIAL: Tutorial = {
  id: 'onboarding',
  name: 'Welcome to Business Simulator',
  description: 'Learn the essential workflow to play Business Simulator',
  category: 'onboarding',
  steps: [
    {
      target: 'body',
      content: (
        <TutorialContent title="Welcome to Business Simulator!">
          <p style={{ marginBottom: '12px' }}>You're the CEO of a startup company. Your goal: grow your business through strategic decisions.</p>
          <p style={{ marginBottom: '8px', fontWeight: 500, color: '#4F46E5' }}>The Core Workflow:</p>
          <ol style={{ marginLeft: '20px', marginBottom: '12px', paddingLeft: '0' }}>
            <li style={{ marginBottom: '8px' }}><strong>Make Decisions</strong> - Set price, advertising, and production</li>
            <li style={{ marginBottom: '8px' }}><strong>Process Year</strong> - Execute your strategy</li>
            <li style={{ marginBottom: '8px' }}><strong>Review Results</strong> - Analyze performance and repeat</li>
          </ol>
          <p style={{ fontWeight: 500, marginTop: '12px' }}>Let's walk through this essential path!</p>
        </TutorialContent>
      ),
      placement: 'center',
      disableBeacon: true,
    },
    {
      target: '[data-tutorial="decisions-button"]',
      content: (
        <TutorialContent title="Step 1: Make Your Decisions">
          <p style={{ marginBottom: '12px' }}>Click here to set your business strategy for the upcoming year.</p>
          <p style={{ marginBottom: '8px', fontWeight: 500 }}>You'll set three key decisions:</p>
          <ul style={{ marginLeft: '20px', marginBottom: '12px', paddingLeft: '0' }}>
            <li style={{ marginBottom: '6px' }}><strong>Price</strong> - How much to charge per unit</li>
            <li style={{ marginBottom: '6px' }}><strong>Advertising</strong> - Marketing budget to grow sales</li>
            <li style={{ marginBottom: '6px' }}><strong>Production</strong> - How many units to manufacture</li>
          </ul>
          <div style={{ background: '#EFF6FF', padding: '10px', borderRadius: '6px', marginTop: '12px' }}>
            <p style={{ fontSize: '13px', margin: 0, color: '#1E40AF' }}>
              💡 <strong>Pro Tip:</strong> You can enter values directly or use percentage mode for incremental changes. 
              The screen shows real-time feedback on how your changes compare to last year!
            </p>
          </div>
        </TutorialContent>
      ),
      placement: 'bottom',
    },
    {
      target: '[data-tutorial="process-button"]',
      content: (
        <TutorialContent title="Step 2: Process the Year">
          <p style={{ marginBottom: '12px' }}>Once your decisions are saved, click here to execute your strategy.</p>
          <p style={{ marginBottom: '8px' }}>This will:</p>
          <ul style={{ marginLeft: '20px', marginBottom: '12px', paddingLeft: '0' }}>
            <li style={{ marginBottom: '6px' }}>Calculate market results based on your decisions</li>
            <li style={{ marginBottom: '6px' }}>Show how competitors responded</li>
            <li style={{ marginBottom: '6px' }}>Generate your financial results</li>
            <li style={{ marginBottom: '6px' }}>Advance you to the next year</li>
          </ul>
          <p style={{ fontSize: '13px', marginTop: '12px', fontWeight: 500 }}>
            This is the core action - you'll do this every year!
          </p>
        </TutorialContent>
      ),
      placement: 'bottom',
    },
    {
      target: '[data-tutorial="reports-button"]',
      content: (
        <TutorialContent title="Step 3: Review Your Results">
          <p style={{ marginBottom: '12px' }}>After processing, check your Annual Report to see how you performed.</p>
          <p style={{ marginBottom: '8px', fontWeight: 500 }}>You'll find comprehensive insights:</p>
          <ul style={{ marginLeft: '20px', marginBottom: '12px', paddingLeft: '0' }}>
            <li style={{ marginBottom: '6px' }}><strong>Financial Dashboard</strong> - Interactive charts and key metrics</li>
            <li style={{ marginBottom: '6px' }}><strong>Income Statement</strong> - Did you make a profit? (with explanations)</li>
            <li style={{ marginBottom: '6px' }}><strong>Balance Sheet</strong> - Your financial position (with balance equation)</li>
            <li style={{ marginBottom: '6px' }}><strong>Market Analysis</strong> - Competitive position and trends</li>
          </ul>
          <div style={{ background: '#F0FDF4', padding: '10px', borderRadius: '6px', marginTop: '12px' }}>
            <p style={{ fontSize: '13px', margin: 0, color: '#166534' }}>
              ✅ <strong>Learning Loop:</strong> Use this information to identify what worked, what didn't, 
              and make better decisions next year!
            </p>
          </div>
        </TutorialContent>
      ),
      placement: 'bottom',
    },
    {
      target: 'body',
      content: (
        <TutorialContent title="You're Ready to Play!">
          <p style={{ marginBottom: '12px', fontWeight: 500, color: '#4F46E5' }}>Remember the workflow:</p>
          <div style={{ 
            background: '#F3F4F6', 
            padding: '12px', 
            borderRadius: '6px', 
            marginBottom: '12px',
            fontSize: '14px',
            fontWeight: 500
          }}>
            Make Decisions → Process Year → Review Results → Repeat
          </div>
          <p style={{ marginBottom: '8px' }}>Additional features you can explore:</p>
          <ul style={{ marginLeft: '20px', marginBottom: '12px', paddingLeft: '0', fontSize: '13px' }}>
            <li style={{ marginBottom: '4px' }}>Pro-Forma Analysis - Test scenarios before committing</li>
            <li style={{ marginBottom: '4px' }}>Business Journal - Market news and trends</li>
            <li style={{ marginBottom: '4px' }}>Executive Memos - Strategic advice from your team</li>
          </ul>
          <p style={{ fontSize: '13px', marginTop: '12px', marginBottom: '8px' }}>
            Press <strong>T</strong> for help anytime, or <strong>F1</strong> for context tips.
          </p>
          <p style={{ fontWeight: 600, marginTop: '12px', color: '#4F46E5', fontSize: '15px' }}>Good luck building your business empire! 🚀</p>
        </TutorialContent>
      ),
      placement: 'center',
    },
  ],
};

export const DECISIONS_TUTORIAL: Tutorial = {
  id: 'decisions-guide',
  name: 'Decision Making Guide',
  description: 'Learn how to make effective business decisions',
  category: 'feature',
  path: '/game/decisions',
  steps: [
    {
      target: '[data-tutorial="price-input"]',
      content: (
        <TutorialContent title="Pricing Strategy">
          <p style={{ marginBottom: '12px' }}>Setting the right price is crucial for your business success:</p>
          <ul style={{ marginLeft: '20px', marginBottom: '12px', paddingLeft: '0' }}>
            <li style={{ marginBottom: '6px' }}><strong>Higher prices</strong> = More profit per unit, but fewer sales</li>
            <li style={{ marginBottom: '6px' }}><strong>Lower prices</strong> = More market share, but lower profit margins</li>
            <li style={{ marginBottom: '6px' }}>Watch competitor pricing in the Market Analysis reports</li>
            <li style={{ marginBottom: '6px' }}>Consider market demand elasticity</li>
          </ul>
          <div style={{ background: '#EFF6FF', padding: '10px', borderRadius: '6px', marginTop: '12px' }}>
            <p style={{ fontSize: '13px', margin: 0, color: '#1E40AF' }}>
              💡 <strong>Tip:</strong> Use Pro-Forma to test different price points before committing! 
              Check the "Current vs New" display below to see the impact of your changes.
            </p>
          </div>
        </TutorialContent>
      ),
      placement: 'right',
    },
    {
      target: '[data-tutorial="advertising-input"]',
      content: (
        <TutorialContent title="Advertising Budget">
          <p style={{ marginBottom: '12px' }}>Advertising directly affects market awareness and sales volume:</p>
          <ul style={{ marginLeft: '20px', marginBottom: '12px', paddingLeft: '0' }}>
            <li style={{ marginBottom: '6px' }}><strong>Higher budgets</strong> = More brand awareness and market share growth</li>
            <li style={{ marginBottom: '6px' }}>Essential for competing against established players</li>
            <li style={{ marginBottom: '6px' }}>Balance with cash flow - don't overspend</li>
            <li style={{ marginBottom: '6px' }}>Diminishing returns at very high levels</li>
          </ul>
          <div style={{ background: '#F0FDF4', padding: '10px', borderRadius: '6px', marginTop: '12px' }}>
            <p style={{ fontSize: '13px', margin: 0, color: '#166534' }}>
              ✅ <strong>Guideline:</strong> Aim for 10-20% of projected revenue for steady growth.
            </p>
          </div>
        </TutorialContent>
      ),
      placement: 'right',
    },
    {
      target: '[data-tutorial="production-input"]',
      content: (
        <TutorialContent title="Production Planning">
          <p style={{ marginBottom: '12px' }}>Production decisions impact inventory costs and sales capacity:</p>
          <ul style={{ marginLeft: '20px', marginBottom: '12px', paddingLeft: '0' }}>
            <li style={{ marginBottom: '6px' }}>Match production to expected demand (use Pro-Forma sales projections)</li>
            <li style={{ marginBottom: '6px' }}>Consider manufacturing capacity constraints</li>
            <li style={{ marginBottom: '6px' }}><strong>Excess inventory</strong> = Storage costs and wasted capital</li>
            <li style={{ marginBottom: '6px' }}><strong>Stockouts</strong> = Lost sales and customer dissatisfaction</li>
          </ul>
          <div style={{ background: '#FEF3C7', padding: '10px', borderRadius: '6px', marginTop: '12px' }}>
            <p style={{ fontSize: '13px', margin: 0, color: '#92400E' }}>
              ⚠️ <strong>Warning:</strong> Production too high wastes money, too low loses sales. 
              Use the percentage mode to make incremental adjustments!
            </p>
          </div>
        </TutorialContent>
      ),
      placement: 'right',
    },
    {
      target: 'body',
      content: (
        <TutorialContent title="Input Methods">
          <p style={{ marginBottom: '12px' }}>You have two ways to enter values:</p>
          <ul style={{ marginLeft: '20px', marginBottom: '12px', paddingLeft: '0' }}>
            <li style={{ marginBottom: '8px' }}>
              <strong>Direct Value:</strong> Enter the exact amount (e.g., $1,500 for price)
            </li>
            <li style={{ marginBottom: '8px' }}>
              <strong>Percentage Mode:</strong> Check the "%" box to enter percentage changes 
              (e.g., +10 for 10% increase, -5 for 5% decrease)
            </li>
          </ul>
          <div style={{ background: '#F3F4F6', padding: '12px', borderRadius: '6px', marginTop: '12px' }}>
            <p style={{ fontSize: '13px', margin: 0, fontWeight: 500 }}>
              📊 The "Current vs New" display shows you exactly how your changes affect each decision. 
              Watch for the green (increase) or red (decrease) indicators!
            </p>
          </div>
        </TutorialContent>
      ),
      placement: 'center',
    },
  ],
};

export const PROFORMA_TUTORIAL: Tutorial = {
  id: 'proforma-guide',
  name: 'Pro-Forma Planning Guide',
  description: 'Master the Pro-Forma planning tool',
  category: 'feature',
  path: '/game/proforma',
  steps: [
    {
      target: '[data-tutorial="sales-projection"]',
      content: (
        <TutorialContent title="Sales Projections">
          <p style={{ marginBottom: '12px' }}>Start with realistic sales forecasts based on:</p>
          <ul style={{ marginLeft: '20px', marginBottom: '12px', paddingLeft: '0' }}>
            <li style={{ marginBottom: '6px' }}><strong>Current market share</strong> - Your existing position</li>
            <li style={{ marginBottom: '6px' }}><strong>Advertising impact</strong> - How marketing affects awareness</li>
            <li style={{ marginBottom: '6px' }}><strong>Price changes</strong> - Higher prices typically mean fewer sales</li>
            <li style={{ marginBottom: '6px' }}><strong>Market growth</strong> - Overall industry trends</li>
          </ul>
          <div style={{ background: '#FEF3C7', padding: '10px', borderRadius: '6px', marginTop: '12px', borderLeft: '4px solid #F59E0B' }}>
            <p style={{ fontSize: '13px', margin: 0, color: '#92400E', fontWeight: 500 }}>
              ⚠️ <strong>Important:</strong> Projections are estimates only! Actual results may be better or worse 
              due to competitor reactions, market events, and other uncertainties.
            </p>
          </div>
        </TutorialContent>
      ),
      placement: 'right',
    },
    {
      target: '[data-tutorial="test-decisions"]',
      content: (
        <TutorialContent title="Test Decisions">
          <p style={{ marginBottom: '12px' }}>Experiment with different values to see their financial impact:</p>
          <ul style={{ marginLeft: '20px', marginBottom: '12px', paddingLeft: '0' }}>
            <li style={{ marginBottom: '6px' }}><strong>Price changes</strong> - See how pricing affects revenue</li>
            <li style={{ marginBottom: '6px' }}><strong>Advertising adjustments</strong> - Test marketing spend effectiveness</li>
            <li style={{ marginBottom: '6px' }}><strong>R&D modifications</strong> - Evaluate product development investments</li>
          </ul>
          <div style={{ background: '#EFF6FF', padding: '10px', borderRadius: '6px', marginTop: '12px' }}>
            <p style={{ fontSize: '13px', margin: 0, color: '#1E40AF' }}>
              💡 <strong>Real-time Updates:</strong> All changes instantly update the Pro-Forma Income Statement 
              and Balance Sheet. Switch between tabs to see the full impact!
            </p>
          </div>
        </TutorialContent>
      ),
      placement: 'right',
    },
    {
      target: '[data-tutorial="use-values-button"]',
      content: (
        <TutorialContent title="Apply Your Test Values">
          <p style={{ marginBottom: '12px' }}>Found a strategy you like? Click "Use These Values":</p>
          <ul style={{ marginLeft: '20px', marginBottom: '12px', paddingLeft: '0' }}>
            <li style={{ marginBottom: '6px' }}><strong>Copies</strong> all test decisions to your actual game decisions</li>
            <li style={{ marginBottom: '6px' }}><strong>Navigates</strong> you to the Decisions screen automatically</li>
            <li style={{ marginBottom: '6px' }}><strong>Review & adjust</strong> - You can still modify values before saving</li>
          </ul>
          <div style={{ background: '#F0FDF4', padding: '10px', borderRadius: '6px', marginTop: '12px' }}>
            <p style={{ fontSize: '13px', margin: 0, color: '#166534' }}>
              ✅ <strong>Workflow Tip:</strong> This saves time by letting you test scenarios here, 
              then quickly apply the best one to your actual decisions!
            </p>
          </div>
        </TutorialContent>
      ),
      placement: 'top',
    },
  ],
};

export const REPORTS_TUTORIAL: Tutorial = {
  id: 'reports-guide',
  name: 'Understanding Reports',
  description: 'Learn to read and interpret financial reports',
  category: 'feature',
  path: '/game/reports',
  steps: [
    {
      target: '[data-tutorial="dashboard-tab"]',
      content: (
        <TutorialContent title="Financial Dashboard">
          <p style={{ marginBottom: '12px' }}>The Dashboard provides a comprehensive overview of your business performance:</p>
          <ul style={{ marginLeft: '20px', marginBottom: '12px', paddingLeft: '0' }}>
            <li style={{ marginBottom: '6px' }}><strong>Cash Position</strong> - Available funds for operations</li>
            <li style={{ marginBottom: '6px' }}><strong>Revenue</strong> - Total sales for the year</li>
            <li style={{ marginBottom: '6px' }}><strong>Market Share</strong> - Your competitive position (%)</li>
            <li style={{ marginBottom: '6px' }}><strong>Total Equity</strong> - Your company's net worth</li>
          </ul>
          <div style={{ background: '#EFF6FF', padding: '10px', borderRadius: '6px', marginTop: '12px' }}>
            <p style={{ fontSize: '13px', margin: 0, color: '#1E40AF' }}>
              📊 <strong>Visual Insights:</strong> Interactive charts show trends over time. 
              Watch for patterns to identify what's working and what needs adjustment!
            </p>
          </div>
        </TutorialContent>
      ),
      placement: 'auto',
      disableBeacon: true,
    },
    {
      target: '[data-tutorial="income-tab"]',
      content: (
        <TutorialContent title="Income Statement">
          <p style={{ marginBottom: '12px' }}>The Income Statement shows your profitability for the year:</p>
          <ul style={{ marginLeft: '20px', marginBottom: '12px', paddingLeft: '0' }}>
            <li style={{ marginBottom: '6px' }}><strong>Revenue</strong> - Total sales (units × price)</li>
            <li style={{ marginBottom: '6px' }}><strong>Cost of Goods Sold (COGS)</strong> - Manufacturing costs</li>
            <li style={{ marginBottom: '6px' }}><strong>Operating Expenses</strong> - Advertising, R&D, overhead</li>
            <li style={{ marginBottom: '6px' }}><strong>Net Income</strong> - Profit (revenue - costs) or loss</li>
          </ul>
          <div style={{ background: '#F0FDF4', padding: '10px', borderRadius: '6px', marginTop: '12px', borderLeft: '4px solid #10B981' }}>
            <p style={{ fontSize: '13px', margin: 0, color: '#166534', fontWeight: 500 }}>
              ✅ <strong>Key Goal:</strong> Positive net income is essential for growth! 
              Negative income means you're losing money and need to adjust your strategy.
            </p>
          </div>
        </TutorialContent>
      ),
      placement: 'auto',
      disableBeacon: true,
    },
    {
      target: '[data-tutorial="balance-tab"]',
      content: (
        <TutorialContent title="Balance Sheet">
          <p style={{ marginBottom: '12px' }}>The Balance Sheet shows your company's financial position:</p>
          <ul style={{ marginLeft: '20px', marginBottom: '12px', paddingLeft: '0' }}>
            <li style={{ marginBottom: '6px' }}><strong>Assets</strong> - What you own (cash, inventory, plant, equipment)</li>
            <li style={{ marginBottom: '6px' }}><strong>Liabilities</strong> - What you owe (short-term and long-term debt)</li>
            <li style={{ marginBottom: '6px' }}><strong>Equity</strong> - Owner's stake (assets - liabilities)</li>
          </ul>
          <div style={{ background: '#F3F4F6', padding: '12px', borderRadius: '6px', marginTop: '12px', border: '2px solid #9CA3AF' }}>
            <p style={{ fontSize: '13px', margin: 0, fontWeight: 600, color: '#374151' }}>
              ⚖️ <strong>Fundamental Rule:</strong> Assets = Liabilities + Equity
            </p>
            <p style={{ fontSize: '12px', margin: '4px 0 0 0', color: '#6B7280' }}>
              This equation must always balance. If it doesn't, there's an error in the accounting!
            </p>
          </div>
        </TutorialContent>
      ),
      placement: 'auto',
      disableBeacon: true,
    },
  ],
};

export const ALL_TUTORIALS: Tutorial[] = [
  ONBOARDING_TUTORIAL,
  DECISIONS_TUTORIAL,
  PROFORMA_TUTORIAL,
  REPORTS_TUTORIAL
];

import { Line, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { YearlySnapshot } from '../../types/game';
import { TrendingUp, DollarSign, BarChart3, PieChart } from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface FinancialDashboardProps {
  history: YearlySnapshot[];
  currentYear?: number;
}

export default function FinancialDashboard({ history }: FinancialDashboardProps) {
  if (!history || history.length === 0) {
    return (
      <div className="card p-8 text-center">
        <p className="text-gray-500">No historical data available yet. Process a year to see trends.</p>
      </div>
    );
  }

  const years = history.map(s => `Year ${s.year}`);
  const cash = history.map(s => s.cash);
  const totalAssets = history.map(s => s.totalAssets);
  const totalEquity = history.map(s => s.totalEquity);
  const unitsSold = history.map(s => s.unitsSold);

  // Cash Flow Chart
  const cashFlowData = {
    labels: years,
    datasets: [
      {
        label: 'Cash Position',
        data: cash,
        borderColor: 'rgb(34, 197, 94)',
        backgroundColor: 'rgba(34, 197, 94, 0.1)',
        fill: true,
        tension: 0.4,
      }
    ]
  };

  // Assets & Equity Chart
  const assetsEquityData = {
    labels: years,
    datasets: [
      {
        label: 'Total Assets',
        data: totalAssets,
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        fill: true,
        tension: 0.4,
      },
      {
        label: 'Total Equity',
        data: totalEquity,
        borderColor: 'rgb(168, 85, 247)',
        backgroundColor: 'rgba(168, 85, 247, 0.1)',
        fill: true,
        tension: 0.4,
      }
    ]
  };

  // Units Sold Chart
  const unitsSoldData = {
    labels: years,
    datasets: [
      {
        label: 'Units Sold',
        data: unitsSold,
        backgroundColor: 'rgba(251, 191, 36, 0.8)',
        borderColor: 'rgb(251, 191, 36)',
        borderWidth: 2,
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      tooltip: {
        callbacks: {
          label: function(context: any) {
            const value = context.parsed.y;
            if (context.dataset.label === 'Units Sold') {
              return `${context.dataset.label}: ${value.toLocaleString()}`;
            }
            return `${context.dataset.label}: $${value.toLocaleString()}`;
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: false,
        ticks: {
          callback: function(value: any) {
            if (typeof value === 'number' && value >= 1000000) {
              return '$' + (value / 1000000).toFixed(1) + 'M';
            } else if (typeof value === 'number' && value >= 1000) {
              return '$' + (value / 1000).toFixed(0) + 'K';
            }
            return '$' + value.toLocaleString();
          }
        }
      }
    }
  };

  const latest = history[history.length - 1];
  const previous = history.length > 1 ? history[history.length - 2] : null;

  const getChange = (current: number, previous: number | null | undefined) => {
    if (previous === null || previous === undefined) return null;
    const change = ((current - previous) / previous) * 100;
    return {
      value: change,
      isPositive: change >= 0
    };
  };

  const cashChange = getChange(latest.cash, previous?.cash);
  const revenueChange = getChange(latest.revenue, previous?.revenue);
  const marketShareChange = getChange(latest.marketShare, previous?.marketShare);
  const equityChange = getChange(latest.totalEquity, previous?.totalEquity);

  return (
    <div className="space-y-6">
      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Cash Position</p>
              <p className="text-2xl font-bold text-gray-900">
                ${latest.cash.toLocaleString()}
              </p>
            </div>
            <DollarSign className="text-green-600" size={32} />
          </div>
          {cashChange && (
            <p className={`text-sm mt-2 ${cashChange.isPositive ? 'text-green-600' : 'text-red-600'}`}>
              {cashChange.isPositive ? '↑' : '↓'} {Math.abs(cashChange.value).toFixed(1)}% from last year
            </p>
          )}
        </div>

        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Revenue</p>
              <p className="text-2xl font-bold text-gray-900">
                ${latest.revenue.toLocaleString()}
              </p>
            </div>
            <TrendingUp className="text-blue-600" size={32} />
          </div>
          {revenueChange && (
            <p className={`text-sm mt-2 ${revenueChange.isPositive ? 'text-green-600' : 'text-red-600'}`}>
              {revenueChange.isPositive ? '↑' : '↓'} {Math.abs(revenueChange.value).toFixed(1)}% from last year
            </p>
          )}
        </div>

        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Market Share</p>
              <p className="text-2xl font-bold text-gray-900">
                {latest.marketShare.toFixed(1)}%
              </p>
            </div>
            <PieChart className="text-purple-600" size={32} />
          </div>
          {marketShareChange && (
            <p className={`text-sm mt-2 ${marketShareChange.isPositive ? 'text-green-600' : 'text-red-600'}`}>
              {marketShareChange.isPositive ? '↑' : '↓'} {Math.abs(marketShareChange.value).toFixed(1)}% from last year
            </p>
          )}
        </div>

        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Equity</p>
              <p className="text-2xl font-bold text-gray-900">
                ${latest.totalEquity.toLocaleString()}
              </p>
            </div>
            <BarChart3 className="text-yellow-600" size={32} />
          </div>
          {equityChange && (
            <p className={`text-sm mt-2 ${equityChange.isPositive ? 'text-green-600' : 'text-red-600'}`}>
              {equityChange.isPositive ? '↑' : '↓'} {Math.abs(equityChange.value).toFixed(1)}% from last year
            </p>
          )}
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <h3 className="text-lg font-semibold mb-4">Cash Position Trend</h3>
          <div style={{ height: '300px' }}>
            <Line data={cashFlowData} options={{
              ...chartOptions,
              plugins: {
                ...chartOptions.plugins,
                title: {
                  display: false
                }
              }
            }} />
          </div>
        </div>

        <div className="card p-6">
          <h3 className="text-lg font-semibold mb-4">Assets & Equity</h3>
          <div style={{ height: '300px' }}>
            <Line data={assetsEquityData} options={{
              ...chartOptions,
              plugins: {
                ...chartOptions.plugins,
                title: {
                  display: false
                }
              }
            }} />
          </div>
        </div>

        <div className="card p-6 lg:col-span-2">
          <h3 className="text-lg font-semibold mb-4">Units Sold Over Time</h3>
          <div style={{ height: '300px' }}>
            <Bar data={unitsSoldData} options={{
              ...chartOptions,
              plugins: {
                ...chartOptions.plugins,
                title: {
                  display: false
                }
              }
            }} />
          </div>
        </div>
      </div>
    </div>
  );
}


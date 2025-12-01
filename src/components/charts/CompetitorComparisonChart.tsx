import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { GameState } from '../../types/game';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

interface CompetitorComparisonChartProps {
  gameState: GameState;
}

export default function CompetitorComparisonChart({ gameState }: CompetitorComparisonChartProps) {
  const allPlayers = [
    {
      name: gameState.session.companyName,
      price: gameState.marketing.price,
      marketShare: gameState.marketing.marketShare,
      unitsSold: gameState.marketing.unitsSold,
      color: 'rgb(59, 130, 246)'
    },
    ...gameState.competitors.map((comp, index) => ({
      name: comp.name,
      price: comp.price,
      marketShare: comp.marketShare,
      unitsSold: 0, // Competitor units sold not tracked
      color: [
        'rgb(239, 68, 68)',
        'rgb(34, 197, 94)',
        'rgb(251, 191, 36)',
        'rgb(168, 85, 247)'
      ][index % 4]
    }))
  ];

  const priceData = {
    labels: allPlayers.map(p => p.name),
    datasets: [
      {
        label: 'Price per Unit',
        data: allPlayers.map(p => p.price),
        backgroundColor: allPlayers.map(p => p.color),
        borderColor: allPlayers.map(p => p.color),
        borderWidth: 2,
      }
    ]
  };

  const marketShareData = {
    labels: allPlayers.map(p => p.name),
    datasets: [
      {
        label: 'Market Share (%)',
        data: allPlayers.map(p => p.marketShare),
        backgroundColor: allPlayers.map(p => p.color),
        borderColor: allPlayers.map(p => p.color),
        borderWidth: 2,
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: function(context: any) {
            if (context.dataset.label === 'Price per Unit') {
              return `$${context.parsed.y.toLocaleString()}`;
            } else {
              return `${context.parsed.y.toFixed(1)}%`;
            }
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: function(value: any, index: number) {
            if (index === 0) return '';
            return typeof value === 'number' && value >= 1000 
              ? '$' + (value / 1000).toFixed(0) + 'K'
              : value;
          }
        }
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="card p-6">
        <h3 className="text-lg font-semibold mb-4">Price Comparison</h3>
        <div style={{ height: '300px' }}>
          <Bar data={priceData} options={{
            ...chartOptions,
            plugins: {
              ...chartOptions.plugins,
              title: {
                display: true,
                text: 'Competitor Pricing Strategy'
              }
            }
          }} />
        </div>
      </div>

      <div className="card p-6">
        <h3 className="text-lg font-semibold mb-4">Market Share Comparison</h3>
        <div style={{ height: '300px' }}>
          <Bar data={marketShareData} options={{
            ...chartOptions,
            plugins: {
              ...chartOptions.plugins,
              title: {
                display: true,
                text: 'Market Share by Competitor'
              }
            }
          }} />
        </div>
      </div>
    </div>
  );
}


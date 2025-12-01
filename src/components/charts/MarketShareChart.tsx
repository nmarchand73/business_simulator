import { Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js';
import { GameState } from '../../types/game';

ChartJS.register(ArcElement, Tooltip, Legend);

interface MarketShareChartProps {
  gameState: GameState;
}

export default function MarketShareChart({ gameState }: MarketShareChartProps) {
  const allPlayers = [
    {
      name: gameState.session.companyName,
      marketShare: gameState.marketing.marketShare,
      color: 'rgb(59, 130, 246)'
    },
    ...gameState.competitors.map((comp, index) => ({
      name: comp.name,
      marketShare: comp.marketShare,
      color: [
        'rgb(239, 68, 68)',
        'rgb(34, 197, 94)',
        'rgb(251, 191, 36)',
        'rgb(168, 85, 247)'
      ][index % 4]
    }))
  ].filter(p => p.marketShare > 0);

  const data = {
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

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'right' as const,
      },
      title: {
        display: true,
        text: 'Market Share Distribution'
      },
      tooltip: {
        callbacks: {
          label: function(context: any) {
            const label = context.label || '';
            const value = context.parsed || 0;
            return `${label}: ${value.toFixed(1)}%`;
          }
        }
      }
    }
  };

  return (
    <div className="card p-6">
      <div style={{ height: '400px' }}>
        <Doughnut data={data} options={options} />
      </div>
      <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
        {allPlayers.map((player, index) => (
          <div key={index} className="flex items-center space-x-2">
            <div 
              className="w-4 h-4 rounded" 
              style={{ backgroundColor: player.color }}
            />
            <div>
              <div className="font-medium">{player.name}</div>
              <div className="text-gray-600">{player.marketShare.toFixed(1)}%</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


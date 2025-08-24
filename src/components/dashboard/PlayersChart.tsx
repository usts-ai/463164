import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import Card from '../ui/Card';

// Register ChartJS components
ChartJS.register(ArcElement, Tooltip, Legend);

interface PlayersChartProps {
  data: {
    labels: string[];
    datasets: {
      label: string;
      data: number[];
      backgroundColor: string[];
      borderWidth: number;
    }[];
  };
}

const PlayersChart: React.FC<PlayersChartProps> = ({ data }) => {
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          padding: 20,
          font: {
            size: 12,
            family: "'Inter', sans-serif",
          },
          color: '#4B5563',
        }
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        padding: 12,
        titleFont: {
          size: 14,
          family: "'Inter', sans-serif",
        },
        bodyFont: {
          size: 13,
          family: "'Inter', sans-serif",
        },
        displayColors: true,
      },
    },
    cutout: '60%',
    animation: {
      animateScale: true,
      animateRotate: true
    }
  };

  return (
    <Card className="h-full">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-gray-900">Répartition des joueurs</h3>
        <p className="text-sm text-gray-500">Nombre de joueurs par sport</p>
      </div>
      <div className="h-64">
        <Doughnut data={data} options={options} />
      </div>
    </Card>
  );
};

export default PlayersChart;

import React from 'react';
import { Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale
} from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale);

const AssetPieChart = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-slate-500">
        <p className="text-sm font-medium">No portfolio data available</p>
      </div>
    );
  }

  const chartData = {
    labels: data.map(item => item.label),
    datasets: [
      {
        data: data.map(item => item.value),
        backgroundColor: [
          '#22c55e', // Green
          '#3b82f6', // Blue
          '#f59e0b', // Yellow
          '#a855f7', // Purple
          '#ec4899', // Pink (fallback)
        ],
        borderWidth: 1,
        borderColor: '#1c1c1c',
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'right',
        labels: {
          color: '#94a3b8', // slate-400
          font: {
            size: 11,
            family: "'Inter', sans-serif",
            weight: 'bold'
          },
          usePointStyle: true,
          padding: 20
        },
      },
      tooltip: {
        backgroundColor: '#121212',
        titleColor: '#fff',
        bodyColor: '#cbd5e1',
        borderColor: '#2a2a2a',
        borderWidth: 1,
        padding: 12,
        displayColors: true,
        callbacks: {
          label: (context) => {
            const label = context.label || '';
            const value = context.parsed || 0;
            return ` ${label}: ${value}%`;
          }
        }
      },
    },
    cutout: '60%', // Makes it look like a Donut chart
  };

  return (
    <div className="relative w-full h-[220px] md:h-[280px]">
      <Pie data={chartData} options={options} />
    </div>
  );
};

export default AssetPieChart;

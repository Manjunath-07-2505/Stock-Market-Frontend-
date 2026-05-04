import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  BarElement
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';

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

const PriceChart = ({ data = [], type = 'line', color = '#387ed1', showFill = true }) => {
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        mode: 'index',
        intersect: false,
        backgroundColor: '#fff',
        titleColor: '#64748b',
        bodyColor: '#1e293b',
        borderColor: '#e2e8f0',
        borderWidth: 1,
        padding: 12,
        boxPadding: 4,
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
          drawBorder: false,
        },
        ticks: {
          color: '#cbd5e1',
          font: { size: 10 },
        },
      },
      y: {
        grid: {
          color: '#f1f5f9',
          drawBorder: false,
        },
        ticks: {
          color: '#cbd5e1',
          font: { size: 10 },
          callback: (value) => value >= 1000 ? (value / 1000).toFixed(0) + 'k' : value
        },
      },
    },
    interaction: {
      mode: 'nearest',
      axis: 'x',
      intersect: false,
    },
  };

  const chartData = {
    labels: data.map(d => d.time),
    datasets: [
      {
        fill: showFill,
        label: 'Price',
        data: data.map(d => d.price),
        borderColor: color,
        backgroundColor: (context) => {
          if (!showFill) return 'transparent';
          const chart = context.chart;
          const { ctx, chartArea } = chart;
          if (!chartArea) return null;
          const gradient = ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
          gradient.addColorStop(0, `${color}22`);
          gradient.addColorStop(1, `${color}00`);
          return gradient;
        },
        borderWidth: 1.5,
        pointRadius: 0,
        pointHoverRadius: 4,
        pointHoverBackgroundColor: color,
        pointHoverBorderColor: '#fff',
        pointHoverBorderWidth: 2,
        tension: 0.3,
      },
    ],
  };

  return (
    <div className="w-full h-full">
      {type === 'line' ? <Line options={options} data={chartData} /> : <Bar options={options} data={chartData} />}
    </div>
  );
};

export default PriceChart;

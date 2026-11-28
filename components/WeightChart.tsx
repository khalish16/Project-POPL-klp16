'use client';

import {
  CategoryScale,
  Chart as ChartJS,
  Filler,
  LineElement,
  LinearScale,
  PointElement,
  Tooltip,
  type ChartData,
  type ChartOptions,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip);

export default function WeightChart({
  labels,
  data,
}: {
  labels: string[];
  data: number[];
}) {
  const chartData: ChartData<'line'> = {
    labels,
    datasets: [
      {
        label: 'Berat (kg)',
        data,
        borderWidth: 2.5,
        borderColor: '#191A17',
        tension: 0.4,
        fill: true,
        pointRadius: 0,
        pointHoverRadius: 5,
        pointHoverBackgroundColor: '#191A17',
        pointHoverBorderColor: '#FFFFFF',
        pointHoverBorderWidth: 3,
        backgroundColor: (context) => {
          const { chartArea, ctx } = context.chart;
          if (!chartArea) return 'rgba(191, 232, 243, 0.35)';
          const gradient = ctx.createLinearGradient(
            0,
            chartArea.top,
            0,
            chartArea.bottom
          );
          gradient.addColorStop(0, 'rgba(191, 232, 243, 0.75)');
          gradient.addColorStop(1, 'rgba(191, 232, 243, 0.04)');
          return gradient;
        },
      },
    ],
  };

  const options: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: 'index', intersect: false },
    layout: { padding: { top: 8, right: 4 } },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#191A17',
        titleColor: '#FAF9F6',
        bodyColor: '#FFF7C2',
        padding: 12,
        cornerRadius: 12,
        displayColors: false,
        titleFont: { family: 'Manrope', size: 11, weight: 700 },
        bodyFont: { family: 'Manrope', size: 13, weight: 700 },
        callbacks: {
          label: (context) => `${context.parsed.y} kg`,
        },
      },
    },
    scales: {
      x: {
        border: { display: false },
        grid: { display: false },
        ticks: {
          color: '#8B8B83',
          maxTicksLimit: 7,
          font: { family: 'Manrope', size: 11, weight: 600 },
        },
      },
      y: {
        border: { display: false },
        grid: { color: '#E9E5DC', drawTicks: false },
        ticks: {
          color: '#8B8B83',
          maxTicksLimit: 4,
          padding: 8,
          font: { family: 'Manrope', size: 11, weight: 600 },
        },
      },
    },
  };

  return (
    <div className="h-64 w-full sm:h-72">
      <Line data={chartData} options={options} />
    </div>
  );
}

import { Chart } from 'react-chartjs-2';
import type { ChartData, ChartOptions, ChartDataset } from 'chart.js';
import '../lib/chartSetup';
import './TrendChart.css';

export interface ChartSeries {
  label: string;
  data: number[];
  color: string;
  dashed?: boolean;
  fill?: boolean;
  borderWidth?: number;
  yAxisID?: string;
}

export interface ChartAxis {
  id: string;
  position?: 'left' | 'right';
  min?: number;
  max?: number;
  showGrid?: boolean;
}

interface TrendChartProps {
  type?: 'line' | 'bar';
  labels: Array<string | number>;
  series: ChartSeries[];
  height?: number;
  legend?: boolean;
  showXLabels?: boolean;
  axes?: ChartAxis[];
}

const GRID_COLOR = '#1A2925';
const TICK_COLOR = '#5C7268';
const LEGEND_COLOR = '#8CA69B';

export default function TrendChart({
  type = 'line',
  labels,
  series,
  height = 190,
  legend = true,
  showXLabels = true,
  axes,
}: TrendChartProps) {
  const datasets: ChartDataset<'line' | 'bar'>[] = series.map((s) => ({
    type,
    label: s.label,
    data: s.data,
    borderColor: s.color,
    backgroundColor: type === 'bar' ? s.color : s.fill ? `${s.color}14` : 'transparent',
    fill: type === 'line' ? Boolean(s.fill) : undefined,
    tension: type === 'line' ? 0.32 : undefined,
    pointRadius: 0,
    borderWidth: s.borderWidth ?? 2,
    borderDash: s.dashed ? [4, 3] : undefined,
    borderRadius: type === 'bar' ? 4 : undefined,
    yAxisID: s.yAxisID,
  }));

  const data: ChartData<'line' | 'bar'> = { labels, datasets };

  const scales: ChartOptions<'line' | 'bar'>['scales'] = {
    x: {
      ticks: { display: showXLabels, color: TICK_COLOR, font: { size: 10 } },
      grid: { color: GRID_COLOR },
    },
  };

  if (axes && axes.length > 0) {
    for (const axis of axes) {
      scales[axis.id] = {
        type: 'linear',
        position: axis.position ?? 'left',
        min: axis.min,
        max: axis.max,
        ticks: { color: TICK_COLOR, font: { size: 9 } },
        grid: { display: axis.showGrid ?? false, color: GRID_COLOR },
      };
    }
  } else {
    scales.y = {
      ticks: { color: TICK_COLOR, font: { size: 10 } },
      grid: { color: GRID_COLOR },
    };
  }

  const options: ChartOptions<'line' | 'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { intersect: false, mode: 'index' },
    plugins: {
      legend: {
        display: legend,
        position: 'top',
        align: 'end',
        labels: { color: LEGEND_COLOR, boxWidth: 10, font: { size: 10, family: 'IBM Plex Mono' } },
      },
    },
    scales,
  };

  return (
    <div className="trend-chart" style={{ height }}>
      <Chart type={type} data={data} options={options} />
    </div>
  );
}

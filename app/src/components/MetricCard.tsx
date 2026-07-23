import type { ReactNode } from 'react';
import type { Tone } from '../lib/types';
import './MetricCard.css';

export type MetricCardSize = 'card' | 'compact' | 'inline' | 'hero';

interface MetricCardProps {
  label: string;
  value: string;
  tone?: Tone;
  note?: string;
  size?: MetricCardSize;
  icon?: ReactNode;
}

export default function MetricCard({ label, value, tone = 'neutral', note, size = 'card', icon }: MetricCardProps) {
  return (
    <div className={`metric-card metric-card--${size}`}>
      {icon && <div className="metric-card__icon">{icon}</div>}
      <div className="metric-card__label">{label}</div>
      <div className={`metric-card__value metric-card__value--${tone}`}>{value}</div>
      {note && <div className="metric-card__note">{note}</div>}
    </div>
  );
}

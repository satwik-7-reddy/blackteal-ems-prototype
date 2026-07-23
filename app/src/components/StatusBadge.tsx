import type { Tone } from '../lib/types';
import './StatusBadge.css';

export type StatusBadgeVariant = 'dot' | 'bar' | 'pill';

interface StatusBadgeProps {
  variant: StatusBadgeVariant;
  tone: Tone;
  label?: string;
  pulse?: boolean;
}

export default function StatusBadge({ variant, tone, label, pulse }: StatusBadgeProps) {
  const className = `status-badge status-badge--${variant} status-badge--${tone}${
    pulse ? ' status-badge--pulse' : ''
  }`;

  if (variant === 'pill') {
    return <span className={className}>{label}</span>;
  }

  return <span className={className} title={label} aria-label={label} />;
}

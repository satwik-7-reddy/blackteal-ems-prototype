import type { Tone } from '../lib/types';
import StatusBadge from './StatusBadge';
import './TierStack.css';

export interface TierItem {
  name: string;
  window?: string;
  fillPercent: number;
  fillTone?: Tone;
  status: string;
  statusTone: Tone;
  active?: boolean;
}

interface TierStackProps {
  tiers: TierItem[];
  dense?: boolean;
}

export default function TierStack({ tiers, dense }: TierStackProps) {
  return (
    <div className={`tier-stack${dense ? ' tier-stack--dense' : ''}`}>
      {tiers.map((tier) => (
        <div key={tier.name} className={`tier${tier.active ? ' tier--active' : ''}`}>
          <div className="tier__label">
            <div className="tier__name">{tier.name}</div>
            {!dense && tier.window && <div className="tier__window">{tier.window}</div>}
          </div>
          <div className="tier__bar-track">
            <div
              className={`tier__bar-fill tier__bar-fill--${tier.fillTone ?? 'teal'}`}
              style={{ width: `${tier.fillPercent}%` }}
            />
          </div>
          <StatusBadge variant="pill" tone={tier.statusTone} label={tier.status} />
        </div>
      ))}
    </div>
  );
}

import { useClock } from '../lib/useClock';
import './LiveClock.css';

interface LiveClockProps {
  label: string;
}

export default function LiveClock({ label }: LiveClockProps) {
  const time = useClock();

  return (
    <div className="live-clock">
      <div className="live">
        <span className="live-dot" /> {label}
      </div>
      <div className="live-clock__time">{time}</div>
    </div>
  );
}

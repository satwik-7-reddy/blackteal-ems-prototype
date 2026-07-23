import type { AlertItem } from '../components/AlertFeed';

export interface Site {
  name: string;
  cap: string;
  status: 'ok' | 'watch' | 'alert';
}

export const sites: Site[] = [
  { name: 'Site 01 — Sacramento', cap: '12MW / 24MWh', status: 'ok' },
  { name: 'Site 02 — Modesto', cap: '8MW / 16MWh', status: 'ok' },
  { name: 'Site 03 — Fresno', cap: '20MW / 40MWh', status: 'alert' },
  { name: 'Site 04 — Holland, MI', cap: '6MW / 12MWh', status: 'ok' },
  { name: 'Site 05 — Eindhoven, NL', cap: '10MW / 20MWh', status: 'watch' },
  { name: 'Site 06 — Singapore', cap: '14MW / 28MWh', status: 'ok' },
];

export const fleetAlerts: AlertItem[] = [
  {
    id: 'cell-imbalance',
    severity: 'danger',
    title: 'Cell imbalance trending — Site 03 / Rack B',
    meta: 'Predicted threshold breach in 9–12 days',
    rightLabel: '87% conf',
  },
  {
    id: 'coolant-loop',
    severity: 'warning',
    title: 'Coolant loop efficiency drop — Site 01',
    meta: 'Schedule inspection this week',
    rightLabel: '64% conf',
  },
  {
    id: 'inverter-latency',
    severity: 'warning',
    title: 'Inverter comms latency — Site 05',
    meta: 'Below action threshold, monitoring',
    rightLabel: '58% conf',
  },
  {
    id: 'firmware-update',
    severity: 'teal',
    title: 'Firmware update available — 3 sites',
    meta: 'No action required, informational',
    rightLabel: '—',
  },
];

export const revenueHours = Array.from({ length: 24 }, (_, i) => `${i}h`);
export const revenueOptimized = [12, 11, 10, 9, 14, 22, 31, 38, 44, 41, 36, 33, 35, 42, 48, 52, 58, 55, 47, 38, 29, 22, 17, 13];
export const revenueBaseline = [10, 10, 10, 10, 12, 18, 24, 28, 30, 29, 28, 27, 27, 29, 31, 33, 34, 33, 30, 26, 20, 16, 13, 10];

export const sohMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const sohActual = [98, 97.6, 97.1, 96.8, 96.2, 95.7, 95.1, 94.6, 94.0, 93.4, 92.6, 91.2];
export const sohUnmanaged = [98, 97, 96, 94.8, 93.5, 92, 90.5, 88.8, 87, 85, 83, 81];

export function randomSparkPoints(): string {
  const pts: string[] = [];
  let y = 8;
  for (let x = 0; x <= 36; x += 6) {
    y += (Math.random() - 0.5) * 6;
    y = Math.max(2, Math.min(14, y));
    pts.push(`${x},${y.toFixed(1)}`);
  }
  return pts.join(' ');
}

export function randomThermalColor(): string {
  const r = Math.random();
  if (r > 0.93) return '#E2574C';
  if (r > 0.8) return '#E8B84B';
  if (r > 0.4) return '#4FD8B8';
  return '#2A4B41';
}

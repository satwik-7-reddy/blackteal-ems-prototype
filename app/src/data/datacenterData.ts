import type { AlertItem } from '../components/AlertFeed';
import type { TierItem } from '../components/TierStack';

export const dcSiteChips = ['Sify — DGX Rack 14', 'Provocative — Pod B', 'Livio — Rack 03'];

export function dcTiers(tier2Fill: number): TierItem[] {
  return [
    {
      name: 'Tier 1 · Electrolytic caps',
      window: '<100ms · awareness',
      fillPercent: 22,
      fillTone: 'neutral',
      status: 'Observing',
      statusTone: 'neutral',
    },
    {
      name: 'Tier 2 · Supercaps + fast Li',
      window: '100ms–10s · dispatch',
      fillPercent: tier2Fill,
      fillTone: 'teal',
      status: 'Active — Agent 03',
      statusTone: 'teal',
      active: true,
    },
    {
      name: 'Tier 3 · Rack BBU + facility BESS',
      window: '>10s · grid interface',
      fillPercent: 12,
      fillTone: 'copper',
      status: 'Standby — Agent 09/24',
      statusTone: 'neutral',
    },
  ];
}

export const dcAlerts: AlertItem[] = [
  {
    id: 'thermal-trajectory',
    severity: 'danger',
    title: 'Cell 7, Module B — thermal trajectory flagged',
    meta: 'Runaway prediction window: 7–10 min · auto trip armed',
    rightLabel: '~8 min out',
    group: 'Urgent — imminent',
  },
  {
    id: 'capacity-fade',
    severity: 'copper',
    title: 'Rack BBU capacity fade trending high',
    meta: 'EIS signature consistent with early SEI growth',
    rightLabel: '~5 wks out',
    group: 'Planning — weeks ahead',
  },
];

export const dcEconCards = [
  { label: 'Battery life extension', value: '$1,200–1,800' },
  { label: 'Downtime avoidance', value: '$1,000–2,000' },
  { label: 'Stranded capacity recovery', value: '$300–600' },
  { label: 'O&M efficiency', value: '$500–1,000' },
  { label: 'Cooling / HVAC overhead', value: '$200–500' },
];

export function buildVoltageSeries() {
  const labels = Array.from({ length: 30 }, (_, i) => i);
  const gpuLoad = labels.map((i) => 55 + 35 * Math.sin(i / 2.2) + (Math.random() * 8 - 4));
  const busVoltage = gpuLoad.map((v) => 800 - (v - 55) * 0.02 + (Math.random() * 0.6 - 0.3));
  return { labels, gpuLoad, busVoltage };
}

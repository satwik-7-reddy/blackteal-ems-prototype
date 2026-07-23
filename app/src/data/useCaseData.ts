import type { TierItem } from '../components/TierStack';

export type UseCaseView = 'household' | 'grid' | 'datacenter';

export const useCaseTabs: { view: UseCaseView; label: string; persona: string }[] = [
  { view: 'household', label: 'Household', persona: 'homeowner' },
  { view: 'grid', label: 'Grid / Utility', persona: 'asset operator' },
  { view: 'datacenter', label: 'Data Center', persona: 'facility engineer' },
];

export const useCaseIntent: Record<UseCaseView, { prefix: string; bold: string }> = {
  household: { prefix: "Battery's job here: ", bold: 'be trustworthy and quietly save money. Priority order: Safety → Health → Savings.' },
  grid: { prefix: "Battery's job here: ", bold: 'generate revenue correctly. Priority order: Revenue → Safety → Health (tied to revenue).' },
  datacenter: {
    prefix: "Battery's job here: ",
    bold: 'absorb GPU load transients, stay ready. Priority order: Readiness → Health risk → (revenue not applicable).',
  },
};

export const householdSavingsDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
export const householdSavingsData = [2.1, 3.4, 4.2, 1.8, 5.0, 6.3, 4.2];

export const gridRevenueHours = Array.from({ length: 24 }, (_, i) => `${i}h`);
export const gridRevenueActual = [12, 11, 10, 9, 14, 22, 31, 38, 44, 41, 36, 33, 35, 42, 48, 52, 58, 55, 47, 38, 29, 22, 17, 13];
export const gridRevenueOptimal = [13, 12, 11, 10, 16, 25, 34, 41, 47, 44, 39, 36, 38, 45, 51, 56, 62, 58, 50, 41, 31, 24, 18, 14];

export function dcTiersDense(tier2Fill: number): TierItem[] {
  return [
    { name: 'Tier 1 · Caps <100ms', fillPercent: 20, fillTone: 'neutral', status: 'Observing', statusTone: 'neutral' },
    { name: 'Tier 2 · Supercaps 100ms–10s', fillPercent: tier2Fill, fillTone: 'teal', status: 'Active', statusTone: 'teal', active: true },
    { name: 'Tier 3 · BBU/BESS >10s', fillPercent: 10, fillTone: 'copper', status: 'Standby', statusTone: 'neutral' },
  ];
}

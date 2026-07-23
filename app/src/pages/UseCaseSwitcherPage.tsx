import { useEffect, useState } from 'react';
import MetricCard from '../components/MetricCard';
import TierStack from '../components/TierStack';
import TrendChart from '../components/TrendChart';
import Panel from '../components/Panel';
import StatusBadge from '../components/StatusBadge';
import type { Tone } from '../lib/types';
import {
  dcTiersDense,
  gridRevenueActual,
  gridRevenueHours,
  gridRevenueOptimal,
  householdSavingsData,
  householdSavingsDays,
  useCaseIntent,
  useCaseTabs,
} from '../data/useCaseData';
import type { UseCaseView } from '../data/useCaseData';
import './UseCaseSwitcherPage.css';

function ListRow({ label, value, tag }: { label: string; value?: string; tag?: { tone: Tone; label: string } }) {
  return (
    <div className="use-case-page__list-row">
      <span className="use-case-page__list-row-label">{label}</span>
      {tag ? <StatusBadge variant="pill" tone={tag.tone} label={tag.label} /> : <span className="use-case-page__list-row-value">{value}</span>}
    </div>
  );
}

export default function UseCaseSwitcherPage() {
  const [view, setView] = useState<UseCaseView>('household');
  const [tier2Fill, setTier2Fill] = useState(65);

  useEffect(() => {
    const id = setInterval(() => setTier2Fill(40 + Math.random() * 50), 1600);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="use-case-page">
      <div className="use-case-page__header">
        <div className="brand">
          <div className="brand-mark" />
          <div className="brand-name">EMS / BESS Intelligence</div>
        </div>
        <div className="use-case-page__header-sub">Same three questions — safety, performance, health — reweighted per deployment type</div>
      </div>

      <div className="use-case-page__tabs">
        {useCaseTabs.map((tab) => (
          <div
            key={tab.view}
            className={`use-case-page__tab${view === tab.view ? ' use-case-page__tab--active' : ''}`}
            onClick={() => setView(tab.view)}
          >
            {tab.label}
            <span className="use-case-page__tab-persona">{tab.persona}</span>
          </div>
        ))}
      </div>

      <div className="use-case-page__intent-strip">
        {useCaseIntent[view].prefix}
        <b>{useCaseIntent[view].bold}</b>
      </div>

      {view === 'household' && <HouseholdView />}
      {view === 'grid' && <GridView />}
      {view === 'datacenter' && <DatacenterView tier2Fill={tier2Fill} />}
    </div>
  );
}

function HouseholdView() {
  return (
    <div className="use-case-page__stack">
      <Panel
        primary
        rankBadge="Primary"
        title="System status"
        description="Plain-language state, no raw cell data — this is what a homeowner actually needs to know."
      >
        <div className="use-case-page__big-status">
          <StatusBadge variant="dot" tone="teal" />
          <StatusText />
        </div>
      </Panel>

      <Panel rankBadge="Secondary" title="Battery health" description="Checked rarely, framed around long-term confidence, not live monitoring.">
        <div className="use-case-page__metric-row">
          <MetricCard size="inline" label="Health" value="91%" tone="teal" note="of original capacity" />
          <MetricCard size="inline" label="Expected lifespan" value="9.5 yrs" note="remaining, on current trend" />
        </div>
        <div className="use-case-page__muted-note">Next check-in: no action needed until your annual system review.</div>
      </Panel>

      <Panel rankBadge="Tertiary" title="Savings" description="The rewarding, glanceable number — not a trading dashboard.">
        <MetricCard size="hero" label="Saved today" tone="teal" value="$4.20" note="saved today by using stored solar instead of grid power" />
        <TrendChart
          height={140}
          type="bar"
          legend={false}
          labels={householdSavingsDays}
          series={[{ label: 'Savings', data: householdSavingsData, color: '#4FD8B8' }]}
        />
      </Panel>
    </div>
  );
}

function StatusText() {
  return (
    <div>
      <div className="use-case-page__status-text">All good</div>
      <div className="use-case-page__status-sub">Your system is operating normally. Nothing needs your attention.</div>
    </div>
  );
}

function GridView() {
  return (
    <div className="use-case-page__stack">
      <Panel
        primary
        rankBadge="Primary"
        title="Dispatch revenue — actual vs. optimal"
        description="The core operational question: are we capturing the value that was available today?"
      >
        <div className="use-case-page__metric-row" style={{ marginBottom: 6 }}>
          <MetricCard size="inline" label="Captured today" value="$38,400" tone="teal" />
          <MetricCard size="inline" label="Available" value="$41,200" />
          <MetricCard size="inline" label="Capture rate" value="93.2%" tone="warning" />
        </div>
        <TrendChart
          height={170}
          showXLabels={false}
          labels={gridRevenueHours}
          series={[
            { label: 'Actual', data: gridRevenueActual, color: '#4FD8B8', fill: true },
            { label: 'Optimal', data: gridRevenueOptimal, color: '#5C7268', dashed: true, borderWidth: 1.5 },
          ]}
        />
        <ListRow label="Revenue mix" value="Arbitrage 61% · Freq. regulation 27% · Capacity 12%" />
        <ListRow label="Grid contract compliance" tag={{ tone: 'teal', label: 'Meeting obligations' }} />
      </Panel>

      <Panel rankBadge="Secondary" title="Safety / status" description="Full technical detail — this audience knows what the numbers mean.">
        <div className="use-case-page__metric-row">
          <MetricCard size="inline" label="Max cell ∆V" value="4.2mV" />
          <MetricCard size="inline" label="Max module temp" value="34.1°C" />
          <MetricCard size="inline" label="SOC" value="62%" tone="teal" />
        </div>
      </Panel>

      <Panel rankBadge="Tertiary" title="Health vs. wear tradeoff" description="Explicitly tied back to the revenue panel above.">
        <div className="use-case-page__metric-row">
          <MetricCard size="inline" label="SOH" value="94.6%" />
          <MetricCard size="inline" label="Cycles this week" value="11" tone="copper" />
        </div>
        <div className="use-case-page__muted-note">This week's aggressive dispatch may accelerate wear by ~0.3% SOH — still within plan.</div>
      </Panel>
    </div>
  );
}

function DatacenterView({ tier2Fill }: { tier2Fill: number }) {
  return (
    <div className="use-case-page__stack">
      <Panel
        primary
        rankBadge="Primary"
        title="Power buffering readiness"
        description="Is the system covering GPU load swings right now, and is bus voltage staying stable?"
      >
        <div className="use-case-page__metric-row" style={{ marginBottom: 8 }}>
          <MetricCard size="inline" label="Bus voltage stability" value="±0.4%" tone="teal" />
          <MetricCard size="inline" label="Redundancy" value="3 of 3 healthy" />
        </div>
        <TierStack dense tiers={dcTiersDense(tier2Fill)} />
      </Panel>

      <Panel rankBadge="Secondary" title="Predictive risk to readiness" description="Framed around lost buffering capacity, not abstract health %.">
        <ListRow label="Module 14 — imbalance trending" tag={{ tone: 'warning', label: '−6min buffer if unresolved' }} />
        <ListRow label="Rack BBU capacity fade" tag={{ tone: 'warning', label: '~5 wks out' }} />
      </Panel>

      <Panel rankBadge="Not applicable" title="Revenue" description="This system doesn't trade — showing an arbitrage chart here would be the wrong signal.">
        <div className="use-case-page__metric-row">
          <MetricCard size="inline" label="Standby efficiency" value="98.1%" />
        </div>
        <div className="use-case-page__muted-note">No dispatch strategy to optimize — value is measured in uptime, not dollars.</div>
      </Panel>
    </div>
  );
}

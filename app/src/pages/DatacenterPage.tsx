import { useEffect, useMemo, useState } from 'react';
import MetricCard from '../components/MetricCard';
import TierStack from '../components/TierStack';
import AlertFeed from '../components/AlertFeed';
import TrendChart from '../components/TrendChart';
import Panel from '../components/Panel';
import LiveClock from '../components/LiveClock';
import { buildVoltageSeries, dcAlerts, dcEconCards, dcSiteChips, dcTiers } from '../data/datacenterData';
import './DatacenterPage.css';

export default function DatacenterPage() {
  const [activeChip, setActiveChip] = useState(0);
  const [tier2Fill, setTier2Fill] = useState(68);
  const { labels, gpuLoad, busVoltage } = useMemo(() => buildVoltageSeries(), []);

  useEffect(() => {
    const id = setInterval(() => {
      setTier2Fill(40 + Math.random() * 50);
    }, 1500);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="dc-page">
      <div className="dc-page__topbar">
        <div>
          <div className="brand">
            <div className="brand-mark" />
            <div>
              <div className="brand-name">NeuralGuard OS</div>
              <div className="brand-sub">L4 · Full-stack physical intelligence</div>
            </div>
          </div>
          <div className="dc-page__site-select">
            {dcSiteChips.map((chip, i) => (
              <div
                key={chip}
                className={`dc-page__site-chip${i === activeChip ? ' dc-page__site-chip--active' : ''}`}
                onClick={() => setActiveChip(i)}
              >
                {chip}
              </div>
            ))}
          </div>
        </div>
        <LiveClock label="edge inference · no cloud round-trip" />
      </div>

      <div className="kpi-row">
        <MetricCard label="Bus voltage stability" value="±0.4%" tone="teal" note="through last 30→100% load swing" />
        <MetricCard label="SOC accuracy" value="0.31%" note="RMSE, hybrid BiLSTM–UKF" />
        <MetricCard label="Active alerts" value="2" tone="warning" note="1 urgent · 1 planning horizon" />
        <MetricCard label="Savings MTD, this rack" value="$412" tone="copper" note="on pace for $3.2–5.9K / yr" />
      </div>

      <Panel
        title="Multi-timescale power buffering"
        subtitle="Tier 2 active"
        description="Absorbing GPU load transients so utility power stays a stable input — the grid needs a stable load, the GPU needs a dynamic one."
      >
        <TierStack tiers={dcTiers(tier2Fill)} />
      </Panel>

      <div className="dc-page__grid2">
        <Panel title="GPU load vs. DC bus voltage" subtitle="60s window">
          <TrendChart
            labels={labels}
            showXLabels={false}
            series={[
              { label: 'GPU load %', data: gpuLoad, color: '#D98F52', borderWidth: 1.5, yAxisID: 'y1' },
              { label: 'DC bus voltage (V)', data: busVoltage, color: '#4FD8B8', fill: true, yAxisID: 'y2' },
            ]}
            axes={[
              { id: 'y1', position: 'left', min: 0, max: 100 },
              { id: 'y2', position: 'right', min: 790, max: 810 },
            ]}
          />
        </Panel>

        <Panel title="Predictive alerts" subtitle="two horizons">
          <AlertFeed alerts={dcAlerts} />
        </Panel>
      </div>

      <Panel
        title="Per-rack economics"
        subtitle="annualized, this rack"
        description="DGX-Ready rack, 100–130kW IT load, rack-level lithium BBU."
      >
        <div className="dc-page__econ-grid">
          {dcEconCards.map((card) => (
            <MetricCard key={card.label} label={card.label} value={card.value} tone="teal" size="compact" />
          ))}
        </div>
        <div className="dc-page__footer-note">Source basis: BlackTeal internal model, NVIDIA DGX-Ready spec (130kW/rack)</div>
      </Panel>
    </div>
  );
}

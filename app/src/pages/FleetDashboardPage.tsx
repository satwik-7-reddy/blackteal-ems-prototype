import { useMemo, useState } from 'react';
import MetricCard from '../components/MetricCard';
import StatusBadge from '../components/StatusBadge';
import AlertFeed from '../components/AlertFeed';
import TrendChart from '../components/TrendChart';
import Panel from '../components/Panel';
import LiveClock from '../components/LiveClock';
import {
  fleetAlerts,
  randomSparkPoints,
  randomThermalColor,
  revenueBaseline,
  revenueHours,
  revenueOptimized,
  sites,
  sohActual,
  sohMonths,
  sohUnmanaged,
} from '../data/fleetData';
import './FleetDashboardPage.css';

const DOT_TONE = { ok: 'teal', watch: 'warning', alert: 'danger' } as const;

export default function FleetDashboardPage() {
  const [activeSite, setActiveSite] = useState(2);

  const sparkPoints = useMemo(() => sites.map(() => randomSparkPoints()), []);
  const thermalCells = useMemo(() => Array.from({ length: 96 }, () => randomThermalColor()), []);

  return (
    <div className="fleet-page">
      <aside className="fleet-page__sidebar">
        <div className="fleet-page__nav-label">Sites — 6 online</div>
        <div className="fleet-page__site-list">
          {sites.map((site, i) => (
            <div
              key={site.name}
              className={`fleet-page__site-row${i === activeSite ? ' fleet-page__site-row--active' : ''}`}
              onClick={() => setActiveSite(i)}
            >
              <StatusBadge variant="dot" tone={DOT_TONE[site.status]} />
              <div className="fleet-page__site-info">
                <div className="fleet-page__site-name">{site.name}</div>
                <div className="fleet-page__site-meta">{site.cap}</div>
              </div>
              <svg className="fleet-page__site-spark" viewBox="0 0 36 16">
                <polyline
                  points={sparkPoints[i]}
                  fill="none"
                  stroke={site.status === 'alert' ? '#E2574C' : '#4FD8B8'}
                  strokeWidth="1.5"
                />
              </svg>
            </div>
          ))}
        </div>
      </aside>

      <main className="fleet-page__main">
        <div className="fleet-page__topbar">
          <div>
            <h1 className="fleet-page__title">Fleet overview</h1>
            <p className="fleet-page__subtitle">All chemistries · all vendors · one control layer</p>
          </div>
          <LiveClock label="streaming telemetry" />
        </div>

        <div className="kpi-row">
          <MetricCard label="Revenue uptime" value="99.4%" tone="teal" note="↑ 0.6pt vs last 30d" />
          <MetricCard label="Fleet avg SOH" value="91.2%" note="−0.3pt / month, on target" />
          <MetricCard label="Active predictive alerts" value="3" tone="copper" note="1 high · 2 medium" />
          <MetricCard label="O&M cost avoided (MTD)" value="$42.8K" tone="teal" note="early fault catches: 5" />
        </div>

        <div className="fleet-page__grid">
          <div>
            <Panel title="Dispatch revenue — AI-optimized vs baseline" subtitle="$/MWh · 24H">
              <TrendChart
                labels={revenueHours}
                series={[
                  { label: 'AI-optimized dispatch', data: revenueOptimized, color: '#4FD8B8', fill: true },
                  { label: 'Static baseline', data: revenueBaseline, color: '#5C7268', dashed: true, borderWidth: 1.5 },
                ]}
              />
            </Panel>

            <Panel title="Module thermal map — Site 03, Rack B" subtitle="96 modules">
              <div className="fleet-page__thermal-grid">
                {thermalCells.map((color, i) => (
                  <div key={i} className="fleet-page__cell" style={{ background: color }} />
                ))}
              </div>
              <div className="fleet-page__legend">
                <span>
                  <i style={{ background: '#2A4B41' }} />
                  nominal
                </span>
                <span>
                  <i style={{ background: '#4FD8B8' }} />
                  optimal
                </span>
                <span>
                  <i style={{ background: '#E8B84B' }} />
                  elevated
                </span>
                <span>
                  <i style={{ background: '#E2574C' }} />
                  flagged
                </span>
              </div>
            </Panel>
          </div>

          <div>
            <Panel title="Predictive maintenance feed" subtitle="live">
              <AlertFeed alerts={fleetAlerts} />
            </Panel>

            <Panel title="SOH degradation vs baseline curve" subtitle="%, 12 months">
              <TrendChart
                height={150}
                labels={sohMonths}
                series={[
                  { label: 'Actual (NeuroCell managed)', data: sohActual, color: '#4FD8B8' },
                  { label: 'Unmanaged fleet avg', data: sohUnmanaged, color: '#D98F52', dashed: true, borderWidth: 1.5 },
                ]}
                axes={[{ id: 'y', min: 78, max: 100, showGrid: true }]}
              />
            </Panel>
          </div>
        </div>
      </main>
    </div>
  );
}

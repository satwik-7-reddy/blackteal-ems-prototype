# EMS / BESS Frontend Prototype

Portfolio prototypes exploring frontend architecture for battery energy storage
system (BESS) monitoring and energy management software — built while
researching BlackTeal Energy's NeuralGuard platform.

## Prototypes

| File | What it shows |
|---|---|
| `prototypes/01-fleet-dashboard.html` | Fleet-wide monitoring dashboard — multi-site overview, dispatch revenue vs. baseline, SOH degradation curve, predictive maintenance feed, thermal module heatmap |
| `prototypes/02-neuralguard-datacenter.html` | Data-center-specific view — multi-timescale power buffering stack (caps → supercaps → rack BBU/facility BESS), GPU load vs. DC bus voltage, two-horizon predictive alerts (urgent vs. planning), per-rack economics |
| `prototypes/03-usecase-switcher.html` | Interactive prototype demonstrating how the same three core questions — **is it safe**, **is it performing correctly**, **is it degrading** — get reweighted and reframed across three deployment types: household, grid/utility, and data center |

Open any file directly in a browser — no build step, no dependencies beyond
CDN-loaded Chart.js and Google Fonts.

## React app

`app/` is a Vite + React + TypeScript rebuild of the three prototypes above,
sharing one set of components (`StatusBadge`, `MetricCard`, `TierStack`,
`AlertFeed`, `TrendChart`) across three routes reachable from the top nav:

| Route | Prototype |
|---|---|
| `/fleet` | Fleet dashboard |
| `/datacenter` | NeuralGuard data-center view |
| `/use-case-switcher` | Household / grid / data-center use-case switcher |

```
cd app
npm install
npm run dev
```

## Design intent

These aren't meant to represent BlackTeal's actual internal architecture —
they're built from public materials and reasonable domain inference to
demonstrate frontend/architecture thinking specific to BESS monitoring
software: real-time data display, alarm/event handling, predictive-vs-live
data distinction, and use-case-aware information density.

## Status

Static HTML/CSS/JS prototypes with mock data. No backend, no real streaming
data layer yet — see `NOTES.md` for planned next steps (React/TypeScript
rebuild, mock SSE data layer, component extraction).

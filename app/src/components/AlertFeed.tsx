import { Fragment } from 'react';
import type { Tone } from '../lib/types';
import StatusBadge from './StatusBadge';
import './AlertFeed.css';

export interface AlertItem {
  id: string;
  severity: Tone;
  title: string;
  meta: string;
  rightLabel?: string;
  group?: string;
}

interface AlertFeedProps {
  alerts: AlertItem[];
}

export default function AlertFeed({ alerts }: AlertFeedProps) {
  let lastGroup: string | undefined;

  return (
    <div className="alert-feed">
      {alerts.map((alert) => {
        const showGroupLabel = alert.group !== undefined && alert.group !== lastGroup;
        lastGroup = alert.group;

        return (
          <Fragment key={alert.id}>
            {showGroupLabel && <div className="alert-feed__group-label">{alert.group}</div>}
            <div className="alert">
              <StatusBadge variant="bar" tone={alert.severity} />
              <div className="alert__body">
                <div className="alert__top">
                  <div className="alert__title">{alert.title}</div>
                  {alert.rightLabel && <div className="alert__right-label">{alert.rightLabel}</div>}
                </div>
                <div className="alert__meta">{alert.meta}</div>
              </div>
            </div>
          </Fragment>
        );
      })}
    </div>
  );
}

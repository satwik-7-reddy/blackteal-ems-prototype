import type { ReactNode } from 'react';
import './Panel.css';

interface PanelProps {
  title?: string;
  subtitle?: string;
  description?: string;
  primary?: boolean;
  rankBadge?: string;
  children: ReactNode;
  className?: string;
}

export default function Panel({ title, subtitle, description, primary, rankBadge, children, className }: PanelProps) {
  return (
    <div className={`panel${primary ? ' panel--primary' : ''}${className ? ` ${className}` : ''}`}>
      {rankBadge && <div className="panel__rank-badge">{rankBadge}</div>}
      {(title || subtitle) && (
        <div className="panel-head">
          <div className="panel-head__title-block">
            {title && <div className="panel-title">{title}</div>}
            {description && <div className="panel-desc">{description}</div>}
          </div>
          {subtitle && <div className="panel-sub">{subtitle}</div>}
        </div>
      )}
      {children}
    </div>
  );
}

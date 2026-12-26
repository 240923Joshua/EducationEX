import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

export default function StatCard({
  title, value, subtitle, icon: Icon,
  trend, trendValue, prefix = '', suffix = ''
}) {
  const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus;
  const trendColor = trend === 'up' ? 'text-emerald-600 dark:text-emerald-400' : trend === 'down' ? 'text-rose-600 dark:text-rose-400' : 'text-[var(--text-muted)]';

  return (
    <div className="stat-card">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
          {title}
        </span>
        {Icon && <Icon size={16} style={{ color: 'var(--text-muted)' }} />}
      </div>
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-3xl font-bold font-display tabular-nums" style={{ color: 'var(--text-primary)' }}>
          {prefix}{value}{suffix}
        </p>
        {trend && (
          <div className={`flex items-center gap-1 text-xs font-mono font-medium ${trendColor}`}>
            <TrendIcon size={13} />
            <span>{trendValue}</span>
          </div>
        )}
      </div>
      {subtitle && <p className="text-xs mt-1.5" style={{ color: 'var(--text-muted)' }}>{subtitle}</p>}
    </div>
  );
}

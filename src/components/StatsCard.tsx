"use client";

import { formatNumber, getChangeIndicator } from "@/lib/utils";

interface StatsCardProps {
  label: string;
  value: number;
  change?: number;
  icon: React.ReactNode;
  color: string;
  subtitle?: string;
}

export default function StatsCard({
  label,
  value,
  change,
  icon,
  color,
  subtitle,
}: StatsCardProps) {
  const changeInfo = change !== undefined ? getChangeIndicator(change) : null;

  return (
    <div className="stat-card group">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-dashboard-muted mb-1">
            {label}
          </p>
          <p className="text-2xl font-bold tracking-tight" style={{ color }}>
            {formatNumber(value)}
          </p>
          {changeInfo && (
            <div className={`flex items-center gap-1 mt-2 text-sm ${changeInfo.color}`}>
              <span className="text-base leading-none">{changeInfo.arrow}</span>
              <span className="font-medium">{changeInfo.label}</span>
              <span className="text-dashboard-muted text-xs ml-1">vs yesterday</span>
            </div>
          )}
          {subtitle && (
            <p className="text-xs text-dashboard-muted mt-1.5">{subtitle}</p>
          )}
        </div>
        <div
          className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center opacity-60 group-hover:opacity-100 transition-opacity"
          style={{ backgroundColor: color + "1a" }}
        >
          <div style={{ color }}>{icon}</div>
        </div>
      </div>
    </div>
  );
}

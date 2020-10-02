import { Severity } from "./types";

export function formatNumber(value: number): string {
  if (value >= 1_000_000_000) {
    return (value / 1_000_000_000).toFixed(1).replace(/\.0$/, "") + "B";
  }
  if (value >= 1_000_000) {
    return (value / 1_000_000).toFixed(1).replace(/\.0$/, "") + "M";
  }
  if (value >= 1_000) {
    return (value / 1_000).toFixed(1).replace(/\.0$/, "") + "K";
  }
  return value.toLocaleString();
}

export function formatPercent(value: number, decimals: number = 1): string {
  return value.toFixed(decimals) + "%";
}

export function calculateRate(numerator: number, denominator: number): number {
  if (denominator === 0) return 0;
  return (numerator / denominator) * 100;
}

export function getSeverityColor(severity: Severity): string {
  const colors: Record<Severity, string> = {
    low: "#22c55e",
    moderate: "#eab308",
    high: "#f97316",
    critical: "#ef4444",
  };
  return colors[severity];
}

export function getSeverityLevel(casesPerMillion: number): Severity {
  if (casesPerMillion < 10_000) return "low";
  if (casesPerMillion < 50_000) return "moderate";
  if (casesPerMillion < 100_000) return "high";
  return "critical";
}

export function calculateGrowthRate(
  current: number,
  previous: number
): number {
  if (previous === 0) return 0;
  return ((current - previous) / previous) * 100;
}

export function getChangeIndicator(value: number): {
  arrow: string;
  color: string;
  label: string;
} {
  if (value > 0) {
    return { arrow: "\u2191", color: "text-red-400", label: `+${formatPercent(value)}` };
  }
  if (value < 0) {
    return { arrow: "\u2193", color: "text-green-400", label: `${formatPercent(value)}` };
  }
  return { arrow: "\u2192", color: "text-dashboard-muted", label: "0%" };
}

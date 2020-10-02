"use client";

import { CountryData } from "@/lib/types";
import { formatNumber, formatPercent } from "@/lib/utils";

interface VaccinationProgressProps {
  countries: CountryData[];
  limit?: number;
}

function ProgressBar({
  value,
  color,
  label,
}: {
  value: number;
  color: string;
  label: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-xs text-dashboard-muted w-28 text-right shrink-0">
        {label}
      </span>
      <div className="flex-1 h-2.5 rounded-full bg-dashboard-bg overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{
            width: `${Math.min(value, 100)}%`,
            backgroundColor: color,
          }}
        />
      </div>
      <span className="text-xs font-mono text-dashboard-text w-12 text-right">
        {formatPercent(value)}
      </span>
    </div>
  );
}

export default function VaccinationProgress({
  countries,
  limit = 8,
}: VaccinationProgressProps) {
  const sorted = [...countries]
    .sort((a, b) => b.vaccinationData.percentFullyVaccinated - a.vaccinationData.percentFullyVaccinated)
    .slice(0, limit);

  return (
    <div className="stat-card">
      <h3 className="text-lg font-semibold text-dashboard-text mb-1">
        Vaccination Progress
      </h3>
      <p className="text-sm text-dashboard-muted mb-5">
        Top {limit} countries by fully vaccinated population
      </p>
      <div className="space-y-4">
        {sorted.map((c) => (
          <div key={c.code}>
            <div className="flex items-center gap-2 mb-2">
              <img
                src={`https://flagcdn.com/20x15/${c.flag}.png`}
                alt={c.name}
                width={20}
                height={15}
                className="rounded-sm"
              />
              <span className="text-sm font-medium text-dashboard-text">
                {c.name}
              </span>
              <span className="text-xs text-dashboard-muted ml-auto">
                {formatNumber(c.vaccinationData.totalDoses)} doses
              </span>
            </div>
            <div className="space-y-1.5 pl-7">
              <ProgressBar
                value={c.vaccinationData.percentFullyVaccinated}
                color="#06b6d4"
                label="Fully vacc."
              />
              <ProgressBar
                value={c.vaccinationData.percentPartiallyVaccinated}
                color="#6366f1"
                label="Partial"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

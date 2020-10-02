"use client";

import { useState, useMemo } from "react";
import { countries, getGlobalStats, getTimeSeries } from "@/lib/mockData";
import { formatNumber, formatPercent, calculateGrowthRate } from "@/lib/utils";
import StatsCard from "@/components/StatsCard";
import TrendChart from "@/components/TrendChart";
import CountryTable from "@/components/CountryTable";
import CountrySelector from "@/components/CountrySelector";
import VaccinationProgress from "@/components/VaccinationProgress";

function CasesIcon() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  );
}

function DeathsIcon() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

function RecoveredIcon() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    </svg>
  );
}

function ActiveIcon() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  );
}

export default function DashboardPage() {
  const [selectedCountry, setSelectedCountry] = useState<string | null>("US");
  const globalStats = useMemo(() => getGlobalStats(), []);

  const timeSeries = useMemo(
    () => getTimeSeries(selectedCountry || "US"),
    [selectedCountry]
  );

  const selectedCountryData = countries.find((c) => c.code === selectedCountry);
  const countryName = selectedCountryData?.name || "Global";

  const lastUpdated = new Date(globalStats.lastUpdated).toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  });

  return (
    <div className="min-h-screen bg-dashboard-bg">
      {/* Header */}
      <header className="border-b border-dashboard-border bg-dashboard-card/50 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h1 className="text-2xl font-bold text-dashboard-text tracking-tight">
                COVID-19 Dashboard
              </h1>
              <p className="text-sm text-dashboard-muted mt-0.5">
                Global pandemic statistics and trends
              </p>
            </div>
            <div className="flex items-center gap-4">
              <CountrySelector
                countries={countries}
                selectedCountry={selectedCountry}
                onSelect={setSelectedCountry}
              />
              <div className="hidden sm:flex items-center gap-1.5 text-xs text-dashboard-muted">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                Updated {lastUpdated}
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard
            label="Total Cases"
            value={globalStats.totalCases}
            change={calculateGrowthRate(globalStats.newCasesToday, globalStats.newCasesToday * 0.95)}
            icon={<CasesIcon />}
            color="#6366f1"
            subtitle={`+${formatNumber(globalStats.newCasesToday)} today`}
          />
          <StatsCard
            label="Total Deaths"
            value={globalStats.totalDeaths}
            change={calculateGrowthRate(globalStats.newDeathsToday, globalStats.newDeathsToday * 1.02)}
            icon={<DeathsIcon />}
            color="#ef4444"
            subtitle={`CFR: ${formatPercent(globalStats.globalFatalityRate)}`}
          />
          <StatsCard
            label="Recovered"
            value={globalStats.totalRecovered}
            change={-2.1}
            icon={<RecoveredIcon />}
            color="#22c55e"
            subtitle={`Recovery rate: ${formatPercent(globalStats.globalRecoveryRate)}`}
          />
          <StatsCard
            label="Active Cases"
            value={globalStats.activeCases}
            change={3.4}
            icon={<ActiveIcon />}
            color="#f59e0b"
            subtitle={`${globalStats.countriesAffected} countries affected`}
          />
        </div>

        {/* Chart + Vaccination */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <TrendChart data={timeSeries} countryName={countryName} />
          </div>
          <div>
            <VaccinationProgress countries={countries} limit={6} />
          </div>
        </div>

        {/* Country Table */}
        <CountryTable
          countries={countries}
          onSelectCountry={setSelectedCountry}
          selectedCountry={selectedCountry}
        />

        {/* Footer */}
        <footer className="text-center text-xs text-dashboard-muted py-6 border-t border-dashboard-border">
          <p>
            Data is simulated for demonstration purposes. In production, this dashboard
            would connect to APIs such as{" "}
            <a
              href="https://disease.sh"
              className="text-indigo-400 hover:text-indigo-300 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              disease.sh
            </a>{" "}
            or{" "}
            <a
              href="https://github.com/CSSEGISandData/COVID-19"
              className="text-indigo-400 hover:text-indigo-300 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              Johns Hopkins CSSE
            </a>
            .
          </p>
          <p className="mt-1">Last simulated update: {lastUpdated}</p>
        </footer>
      </main>
    </div>
  );
}

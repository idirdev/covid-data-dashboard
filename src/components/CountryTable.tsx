"use client";

import { useState } from "react";
import { CountryData } from "@/lib/types";
import { formatNumber, formatPercent, getSeverityColor } from "@/lib/utils";

interface CountryTableProps {
  countries: CountryData[];
  onSelectCountry: (code: string) => void;
  selectedCountry: string | null;
}

type SortKey = "name" | "totalCases" | "totalDeaths" | "totalRecovered" | "fatalityRate" | "percentVacc";

export default function CountryTable({
  countries,
  onSelectCountry,
  selectedCountry,
}: CountryTableProps) {
  const [sortKey, setSortKey] = useState<SortKey>("totalCases");
  const [sortAsc, setSortAsc] = useState(false);

  function handleSort(key: SortKey) {
    if (sortKey === key) {
      setSortAsc(!sortAsc);
    } else {
      setSortKey(key);
      setSortAsc(false);
    }
  }

  function getValue(c: CountryData, key: SortKey): number | string {
    switch (key) {
      case "name": return c.name;
      case "totalCases": return c.totalCases;
      case "totalDeaths": return c.totalDeaths;
      case "totalRecovered": return c.totalRecovered;
      case "fatalityRate": return c.fatalityRate;
      case "percentVacc": return c.vaccinationData.percentFullyVaccinated;
    }
  }

  const sorted = [...countries].sort((a, b) => {
    const va = getValue(a, sortKey);
    const vb = getValue(b, sortKey);
    const cmp = typeof va === "string" ? va.localeCompare(vb as string) : (va as number) - (vb as number);
    return sortAsc ? cmp : -cmp;
  });

  const arrow = sortAsc ? " \u25B2" : " \u25BC";

  const headers: { key: SortKey; label: string }[] = [
    { key: "name", label: "Country" },
    { key: "totalCases", label: "Total Cases" },
    { key: "totalDeaths", label: "Deaths" },
    { key: "totalRecovered", label: "Recovered" },
    { key: "fatalityRate", label: "CFR" },
    { key: "percentVacc", label: "Vaccinated" },
  ];

  return (
    <div className="stat-card overflow-hidden">
      <h3 className="text-lg font-semibold text-dashboard-text mb-4">
        Countries Overview
      </h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-dashboard-border">
              {headers.map((h) => (
                <th
                  key={h.key}
                  className="table-header pb-3 pr-4 cursor-pointer hover:text-dashboard-text transition-colors select-none"
                  onClick={() => handleSort(h.key)}
                >
                  {h.label}
                  {sortKey === h.key && <span className="text-indigo-400">{arrow}</span>}
                </th>
              ))}
              <th className="table-header pb-3">Severity</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((c) => (
              <tr
                key={c.code}
                onClick={() => onSelectCountry(c.code)}
                className={`border-b border-dashboard-border/50 cursor-pointer transition-colors hover:bg-white/5 ${
                  selectedCountry === c.code ? "bg-indigo-500/10" : ""
                }`}
              >
                <td className="py-3 pr-4">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={`https://flagcdn.com/20x15/${c.flag}.png`}
                      alt={c.name}
                      width={20}
                      height={15}
                      className="rounded-sm"
                    />
                    <span className="font-medium text-dashboard-text">{c.name}</span>
                  </div>
                </td>
                <td className="py-3 pr-4 font-mono text-covid-cases">
                  {formatNumber(c.totalCases)}
                </td>
                <td className="py-3 pr-4 font-mono text-covid-deaths">
                  {formatNumber(c.totalDeaths)}
                </td>
                <td className="py-3 pr-4 font-mono text-covid-recovered">
                  {formatNumber(c.totalRecovered)}
                </td>
                <td className="py-3 pr-4 font-mono text-dashboard-muted">
                  {formatPercent(c.fatalityRate)}
                </td>
                <td className="py-3 pr-4 font-mono text-covid-vaccinated">
                  {formatPercent(c.vaccinationData.percentFullyVaccinated)}
                </td>
                <td className="py-3">
                  <span
                    className="severity-badge"
                    style={{
                      backgroundColor: getSeverityColor(c.severity) + "20",
                      color: getSeverityColor(c.severity),
                    }}
                  >
                    {c.severity}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

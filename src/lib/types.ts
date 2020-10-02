export type Severity = "low" | "moderate" | "high" | "critical";

export interface CountryData {
  code: string;
  name: string;
  population: number;
  totalCases: number;
  totalDeaths: number;
  totalRecovered: number;
  activeCases: number;
  newCasesToday: number;
  newDeathsToday: number;
  casesPerMillion: number;
  deathsPerMillion: number;
  fatalityRate: number;
  recoveryRate: number;
  vaccinationData: VaccinationData;
  severity: Severity;
  flag: string;
  continent: string;
}

export interface GlobalStats {
  totalCases: number;
  totalDeaths: number;
  totalRecovered: number;
  activeCases: number;
  newCasesToday: number;
  newDeathsToday: number;
  countriesAffected: number;
  globalFatalityRate: number;
  globalRecoveryRate: number;
  totalVaccinated: number;
  lastUpdated: string;
}

export interface TimeSeriesPoint {
  date: string;
  cases: number;
  deaths: number;
  recovered: number;
  newCases: number;
  newDeaths: number;
  movingAverage7Day: number;
}

export interface VaccinationData {
  totalDoses: number;
  fullyVaccinated: number;
  partiallyVaccinated: number;
  boosterDoses: number;
  percentFullyVaccinated: number;
  percentPartiallyVaccinated: number;
}

export interface DashboardFilters {
  selectedCountry: string | null;
  comparisonCountries: string[];
  dateRange: "7d" | "14d" | "30d" | "90d" | "all";
  metric: "cases" | "deaths" | "recovered" | "vaccinations";
  sortBy: keyof CountryData;
  sortOrder: "asc" | "desc";
}

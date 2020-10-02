import { CountryData, GlobalStats, TimeSeriesPoint } from "./types";
import { calculateRate, getSeverityLevel } from "./utils";

function makeCountry(
  code: string,
  name: string,
  flag: string,
  continent: string,
  population: number,
  totalCases: number,
  totalDeaths: number,
  totalRecovered: number,
  newCasesToday: number,
  newDeathsToday: number,
  vaccDoses: number,
  vaccFully: number,
  vaccPartial: number,
  vaccBooster: number
): CountryData {
  const activeCases = totalCases - totalDeaths - totalRecovered;
  const casesPerMillion = Math.round((totalCases / population) * 1_000_000);
  const deathsPerMillion = Math.round((totalDeaths / population) * 1_000_000);
  return {
    code,
    name,
    flag,
    continent,
    population,
    totalCases,
    totalDeaths,
    totalRecovered,
    activeCases,
    newCasesToday,
    newDeathsToday,
    casesPerMillion,
    deathsPerMillion,
    fatalityRate: parseFloat(calculateRate(totalDeaths, totalCases).toFixed(2)),
    recoveryRate: parseFloat(calculateRate(totalRecovered, totalCases).toFixed(2)),
    vaccinationData: {
      totalDoses: vaccDoses,
      fullyVaccinated: vaccFully,
      partiallyVaccinated: vaccPartial,
      boosterDoses: vaccBooster,
      percentFullyVaccinated: parseFloat(calculateRate(vaccFully, population).toFixed(1)),
      percentPartiallyVaccinated: parseFloat(calculateRate(vaccPartial, population).toFixed(1)),
    },
    severity: getSeverityLevel(casesPerMillion),
  };
}

export const countries: CountryData[] = [
  makeCountry("US", "United States", "us", "North America", 331_000_000, 84_500_000, 1_020_000, 80_200_000, 42_300, 385, 590_000_000, 220_000_000, 255_000_000, 105_000_000),
  makeCountry("IN", "India", "in", "Asia", 1_380_000_000, 44_300_000, 528_000, 43_500_000, 8_200, 15, 2_190_000_000, 940_000_000, 1_020_000_000, 220_000_000),
  makeCountry("BR", "Brazil", "br", "South America", 213_000_000, 34_200_000, 682_000, 32_900_000, 18_400, 92, 480_000_000, 175_000_000, 190_000_000, 102_000_000),
  makeCountry("FR", "France", "fr", "Europe", 67_400_000, 34_000_000, 155_000, 33_200_000, 52_600, 120, 150_000_000, 54_000_000, 57_000_000, 38_000_000),
  makeCountry("DE", "Germany", "de", "Europe", 83_200_000, 31_500_000, 145_000, 30_100_000, 62_800, 180, 185_000_000, 64_000_000, 68_000_000, 50_000_000),
  makeCountry("GB", "United Kingdom", "gb", "Europe", 67_900_000, 23_400_000, 187_000, 22_600_000, 34_200, 95, 150_000_000, 53_000_000, 55_000_000, 40_000_000),
  makeCountry("RU", "Russia", "ru", "Europe", 146_000_000, 22_100_000, 385_000, 20_800_000, 12_500, 68, 170_000_000, 80_000_000, 88_000_000, 10_000_000),
  makeCountry("KR", "South Korea", "kr", "Asia", 51_800_000, 24_500_000, 28_000, 24_100_000, 78_400, 42, 130_000_000, 45_000_000, 48_000_000, 33_000_000),
  makeCountry("IT", "Italy", "it", "Europe", 60_300_000, 21_600_000, 172_000, 20_800_000, 28_900, 75, 142_000_000, 50_000_000, 53_000_000, 39_000_000),
  makeCountry("TR", "Turkey", "tr", "Asia", 84_300_000, 16_900_000, 101_000, 16_500_000, 4_200, 18, 155_000_000, 57_000_000, 61_000_000, 35_000_000),
  makeCountry("JP", "Japan", "jp", "Asia", 125_800_000, 21_800_000, 46_000, 21_300_000, 55_200, 110, 350_000_000, 104_000_000, 106_000_000, 82_000_000),
  makeCountry("ES", "Spain", "es", "Europe", 47_400_000, 13_500_000, 114_000, 13_100_000, 15_800, 32, 108_000_000, 41_000_000, 43_000_000, 28_000_000),
  makeCountry("AU", "Australia", "au", "Oceania", 25_700_000, 10_800_000, 16_200, 10_600_000, 22_100, 28, 62_000_000, 21_500_000, 22_000_000, 17_000_000),
  makeCountry("AR", "Argentina", "ar", "South America", 45_400_000, 9_700_000, 130_000, 9_400_000, 2_400, 8, 105_000_000, 37_000_000, 41_000_000, 25_000_000),
  makeCountry("MX", "Mexico", "mx", "North America", 130_000_000, 7_100_000, 330_000, 6_300_000, 3_800, 22, 215_000_000, 82_000_000, 96_000_000, 35_000_000),
  makeCountry("ZA", "South Africa", "za", "Africa", 60_000_000, 4_000_000, 102_000, 3_800_000, 1_200, 5, 38_000_000, 19_500_000, 22_000_000, 6_000_000),
  makeCountry("CA", "Canada", "ca", "North America", 38_000_000, 4_300_000, 47_000, 4_100_000, 5_800, 18, 90_000_000, 32_000_000, 34_000_000, 22_000_000),
  makeCountry("PL", "Poland", "pl", "Europe", 37_800_000, 6_400_000, 118_000, 6_100_000, 3_100, 12, 58_000_000, 22_000_000, 24_000_000, 12_000_000),
  makeCountry("ID", "Indonesia", "id", "Asia", 274_000_000, 6_400_000, 158_000, 6_200_000, 1_900, 7, 440_000_000, 173_000_000, 205_000_000, 67_000_000),
  makeCountry("EG", "Egypt", "eg", "Africa", 102_000_000, 516_000, 24_800, 442_000, 280, 3, 92_000_000, 35_000_000, 43_000_000, 8_000_000),
];

export function getGlobalStats(): GlobalStats {
  const totals = countries.reduce(
    (acc, c) => ({
      cases: acc.cases + c.totalCases,
      deaths: acc.deaths + c.totalDeaths,
      recovered: acc.recovered + c.totalRecovered,
      active: acc.active + c.activeCases,
      newCases: acc.newCases + c.newCasesToday,
      newDeaths: acc.newDeaths + c.newDeathsToday,
      vaccinated: acc.vaccinated + c.vaccinationData.fullyVaccinated,
    }),
    { cases: 0, deaths: 0, recovered: 0, active: 0, newCases: 0, newDeaths: 0, vaccinated: 0 }
  );

  return {
    totalCases: totals.cases,
    totalDeaths: totals.deaths,
    totalRecovered: totals.recovered,
    activeCases: totals.active,
    newCasesToday: totals.newCases,
    newDeathsToday: totals.newDeaths,
    countriesAffected: countries.length,
    globalFatalityRate: parseFloat(calculateRate(totals.deaths, totals.cases).toFixed(2)),
    globalRecoveryRate: parseFloat(calculateRate(totals.recovered, totals.cases).toFixed(2)),
    totalVaccinated: totals.vaccinated,
    lastUpdated: "2022-08-15T14:30:00Z",
  };
}

export function getTimeSeries(countryCode: string): TimeSeriesPoint[] {
  const country = countries.find((c) => c.code === countryCode);
  if (!country) return [];

  const points: TimeSeriesPoint[] = [];
  const baseCases = country.totalCases * 0.85;
  const baseDeaths = country.totalDeaths * 0.92;
  const baseRecovered = country.totalRecovered * 0.84;
  const dailyCasesBase = country.newCasesToday;

  for (let i = 29; i >= 0; i--) {
    const date = new Date(2022, 7, 15);
    date.setDate(date.getDate() - i);

    const noise = 0.7 + Math.random() * 0.6;
    const trend = 1 + (29 - i) * 0.008;
    const newCases = Math.round(dailyCasesBase * noise * trend);
    const newDeaths = Math.round(newCases * (country.fatalityRate / 100) * (0.8 + Math.random() * 0.4));

    const dayFraction = (29 - i) / 29;
    points.push({
      date: date.toISOString().split("T")[0],
      cases: Math.round(baseCases + (country.totalCases - baseCases) * dayFraction),
      deaths: Math.round(baseDeaths + (country.totalDeaths - baseDeaths) * dayFraction),
      recovered: Math.round(baseRecovered + (country.totalRecovered - baseRecovered) * dayFraction),
      newCases,
      newDeaths,
      movingAverage7Day: 0,
    });
  }

  // Calculate 7-day moving average
  for (let i = 0; i < points.length; i++) {
    const start = Math.max(0, i - 6);
    const window = points.slice(start, i + 1);
    points[i].movingAverage7Day = Math.round(
      window.reduce((sum, p) => sum + p.newCases, 0) / window.length
    );
  }

  return points;
}

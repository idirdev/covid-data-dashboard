> **Archived** — Kept for reference. Not part of the current portfolio.

# COVID-19 Data Dashboard

![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.4-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38bdf8?logo=tailwindcss)
![Recharts](https://img.shields.io/badge/Recharts-2.12-8884d8)
![License](https://img.shields.io/badge/License-MIT-green)

An interactive COVID-19 statistics dashboard built with Next.js, TypeScript, Tailwind CSS, and Recharts. Track global pandemic data with real-time visualizations, country comparisons, vaccination progress, and trend analysis.

![Dashboard Screenshot](./screenshot-placeholder.png)

---

## Features

- **Global Statistics Cards** -- Total cases, deaths, recovered, and active cases with daily change indicators
- **Interactive Trend Charts** -- Area charts showing daily new cases, deaths, and 7-day moving averages with dual Y-axis
- **Country Comparison Table** -- Sortable table with 20 countries showing cases, deaths, recovery rates, CFR, and vaccination percentages
- **Searchable Country Selector** -- Dropdown with real-time search to filter by country
- **Vaccination Progress Tracker** -- Progress bars showing fully vaccinated and partially vaccinated percentages per country
- **Severity Indicators** -- Color-coded badges (low/moderate/high/critical) based on cases per million
- **Dark Theme** -- Full dark mode design optimized for data-dense dashboards
- **Responsive Layout** -- Works on desktop, tablet, and mobile screens

## Tech Stack

| Technology | Purpose |
|---|---|
| **Next.js 14** | React framework with App Router |
| **TypeScript** | Type safety across the entire codebase |
| **Tailwind CSS 3.4** | Utility-first styling with custom theme |
| **Recharts 2.12** | Composable chart library for React |
| **Lucide React** | Icon library |

## Project Structure

```
covid-data-dashboard/
├── src/
│   ├── app/
│   │   ├── globals.css          # Tailwind imports, dark theme base styles
│   │   ├── layout.tsx           # Root layout with metadata
│   │   └── page.tsx             # Main dashboard page
│   ├── components/
│   │   ├── StatsCard.tsx        # Stat card with label, value, change indicator
│   │   ├── TrendChart.tsx       # Recharts area chart (cases/deaths over time)
│   │   ├── CountryTable.tsx     # Sortable country statistics table
│   │   ├── CountrySelector.tsx  # Searchable country dropdown
│   │   └── VaccinationProgress.tsx  # Vaccination progress bars
│   └── lib/
│       ├── types.ts             # TypeScript interfaces
│       ├── mockData.ts          # Mock data for 20 countries
│       └── utils.ts             # Formatting and calculation utilities
├── tailwind.config.ts           # Custom severity and dashboard colors
├── next.config.ts               # Next.js configuration
├── tsconfig.json                # TypeScript configuration
└── package.json                 # Dependencies and scripts
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/covid-data-dashboard.git
cd covid-data-dashboard

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Data Source

This dashboard uses **mock data** for demonstration purposes. The mock dataset includes realistic statistics for 20 countries with:

- Total cases, deaths, recovered, and active case counts
- Daily new cases and deaths
- Vaccination data (doses, fully/partially vaccinated, boosters)
- 30-day time series with 7-day moving averages

For a production deployment, you could connect to real data sources such as:

- [disease.sh](https://disease.sh/) -- Open disease data API
- [Johns Hopkins CSSE](https://github.com/CSSEGISandData/COVID-19) -- COVID-19 data repository
- [Our World in Data](https://github.com/owid/covid-19-data) -- Comprehensive COVID-19 dataset
- [WHO COVID-19 Dashboard API](https://covid19.who.int/) -- Official WHO data

## Custom Theme

The dashboard uses a custom dark theme with semantic color tokens defined in `tailwind.config.ts`:

- **Severity colors**: green (low), yellow (moderate), orange (high), red (critical)
- **COVID metric colors**: indigo (cases), red (deaths), green (recovered), amber (active), cyan (vaccinated)
- **Dashboard surface colors**: slate-based dark palette for backgrounds, cards, and borders

## License

MIT

---

## 🇫🇷 Documentation en français

### Description
**COVID-19 Data Dashboard** est un tableau de bord interactif de statistiques sur la pandémie, construit avec Next.js, TypeScript, Tailwind CSS et Recharts. Il affiche les tendances mondiales, les comparaisons par pays, la progression de la vaccination et des indicateurs de gravité codés par couleur. Les données sont simulées à des fins de démonstration.

### Installation
```bash
git clone https://github.com/idirdev/covid-data-dashboard.git
cd covid-data-dashboard
npm install
npm run dev
```

### Utilisation
Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur. Pour une build de production : `npm run build && npm start`.

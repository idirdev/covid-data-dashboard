import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "COVID-19 Dashboard | Global Pandemic Tracker",
  description:
    "Real-time COVID-19 statistics dashboard with interactive charts, country comparisons, vaccination progress, and trend analysis. Track the global pandemic response.",
  keywords: [
    "COVID-19",
    "coronavirus",
    "pandemic",
    "dashboard",
    "statistics",
    "vaccination",
  ],
  authors: [{ name: "COVID Dashboard Team" }],
  openGraph: {
    title: "COVID-19 Dashboard",
    description: "Global pandemic statistics and trends",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}

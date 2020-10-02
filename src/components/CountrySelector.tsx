"use client";

import { useState, useRef, useEffect } from "react";
import { CountryData } from "@/lib/types";

interface CountrySelectorProps {
  countries: CountryData[];
  selectedCountry: string | null;
  onSelect: (code: string) => void;
}

export default function CountrySelector({
  countries,
  selectedCountry,
  onSelect,
}: CountrySelectorProps) {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const filtered = countries.filter((c) =>
    c.name.toLowerCase().includes(query.toLowerCase())
  );

  const selected = countries.find((c) => c.code === selectedCountry);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={wrapperRef} className="relative w-full max-w-xs">
      <label className="block text-xs font-medium text-dashboard-muted mb-1.5">
        Select Country
      </label>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center gap-2 rounded-lg border border-dashboard-border bg-dashboard-card px-3 py-2.5 text-sm text-dashboard-text hover:border-indigo-500/50 transition-colors"
      >
        {selected && (
          <img
            src={`https://flagcdn.com/20x15/${selected.flag}.png`}
            alt=""
            width={20}
            height={15}
            className="rounded-sm"
          />
        )}
        <span className="flex-1 text-left truncate">
          {selected ? selected.name : "All Countries"}
        </span>
        <svg className="w-4 h-4 text-dashboard-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute z-50 mt-1 w-full rounded-lg border border-dashboard-border bg-dashboard-card shadow-2xl shadow-black/40 overflow-hidden">
          <div className="p-2 border-b border-dashboard-border">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search countries..."
              className="w-full rounded-md border border-dashboard-border bg-dashboard-bg px-3 py-2 text-sm text-dashboard-text placeholder-dashboard-muted outline-none focus:border-indigo-500"
              autoFocus
            />
          </div>
          <ul className="max-h-60 overflow-y-auto py-1">
            {filtered.map((c) => (
              <li key={c.code}>
                <button
                  onClick={() => {
                    onSelect(c.code);
                    setIsOpen(false);
                    setQuery("");
                  }}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 text-sm hover:bg-white/5 transition-colors ${
                    selectedCountry === c.code ? "bg-indigo-500/10 text-indigo-300" : "text-dashboard-text"
                  }`}
                >
                  <img
                    src={`https://flagcdn.com/20x15/${c.flag}.png`}
                    alt=""
                    width={20}
                    height={15}
                    className="rounded-sm"
                  />
                  <span>{c.name}</span>
                </button>
              </li>
            ))}
            {filtered.length === 0 && (
              <li className="px-3 py-4 text-sm text-dashboard-muted text-center">
                No countries found
              </li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}

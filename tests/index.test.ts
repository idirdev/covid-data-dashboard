import { describe, it, expect } from 'vitest';
import {
  formatNumber,
  formatPercent,
  calculateRate,
  getSeverityColor,
  getSeverityLevel,
  calculateGrowthRate,
  getChangeIndicator,
} from '../src/lib/utils';

describe('formatNumber', () => {
  it('formats numbers less than 1000', () => {
    expect(formatNumber(42)).toBe('42');
    expect(formatNumber(999)).toBe('999');
  });

  it('formats thousands with K suffix', () => {
    expect(formatNumber(1_000)).toBe('1K');
    expect(formatNumber(1_500)).toBe('1.5K');
    expect(formatNumber(999_999)).toBe('1000K');
  });

  it('formats millions with M suffix', () => {
    expect(formatNumber(1_000_000)).toBe('1M');
    expect(formatNumber(2_500_000)).toBe('2.5M');
  });

  it('formats billions with B suffix', () => {
    expect(formatNumber(1_000_000_000)).toBe('1B');
    expect(formatNumber(7_800_000_000)).toBe('7.8B');
  });

  it('removes trailing .0', () => {
    expect(formatNumber(2_000_000)).toBe('2M');
    expect(formatNumber(5_000)).toBe('5K');
  });
});

describe('formatPercent', () => {
  it('formats with default 1 decimal place', () => {
    expect(formatPercent(12.345)).toBe('12.3%');
  });

  it('formats with custom decimal places', () => {
    expect(formatPercent(12.345, 2)).toBe('12.35%');
    expect(formatPercent(12.345, 0)).toBe('12%');
  });
});

describe('calculateRate', () => {
  it('calculates percentage rate', () => {
    expect(calculateRate(1, 4)).toBe(25);
    expect(calculateRate(3, 4)).toBe(75);
  });

  it('returns 0 when denominator is 0', () => {
    expect(calculateRate(5, 0)).toBe(0);
  });
});

describe('getSeverityColor', () => {
  it('returns correct colors for severity levels', () => {
    expect(getSeverityColor('low')).toBe('#22c55e');
    expect(getSeverityColor('moderate')).toBe('#eab308');
    expect(getSeverityColor('high')).toBe('#f97316');
    expect(getSeverityColor('critical')).toBe('#ef4444');
  });
});

describe('getSeverityLevel', () => {
  it('returns low for cases under 10,000 per million', () => {
    expect(getSeverityLevel(5_000)).toBe('low');
  });

  it('returns moderate for cases 10,000-50,000 per million', () => {
    expect(getSeverityLevel(25_000)).toBe('moderate');
  });

  it('returns high for cases 50,000-100,000 per million', () => {
    expect(getSeverityLevel(75_000)).toBe('high');
  });

  it('returns critical for cases over 100,000 per million', () => {
    expect(getSeverityLevel(150_000)).toBe('critical');
  });

  it('returns correct boundary values', () => {
    expect(getSeverityLevel(9_999)).toBe('low');
    expect(getSeverityLevel(10_000)).toBe('moderate');
    expect(getSeverityLevel(49_999)).toBe('moderate');
    expect(getSeverityLevel(50_000)).toBe('high');
    expect(getSeverityLevel(99_999)).toBe('high');
    expect(getSeverityLevel(100_000)).toBe('critical');
  });
});

describe('calculateGrowthRate', () => {
  it('calculates positive growth', () => {
    expect(calculateGrowthRate(150, 100)).toBe(50);
  });

  it('calculates negative growth', () => {
    expect(calculateGrowthRate(50, 100)).toBe(-50);
  });

  it('returns 0 when previous is 0', () => {
    expect(calculateGrowthRate(100, 0)).toBe(0);
  });

  it('returns 0 for no change', () => {
    expect(calculateGrowthRate(100, 100)).toBe(0);
  });
});

describe('getChangeIndicator', () => {
  it('returns up arrow for positive values', () => {
    const result = getChangeIndicator(5.5);
    expect(result.arrow).toBe('\u2191');
    expect(result.color).toBe('text-red-400');
    expect(result.label).toContain('+');
  });

  it('returns down arrow for negative values', () => {
    const result = getChangeIndicator(-3.2);
    expect(result.arrow).toBe('\u2193');
    expect(result.color).toBe('text-green-400');
  });

  it('returns right arrow for zero', () => {
    const result = getChangeIndicator(0);
    expect(result.arrow).toBe('\u2192');
    expect(result.label).toBe('0%');
  });
});

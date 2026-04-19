import { describe, it, expect, vi, beforeEach } from 'vitest';

describe('Date Range Filtering Tests', () => {
  interface ExportRecord {
    date: Date;
    value: number;
  }

  // Filter records by date range
  const filterByDateRange = (
    records: ExportRecord[],
    startDate: Date,
    endDate: Date
  ): ExportRecord[] => {
    return records.filter((r) => r.date >= startDate && r.date <= endDate);
  };

  // Get weekly summary
  const getWeeklySummary = (records: ExportRecord[]): Map<number, ExportRecord[]> => {
    const weeks = new Map<number, ExportRecord[]>();

    records.forEach((record) => {
      const weekNum = Math.floor(record.date.getDate() / 7) + 1;
      if (!weeks.has(weekNum)) {
        weeks.set(weekNum, []);
      }
      weeks.get(weekNum)!.push(record);
    });

    return weeks;
  };

  beforeEach(() => {
    vi.useFakeTimers();
  });

  it('should filter records by date range', () => {
    const records: ExportRecord[] = [
      { date: new Date('2024-01-01'), value: 100 },
      { date: new Date('2024-01-05'), value: 200 },
      { date: new Date('2024-01-10'), value: 300 },
      { date: new Date('2024-01-15'), value: 400 },
    ];

    const startDate = new Date('2024-01-05');
    const endDate = new Date('2024-01-10');

    const filtered = filterByDateRange(records, startDate, endDate);
    expect(filtered).toHaveLength(2);
    expect(filtered[0].value).toBe(200);
    expect(filtered[1].value).toBe(300);
  });

  it('should return empty array for date range with no records', () => {
    const records: ExportRecord[] = [
      { date: new Date('2024-01-01'), value: 100 },
      { date: new Date('2024-01-05'), value: 200 },
    ];

    const startDate = new Date('2024-02-01');
    const endDate = new Date('2024-02-28');

    const filtered = filterByDateRange(records, startDate, endDate);
    expect(filtered).toHaveLength(0);
  });

  it('should include boundary dates', () => {
    const records: ExportRecord[] = [
      { date: new Date('2024-01-05'), value: 100 },
      { date: new Date('2024-01-10'), value: 200 },
    ];

    const startDate = new Date('2024-01-05');
    const endDate = new Date('2024-01-10');

    const filtered = filterByDateRange(records, startDate, endDate);
    expect(filtered).toHaveLength(2);
  });

  it('should generate weekly summary', () => {
    const records: ExportRecord[] = [
      { date: new Date('2024-01-02'), value: 100 },
      { date: new Date('2024-01-05'), value: 200 },
      { date: new Date('2024-01-10'), value: 300 },
      { date: new Date('2024-01-15'), value: 400 },
    ];

    const summary = getWeeklySummary(records);
    expect(summary.size).toBeGreaterThan(0);
  });
});

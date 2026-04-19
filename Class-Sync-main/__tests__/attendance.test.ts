import { describe, it, expect } from 'vitest';

describe('Attendance Logic Tests', () => {
  interface AttendanceRecord {
    date: Date;
    status: 'PRESENT' | 'ABSENT' | 'LATE' | 'EXCUSED';
  }

  // Calculate attendance percentage
  const calculateAttendancePercentage = (records: AttendanceRecord[]): number => {
    if (records.length === 0) return 0;

    const presentDays = records.filter(
      (r) => r.status === 'PRESENT' || r.status === 'LATE'
    ).length;

    return (presentDays / records.length) * 100;
  };

  it('should calculate attendance percentage correctly', () => {
    const records: AttendanceRecord[] = [
      { date: new Date('2024-01-01'), status: 'PRESENT' },
      { date: new Date('2024-01-02'), status: 'PRESENT' },
      { date: new Date('2024-01-03'), status: 'ABSENT' },
      { date: new Date('2024-01-04'), status: 'LATE' },
    ];

    const percentage = calculateAttendancePercentage(records);
    expect(percentage).toBe(75); // 3 out of 4
  });

  it('should handle 100% attendance', () => {
    const records: AttendanceRecord[] = [
      { date: new Date('2024-01-01'), status: 'PRESENT' },
      { date: new Date('2024-01-02'), status: 'PRESENT' },
    ];

    const percentage = calculateAttendancePercentage(records);
    expect(percentage).toBe(100);
  });

  it('should handle 0% attendance', () => {
    const records: AttendanceRecord[] = [
      { date: new Date('2024-01-01'), status: 'ABSENT' },
      { date: new Date('2024-01-02'), status: 'ABSENT' },
    ];

    const percentage = calculateAttendancePercentage(records);
    expect(percentage).toBe(0);
  });

  it('should handle excused absences', () => {
    const records: AttendanceRecord[] = [
      { date: new Date('2024-01-01'), status: 'PRESENT' },
      { date: new Date('2024-01-02'), status: 'EXCUSED' },
      { date: new Date('2024-01-03'), status: 'ABSENT' },
    ];

    const percentage = calculateAttendancePercentage(records);
    expect(percentage).toBe(33.33333333333333); // Only PRESENT and LATE count
  });

  it('should return 0 for empty records', () => {
    const records: AttendanceRecord[] = [];
    const percentage = calculateAttendancePercentage(records);
    expect(percentage).toBe(0);
  });

  it('should count LATE as present', () => {
    const records: AttendanceRecord[] = [
      { date: new Date('2024-01-01'), status: 'LATE' },
      { date: new Date('2024-01-02'), status: 'LATE' },
    ];

    const percentage = calculateAttendancePercentage(records);
    expect(percentage).toBe(100);
  });
});

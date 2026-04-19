import { describe, it, expect } from 'vitest';

describe('Grade Calculation Tests', () => {
  // Assuming marks are out of 100
  const gradeFromPercentage = (percentage: number): string => {
    if (percentage >= 90) return 'A+';
    if (percentage >= 80) return 'A';
    if (percentage >= 70) return 'B+';
    if (percentage >= 60) return 'B';
    if (percentage >= 50) return 'C+';
    if (percentage >= 40) return 'C';
    if (percentage >= 30) return 'D';
    return 'F';
  };

  it('should assign A+ for >= 90%', () => {
    expect(gradeFromPercentage(95)).toBe('A+');
    expect(gradeFromPercentage(90)).toBe('A+');
  });

  it('should assign A for 80-89%', () => {
    expect(gradeFromPercentage(85)).toBe('A');
    expect(gradeFromPercentage(80)).toBe('A');
  });

  it('should assign B+ for 70-79%', () => {
    expect(gradeFromPercentage(75)).toBe('B+');
    expect(gradeFromPercentage(70)).toBe('B+');
  });

  it('should assign B for 60-69%', () => {
    expect(gradeFromPercentage(65)).toBe('B');
    expect(gradeFromPercentage(60)).toBe('B');
  });

  it('should assign C+ for 50-59%', () => {
    expect(gradeFromPercentage(55)).toBe('C+');
    expect(gradeFromPercentage(50)).toBe('C+');
  });

  it('should assign C for 40-49%', () => {
    expect(gradeFromPercentage(45)).toBe('C');
    expect(gradeFromPercentage(40)).toBe('C');
  });

  it('should assign D for 30-39%', () => {
    expect(gradeFromPercentage(35)).toBe('D');
    expect(gradeFromPercentage(30)).toBe('D');
  });

  it('should assign F for < 30%', () => {
    expect(gradeFromPercentage(25)).toBe('F');
    expect(gradeFromPercentage(0)).toBe('F');
  });

  it('should handle boundary values', () => {
    expect(gradeFromPercentage(89.9)).toBe('A');
    expect(gradeFromPercentage(90.0)).toBe('A+');
  });
});

# Testing Guide - Class Sync

## ✅ Setup Complete

Vitest is now fully configured and ready to use!

### What Was Installed
- **vitest** (v4.1.4) - Fast unit test framework
- **@vitest/ui** - Visual test dashboard
- **happy-dom** - Lightweight DOM environment
- **@testing-library/react** - React component testing
- **@testing-library/jest-dom** - DOM matchers

### Configuration Files Created
1. **vitest.config.ts** - Vitest configuration with React support
2. **vitest.setup.ts** - Test setup with Next.js mocks
3. **__tests__/** directory - Contains all test files

---

## 📊 Current Test Status

### ✅ All Tests Passing (25/25)

| Test File | Tests | Status |
|-----------|-------|--------|
| `auth.test.ts` | 6 tests | ✅ PASS |
| `grades.test.ts` | 9 tests | ✅ PASS |
| `attendance.test.ts` | 6 tests | ✅ PASS |
| `dateFiltering.test.ts` | 4 tests | ✅ PASS |

---

## 🚀 Running Tests

### Run all tests (watch mode)
```bash
npm run test
```

### Run all tests once (CI mode)
```bash
npm run test -- --run
```

### Run with visual UI dashboard
```bash
npm run test:ui
```
Opens dashboard at `http://localhost:51204/__vitest__/`

### Run with coverage report
```bash
npm run test:coverage
```
Generates HTML coverage report in `coverage/`

### Run specific test file
```bash
npm run test -- __tests__/auth.test.ts
```

### Run tests matching a pattern
```bash
npm run test -- --grep "grade"
```

---

## 📝 What's Being Tested

### 1. **Authentication** (`auth.test.ts`)
- ✅ Strong password validation
- ✅ Weak password rejection
- ✅ Password comparison logic
- ✅ Email format validation

### 2. **Grade Calculation** (`grades.test.ts`)
- ✅ A+ (90%+) grade assignment
- ✅ A, B+, B, C+, C, D, F grades
- ✅ Boundary value testing
- ✅ Edge cases

### 3. **Attendance Logic** (`attendance.test.ts`)
- ✅ Attendance percentage calculation
- ✅ PRESENT/ABSENT/LATE/EXCUSED status handling
- ✅ 100% and 0% attendance edge cases
- ✅ Empty records handling

### 4. **Date Range Filtering** (`dateFiltering.test.ts`)
- ✅ Date range filtering
- ✅ Empty result handling
- ✅ Boundary date inclusion
- ✅ Weekly summary generation

---

## 📂 Project Structure

```
Class-Sync-main/
├── __tests__/
│   ├── auth.test.ts           # Authentication tests
│   ├── grades.test.ts         # Grade calculation tests
│   ├── attendance.test.ts     # Attendance logic tests
│   └── dateFiltering.test.ts  # Date range filtering tests
├── vitest.config.ts           # Vitest configuration
├── vitest.setup.ts            # Test environment setup
├── package.json               # Updated with test scripts
└── ...rest of project
```

---

## 🔧 Writing New Tests

Create a new file in `__tests__/` directory:

```typescript
import { describe, it, expect } from 'vitest';

describe('Feature Name', () => {
  it('should do something', () => {
    const result = myFunction();
    expect(result).toBe(expectedValue);
  });

  it('should handle edge case', () => {
    expect(() => myFunction(null)).toThrow();
  });
});
```

### Common Assertion Examples
```typescript
expect(value).toBe(expected);              // Exact equality
expect(array).toHaveLength(3);             // Array length
expect(value).toBeGreaterThan(5);          // Number comparison
expect(() => fn()).toThrow();              // Should throw error
expect(fn).toHaveBeenCalled();             // Mock verification
expect(result).toMatch(/pattern/);         // Regex matching
```

---

## 🎯 Next Steps: Tests to Add

### High Priority
- [ ] **Server Actions** - Test faculty actions (markAttendanceBulk, gradeFromPercentage)
- [ ] **Admin CRUD** - Test department, subject, student, faculty operations
- [ ] **API Routes** - Test attendance export endpoint
- [ ] **Database** - Integration tests with Prisma

### Medium Priority
- [ ] **Components** - Test React components with @testing-library/react
- [ ] **Form Validation** - Test form parsing and validation
- [ ] **Error Handling** - Test error cases and edge conditions
- [ ] **Role-Based Access** - Test permission checks

### Coverage Goals
- Aim for 80%+ code coverage
- Focus on business logic and critical paths
- Test edge cases and error scenarios

---

## 📚 Resources

- [Vitest Documentation](https://vitest.dev/)
- [Testing Library](https://testing-library.com/)
- [Best Practices](https://vitest.dev/guide/best-practices.html)

---

## 💡 Tips

1. **Watch Mode** - Tests re-run when files change
2. **UI Dashboard** - Visual overview of all tests
3. **Debugging** - Use `console.log()` in tests, visible in output
4. **Mocking** - Use `vi.mock()` for external dependencies
5. **Setup Files** - `vitest.setup.ts` runs before each test suite

---

**Status**: ✅ Ready for testing!  
**Last Updated**: 2026-04-18

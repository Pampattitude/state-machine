# Decision: c8 for Code Coverage

**Date**: 2026-01-01  
**Status**: Accepted

## Context
We needed a code coverage tool that works with:
- TypeScript files executed via `tsx`
- Node.js built-in test runner (`node:test`)
- No compilation step (running `.ts` files directly)

## Options Considered

### 1. Istanbul / nyc
- **Pros**: Industry standard, widely used, mature ecosystem
- **Cons**: 
  - Requires code instrumentation (transpilation)
  - Doesn't work well with `tsx` direct execution
  - Heavier setup with configuration files
  - Designed for pre-compiled JavaScript

### 2. c8
- **Pros**:
  - Uses V8's built-in coverage (no instrumentation needed)
  - Works natively with Node.js and `tsx`
  - Zero configuration required
  - Lightweight, fast
  - Works with any test runner
- **Cons**:
  - Slightly less feature-rich than Istanbul

### 3. Jest Coverage
- **Pros**: Built into Jest
- **Cons**: Would require switching test runners, adds dependencies

## Decision
**Chosen: c8**

c8 is the best fit because:
1. It uses V8's native code coverage, requiring no instrumentation
2. Works seamlessly with `tsx` (our TypeScript runner)
3. Works with Node.js built-in test runner (our test framework)
4. Zero configuration - just wrap the test command
5. Aligns with our zero-dependency philosophy for tooling

## Usage
```bash
npm run test:coverage
# Internally runs: c8 --include=src/state-machine.ts tsx --test src/__tests__/**/*.ts
```

## Consequences
- Coverage reports are accurate for TypeScript source
- No additional build/instrumentation step needed
- Fast execution (no overhead from code transformation)

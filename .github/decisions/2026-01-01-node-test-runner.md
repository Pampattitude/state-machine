# Decision: Node.js Built-in Test Runner

**Date**: 2026-01-01  
**Status**: Accepted

## Context
We needed a test framework for the state machine library.

## Options Considered

### 1. Jest
- **Pros**: Feature-rich, popular, good DX
- **Cons**: 
  - Heavy dependency tree
  - Requires configuration for TypeScript
  - Overkill for a small library

### 2. Vitest
- **Pros**: Fast, Jest-compatible API, good TypeScript support
- **Cons**: Additional dependency, configuration needed

### 3. Node.js built-in test runner (`node:test`)
- **Pros**:
  - Zero dependencies
  - Built into Node.js
  - Simple API (`describe`, `it`, `assert`)
  - Works with any TypeScript runner
- **Cons**:
  - Fewer features than Jest/Vitest
  - Less mature ecosystem

## Decision
**Chosen: Node.js built-in test runner**

Aligns with our zero-dependency philosophy. The built-in runner provides everything we need:
- Test organization (`describe`, `it`)
- Assertions (`node:assert`)
- Async support
- Test filtering and reporting

## Usage
```typescript
import { describe, it } from "node:test";
import assert from "node:assert";

describe("Feature", () => {
  it("should work", async () => {
    assert.strictEqual(actual, expected);
  });
});
```

## Consequences
- No test framework dependencies
- Tests run faster (no framework overhead)
- Simple, standard Node.js patterns

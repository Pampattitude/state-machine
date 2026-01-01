# 2026-01-01 - Expanded Test Coverage to 39 Tests

**What was done:**
- Added tests for flexible per-transition context types
- Added tests for Promise-based transitions (not just async/await)
- Added test verifying `break` after first match (only one transition evaluated)
- Added test for null-ish transition values being skipped
- Added test for all transitions returning false
- Removed unnecessary JSDoc comments from state-machine.ts for cleaner code

**Test count**: 33 → 39 tests across 8 suites

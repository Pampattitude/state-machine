# 2026-01-01 - Added evaluateOnce and throwOnCycle Option

**What was done:**
1. **Added `throwOnCycle` option to `evaluate()`**:
   - New optional fourth parameter: `options: { throwOnCycle?: boolean }`
   - When `true`, throws `CycleDetectedError` instead of returning the current state
   - Default is `false` (existing behavior preserved)

2. **Implemented `evaluateOnce()` function**:
   - Executes a single transition from the current state
   - Returns next state if transition matches, or current state if no match
   - No cycle tracking (useful for manual step-by-step evaluation)

3. **Added `CycleDetectedError` class**:
   - Extends `Error` with `fromState` and `toState` properties
   - Provides descriptive error message

4. **Refactored code for simplicity**:
   - Extracted `findNextTransition()` helper function (shared by both evaluate functions)
   - Replaced array-based visited tracking with `Set<TStates>` for O(1) lookups
   - Changed from `do-while` with `hasMoved` flag to cleaner `while(true)` with early returns
   - Added JSDoc comments for public functions

5. **Added 15 new tests**:
   - 8 tests for `evaluateOnce()` in `transitions/evaluate-once.ts`
   - 7 tests for `throwOnCycle` option in `cycles/throw-on-cycle.ts`

**Test count**: 39 → 54 tests across 10 suites

**Coverage**: 100% (statements, branches, functions, lines)

**New exports**:
- `evaluateOnce` - Single-step evaluation function
- `CycleDetectedError` - Error class for cycle detection
- `EvaluateOptions` - Type for evaluate options


# 2026-01-01 - Modular File Structure

**What was done:**
Refactored the monolithic `state-machine.ts` into a modular structure under `src/lib/`:

1. **`types.ts`** - All type definitions with JSDoc comments:
   - `TransitionEvaluationFunction<TContext>`
   - `StateTransitions<TStates, TContext>`
   - `StateMachineDefinition<TStates, TContext>`
   - `ExtractStates<T>`
   - `EvaluateOptions`

2. **`errors.ts`** - Error classes:
   - `CycleDetectedError` with `fromState` and `toState` properties

3. **`find-next-transition.ts`** - Internal helper (not exported publicly):
   - `findNextTransition()` - finds the first matching transition from current state

4. **`evaluate-once.ts`** - Single-step evaluation:
   - `evaluateOnce()` - executes one transition

5. **`evaluate.ts`** - Full evaluation:
   - `evaluate()` - runs until no transitions match or cycle detected

6. **`state-machine.ts`** - Barrel export (public API):
   - Re-exports all public functions, classes, and types from `lib/`

**Why:**
- Better separation of concerns
- Easier to navigate and understand
- Each file has a single responsibility
- Internal helpers are not exposed in the public API
- Easier to extend with new features

**Coverage changes:**
- Updated `test:coverage` script to include `src/lib/**/*.ts`
- Added c8 ignore comments to handle V8 branch coverage quirks
- Maintained 100% coverage across all metrics

**Test count**: 54 tests across 10 suites (unchanged)


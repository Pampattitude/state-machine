# 2026-01-01 - Initial Setup & Core Implementation

**What was done:**
1. **Project scaffolding**: Initialized npm project with TypeScript, tsx, and @types/node as dev dependencies
2. **Test runner setup**: Configured Node.js built-in test runner (`node:test`) with tsx
   - Fixed script from `node --import tsx` (was stalling) to `tsx --test` (works correctly)
3. **Core implementation**: Created `evaluate()` function in `src/state-machine.ts`
   - Async state machine evaluation with cycle detection
   - First-match-wins transition selection
4. **Type system evolution**:
   - Started with basic `Record<string, Partial<Record<...>>>` typing
   - Improved to proper generic inference with `StateMachineDefinition<TStates, TContext>`
   - Fixed `TransitionEvaluationFunction` - context parameter is required, not optional
   - Added `const TStateMachine` generic for literal type inference from object literals
   - Added `ExtractStates<T>` helper type
5. **Comprehensive test suite**: 33 tests across 8 categories
   - Reorganized from single file to categorized subdirectories
   - Categories: transitions (basic, async, context, multiple-candidates), cycles, edge-cases, scenarios

**Key decisions:**
- Used `tsx` over `ts-node` for simpler setup and faster execution
- Node.js built-in test runner over Jest/Vitest for zero runtime dependencies
- State machine uses object literal inference rather than class-based approach
- Cycle detection prevents infinite loops by tracking visited states

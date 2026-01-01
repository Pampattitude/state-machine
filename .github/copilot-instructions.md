# State Machine Library - AI Coding Instructions

## Project Overview
A TypeScript state machine library that evaluates state transitions based on conditional functions. The library supports sync/async transitions, context-based conditions, and automatic cycle detection.

- **Language**: TypeScript (strict mode)
- **Runtime**: Node.js with `tsx` for direct TS execution
- **License**: GPL v3
- **Repository**: https://github.com/Pampattitude/state-machine

## Quick Start Commands
```bash
npm install              # Install dependencies
npm test                 # Run all tests
npm run run              # Run example (src/index.ts)
```

## Project Structure
```
src/
├── state-machine.ts     # Core library - evaluate() function and types
├── index.ts             # Usage example
└── __tests__/
    ├── transitions/     # Basic, async, context, multiple-candidate tests
    ├── cycles/          # Cycle detection tests
    ├── edge-cases/      # Edge cases and different start states
    └── scenarios/       # Real-world workflow examples
```

## Core API

### `evaluate(startState, stateMachine, context)`
Evaluates the state machine from `startState`, following transitions until none match or a cycle is detected.

```typescript
import { evaluate } from "./state-machine";

const stateMachine = {
  start: { step1: (ctx) => ctx.ready },  // Transition if ctx.ready is true
  step1: { end: async (ctx) => true },   // Async transitions supported
  end: {},                                // Terminal state (no transitions)
};

const finalState = await evaluate("start", stateMachine, { ready: true });
```

### Type Definitions
- `TransitionEvaluationFunction<TContext>` - `(context: TContext) => boolean | PromiseLike<boolean>`
- `StateTransitions<TStates, TContext>` - Partial mapping of states to transition functions
- `StateMachineDefinition<TStates, TContext>` - All states as keys, each with optional transitions
- `ExtractStates<T>` - Helper to extract state union from a state machine type

## Key Behaviors
1. **First-match wins**: When multiple transitions exist, the first one returning `true` is taken
2. **Cycle detection**: Tracks visited states; stops if about to revisit a previous state
3. **Context passing**: Same context object passed to all transition functions
4. **Type inference**: State names inferred from the state machine object literal

## Testing
Uses Node.js built-in test runner (`node:test`) with `tsx`:
- Import `describe`, `it` from `node:test`
- Import `assert` from `node:assert`
- Tests organized by category in subdirectories

### Test Categories
| Directory | Coverage |
|-----------|----------|
| `transitions/` | basic.ts, async.ts, context.ts, multiple-candidates.ts |
| `cycles/` | cycle-detection.ts |
| `edge-cases/` | edge-cases.ts (single state, large machines, undefined functions) |
| `scenarios/` | real-world.ts (order processing, auth, document approval, game AI) |

## Code Conventions
- Use `assert.strictEqual()` over `assert.ok()` for clarity
- Transition functions can define their own context parameter types
- State machines defined as object literals for type inference
- Empty object `{}` for terminal states with no outgoing transitions

## Development Notes
- `tsx` runs TypeScript directly without compilation step
- `tsconfig.json` configured for ES2022, NodeNext modules, strict mode
- No external runtime dependencies - zero dependency core

---

## Project History

> **Note to AI agents**: When making significant changes, add an entry below to help future agents understand the project's evolution. Include date, what was done, and why.

### 2026-01-01 - Expanded Test Coverage to 39 Tests
**What was done:**
- Added tests for flexible per-transition context types
- Added tests for Promise-based transitions (not just async/await)
- Added test verifying `break` after first match (only one transition evaluated)
- Added test for null-ish transition values being skipped
- Added test for all transitions returning false
- Removed unnecessary JSDoc comments from state-machine.ts for cleaner code

**Test count**: 33 → 39 tests across 8 suites

### 2026-01-01 - Flexible Per-Transition Context Types
**What was done:**
- Removed unified `TContext` generic from all type definitions
- Changed `TransitionEvaluationFunction` to accept `any` context, allowing each transition to define its own parameter type
- Updated `evaluate()` to accept `object` instead of a specific `TContext`

**Why:**
- Enables different context shapes per transition (e.g., `{moveToStep2: boolean}` for one, `{done: boolean}` for another)
- More flexible for real-world workflows where different transitions need different data
- Trade-off: Less type safety at the `evaluate()` call site, but more flexibility in state machine definition

**Example of new pattern:**
```typescript
const stateMachine = {
  start: { step1: async () => true },                                // No context
  step1: { step2: (ctx: {moveToStep2: boolean}) => ctx.moveToStep2 }, // Own context type  
  step2: { end: (ctx: {done: boolean}) => ctx.done },                 // Different context
  end: {},
};
```

### 2026-01-01 - Initial Setup & Core Implementation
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

*This file will be updated as the project develops and patterns emerge.*
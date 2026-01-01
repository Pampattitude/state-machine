# State Machine Library - AI Coding Instructions

## ⚠️ CRITICAL: Always Update Project History
**After completing ANY significant change, you MUST add an entry to the Project History section at the bottom of this file.** This includes: adding features, fixing bugs, changing types, adding tests, modifying scripts, or any other meaningful work. No exceptions.

## ⚠️ CRITICAL: Always Document Technical Decisions
**When choosing between libraries, tools, or architectural approaches, you MUST add a decision record to `.github/decisions/`** with format `YYYY-MM-DD-short-description.md`. Document: context, options considered, decision made, and consequences.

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
npm run test:coverage    # Run tests with coverage report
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

## Technical Decisions

> **Note to AI agents**: When choosing between libraries, tools, or approaches, you MUST add a decision record to `.github/decisions/` with format `YYYY-MM-DD-short-description.md`.

Decision records are stored in [.github/decisions/](.github/decisions/) with one file per decision:
- [2026-01-01-c8-for-coverage.md](decisions/2026-01-01-c8-for-coverage.md) - Why c8 over nyc/Istanbul
- [2026-01-01-tsx-over-ts-node.md](decisions/2026-01-01-tsx-over-ts-node.md) - Why tsx over ts-node
- [2026-01-01-node-test-runner.md](decisions/2026-01-01-node-test-runner.md) - Why Node.js built-in test runner

*Add new entries to the top of this list when creating new decision files.*

---

## Project History

> **Note to AI agents**: When making significant changes, you MUST add a new file to `.github/history/` with the format `YYYY-MM-DD-short-description.md`. See existing files for examples.

History entries are stored in [.github/history/](.github/history/) with one file per entry:
- [2026-01-01-100-percent-coverage.md](history/2026-01-01-100-percent-coverage.md) - Achieved 100% code coverage
- [2026-01-01-code-coverage.md](history/2026-01-01-code-coverage.md) - Added code coverage reporting
- [2026-01-01-expanded-test-coverage.md](history/2026-01-01-expanded-test-coverage.md) - Expanded to 39 tests
- [2026-01-01-flexible-context-types.md](history/2026-01-01-flexible-context-types.md) - Per-transition context types
- [2026-01-01-initial-setup.md](history/2026-01-01-initial-setup.md) - Initial project setup

*Add new entries to the top of this list when creating new history files.*
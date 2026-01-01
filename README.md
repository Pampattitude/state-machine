# State Machine

A TypeScript state machine library that evaluates state transitions based on conditional functions. Supports sync/async transitions, context-based conditions, and automatic cycle detection.

[![License: GPL v3](https://img.shields.io/badge/License-GPLv3-blue.svg)](https://www.gnu.org/licenses/gpl-3.0)

## Features

- **Type-safe** - Full TypeScript support with inferred state types
- **Async/sync transitions** - Transition functions can be synchronous or return Promises
- **Context-aware** - Pass context data to transition evaluation functions
- **Cycle detection** - Automatically detects and handles cycles to prevent infinite loops
- **Zero runtime dependencies** - Lightweight and fast

## Installation

```bash
npm install state-machine
```

## Quick Start

```typescript
import { evaluate } from "state-machine";

const stateMachine = {
  idle: {
    running: (ctx) => ctx.shouldStart,
  },
  running: {
    idle: (ctx) => ctx.shouldStop,
    completed: (ctx) => ctx.isFinished,
  },
  completed: {},
};

const context = { shouldStart: true, shouldStop: false, isFinished: false };
const finalState = await evaluate("idle", stateMachine, context);
// finalState === "running"
```

## API

### `evaluate(startState, stateMachine, context, options?)`

Evaluates the state machine from `startState`, following transitions until no condition matches or a cycle is detected.

```typescript
const finalState = await evaluate("start", stateMachine, context);
```

**Parameters:**
- `startState` - The initial state to begin evaluation from
- `stateMachine` - Object defining states and their transitions
- `context` - Data passed to transition evaluation functions
- `options` - Optional configuration
  - `throwOnCycle` - If `true`, throws `CycleDetectedError` when a cycle is detected (default: `false`)

**Returns:** Promise resolving to the final state after evaluation.

### `evaluateOnce(currentState, stateMachine, context)`

Executes a single transition from the current state. Useful for step-by-step evaluation.

```typescript
let state = "start";
state = await evaluateOnce(state, stateMachine, context); // Execute one transition
state = await evaluateOnce(state, stateMachine, context); // Execute another
```

### `CycleDetectedError`

Error thrown when `throwOnCycle: true` and a cycle is detected.

```typescript
import { evaluate, CycleDetectedError } from "state-machine";

try {
  await evaluate("start", stateMachine, context, { throwOnCycle: true });
} catch (error) {
  if (error instanceof CycleDetectedError) {
    console.log(`Cycle: ${error.fromState} -> ${error.toState}`);
  }
}
```

## Defining State Machines

A state machine is an object where:
- Keys are state names
- Values are objects mapping target states to transition functions
- Transition functions receive the context and return `boolean` or `Promise<boolean>`
- Empty objects `{}` represent terminal states

```typescript
const orderStateMachine = {
  pending: {
    paid: (ctx) => ctx.paymentReceived,
    cancelled: (ctx) => ctx.userCancelled,
  },
  paid: {
    shipped: (ctx) => ctx.hasStock,
    refunded: (ctx) => !ctx.hasStock,
  },
  shipped: {
    delivered: (ctx) => ctx.isDelivered,
  },
  delivered: {},  // Terminal state
  cancelled: {},  // Terminal state
  refunded: {},   // Terminal state
};
```

## Behaviors

1. **First-match wins** - When multiple transitions exist, the first one returning `true` is taken
2. **Cycle detection** - Tracks visited states and stops before revisiting (unless `throwOnCycle` is set)
3. **Terminal states** - Evaluation stops at states with no outgoing transitions

## Development

```bash
npm install        # Install dependencies
npm test           # Run tests
npm run test:coverage  # Run tests with coverage
npm run build      # Build for production
npm run lint       # Check for linting errors
npm run format     # Format code
```

## License

GPL-3.0 - see [LICENSE](LICENSE) for details.

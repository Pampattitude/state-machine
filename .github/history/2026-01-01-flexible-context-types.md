# 2026-01-01 - Flexible Per-Transition Context Types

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

/**
 * State Machine Library
 *
 * A TypeScript state machine library that evaluates state transitions
 * based on conditional functions. Supports sync/async transitions,
 * context-based conditions, and automatic cycle detection.
 *
 * @packageDocumentation
 */

// Core functions
export { evaluate } from "./lib/evaluate";
export { evaluateOnce } from "./lib/evaluate-once";

// Error classes
export { CycleDetectedError } from "./lib/errors";

// Type definitions
export type {
  TransitionEvaluationFunction,
  StateTransitions,
  StateMachineDefinition,
  ExtractStates,
  EvaluateOptions,
} from "./lib/types";


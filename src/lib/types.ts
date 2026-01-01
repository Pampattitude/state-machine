/* c8 ignore start - type definitions */

/**
 * A function that evaluates whether a transition should occur.
 * Receives the current context and returns true/false (sync or async).
 */
export type TransitionEvaluationFunction<TContext> = (context: TContext) => boolean | PromiseLike<boolean>;

/**
 * Maps state names to their transition evaluation functions.
 * Each key is a potential target state, and the value is the function that determines if the transition should occur.
 */
export type StateTransitions<TStates extends string, TContext> = {
  [K in TStates]?: TransitionEvaluationFunction<TContext>;
};

/**
 * Defines a complete state machine with all states and their possible transitions.
 * Each state maps to its outgoing transitions (or an empty object for terminal states).
 */
export type StateMachineDefinition<TStates extends string, TContext> = {
  [K in TStates]: StateTransitions<TStates, TContext>;
};

/**
 * Helper type to extract the state union type from a state machine definition.
 */
export type ExtractStates<T> = T extends StateMachineDefinition<infer S, unknown> ? S : never;

/**
 * Options for the evaluate function.
 */
export type EvaluateOptions = {
  /** If true, throws CycleDetectedError when a cycle is detected. Default: false */
  throwOnCycle?: boolean;
};

/* c8 ignore stop */

/* c8 ignore start - imports */
import type { StateMachineDefinition } from "./types";
import { findNextTransition } from "./find-next-transition";
/* c8 ignore stop */

/**
 * Evaluates a single transition from the current state.
 * Returns the next state if a transition is taken, or the current state if no transition matches.
 *
 * Unlike `evaluate()`, this function does not track visited states or detect cycles.
 * It's useful for step-by-step evaluation or when you need manual control over transitions.
 *
 * @param currentState - The state to evaluate transitions from
 * @param stateMachine - The state machine definition
 * @param context - The context object passed to transition functions
 * @returns The next state if a transition matches, or the current state otherwise
 */
/* c8 ignore next 5 - generic type parameters */
export const evaluateOnce = async <
  TContext,
  const TStateMachine extends StateMachineDefinition<string, TContext>,
  TStates extends string = Extract<keyof TStateMachine, string>,
>(
  currentState: TStates,
  stateMachine: TStateMachine & StateMachineDefinition<TStates, TContext>,
  context: TContext
): Promise<TStates> => {
  const nextState = await findNextTransition(currentState, stateMachine, context);
  return nextState ?? currentState;
};

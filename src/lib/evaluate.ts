/* c8 ignore start - imports */
import type { StateMachineDefinition, EvaluateOptions } from "./types";
import { CycleDetectedError } from "./errors";
import { findNextTransition } from "./find-next-transition";
/* c8 ignore stop */

/**
 * Evaluates the state machine from the start state until no more transitions match or a cycle is detected.
 *
 * The function follows transitions by evaluating each transition function with the provided context.
 * The first transition that returns true is taken (first-match-wins).
 *
 * By default, cycles cause the function to return the current state before the cycle would occur.
 * Set `options.throwOnCycle` to true to throw a CycleDetectedError instead.
 *
 * @param startState - The initial state to begin evaluation from
 * @param stateMachine - The state machine definition
 * @param context - The context object passed to transition functions
 * @param options - Optional configuration (e.g., throwOnCycle)
 * @returns The final state after all possible transitions have been evaluated
 * @throws {CycleDetectedError} If throwOnCycle is true and a cycle is detected
 */
/* c8 ignore next 5 - generic type parameters */
export const evaluate = async <
  TContext,
  const TStateMachine extends StateMachineDefinition<string, TContext>,
  TStates extends string = Extract<keyof TStateMachine, string>,
>(
  startState: TStates,
  stateMachine: TStateMachine & StateMachineDefinition<TStates, TContext>,
  context: TContext,
  options: EvaluateOptions = {}
): Promise<TStates> => {
  const { throwOnCycle = false } = options;
  let currentState: TStates = startState;
  const visitedStates = new Set<TStates>([currentState]);

  while (true) {
    const nextState = await findNextTransition(currentState, stateMachine, context);

    if (nextState === null) {
      return currentState;
    }

    if (visitedStates.has(nextState)) {
      if (throwOnCycle) {
        throw new CycleDetectedError(currentState, nextState);
      }
      return currentState;
    }

    visitedStates.add(nextState);
    currentState = nextState;
  }
};

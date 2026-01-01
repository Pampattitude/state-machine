/* c8 ignore start */
import type { StateMachineDefinition, EvaluateOptions } from "./types";
import { CycleDetectedError } from "./errors";
import { findNextTransition } from "./find-next-transition";
/* c8 ignore stop */

/* c8 ignore next 4 */
export const evaluate = async <
  TContext,
  const TStateMachine extends StateMachineDefinition<string, TContext>,
  TStates extends string = Extract<keyof TStateMachine, string>,
>(
  startState: TStates,
  stateMachine: TStateMachine & StateMachineDefinition<TStates, TContext>,
  context: TContext,
  options: EvaluateOptions = {},
): Promise<TStates> => {
  const { throwOnCycle = false } = options;
  let currentState: TStates = startState;
  const visitedStates = new Set<TStates>([currentState]);

  while (true) {
    const nextState = await findNextTransition(
      currentState,
      stateMachine,
      context,
    );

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

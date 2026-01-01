/* c8 ignore start */
import type { StateMachineDefinition, StateTransitions } from "./types";
/* c8 ignore stop */

/* c8 ignore next 4 */
export const findNextTransition = async <
  TContext,
  TStateMachine extends StateMachineDefinition<string, TContext>,
  TStates extends string = Extract<keyof TStateMachine, string>,
>(
  currentState: TStates,
  stateMachine: TStateMachine & StateMachineDefinition<TStates, TContext>,
  context: TContext,
): Promise<TStates | null> => {
  const currentTransitions = stateMachine[currentState] as StateTransitions<
    TStates,
    TContext
  >;

  for (const candidateNextState in currentTransitions) {
    const evaluationFunction =
      currentTransitions[candidateNextState as TStates];
    if (!evaluationFunction) {
      continue;
    }

    const canMove = await evaluationFunction(context);
    if (canMove) {
      return candidateNextState as TStates;
    }
  }

  return null;
};

/* c8 ignore next - imports */
import type { StateMachineDefinition, StateTransitions } from "./types";

/**
 * Finds the next valid transition from the current state.
 * Returns the next state if a transition is found, or null if no valid transition exists.
 * @internal
 */
/* c8 ignore next 5 - generic type parameters */
export const findNextTransition = async <
  TContext,
  TStateMachine extends StateMachineDefinition<string, TContext>,
  TStates extends string = Extract<keyof TStateMachine, string>,
>(
  currentState: TStates,
  stateMachine: TStateMachine & StateMachineDefinition<TStates, TContext>,
  context: TContext
): Promise<TStates | null> => {
  const currentTransitions = stateMachine[currentState] as StateTransitions<TStates, TContext>;

  for (const candidateNextState in currentTransitions) {
    const evaluationFunction = currentTransitions[candidateNextState as TStates];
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

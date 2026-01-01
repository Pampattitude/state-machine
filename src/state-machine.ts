/* c8 ignore start - type definitions */
type TransitionEvaluationFunction = (context: any) => boolean | PromiseLike<boolean>;

type StateTransitions<TStates extends string> = {
  [K in TStates]?: TransitionEvaluationFunction;
};

type StateMachineDefinition<TStates extends string> = {
  [K in TStates]: StateTransitions<TStates>;
};

type ExtractStates<T> = T extends StateMachineDefinition<infer S> ? S : never;
/* c8 ignore stop */

/* c8 ignore next 4 - generic type parameters */
export const evaluate = async <
  const TStateMachine extends StateMachineDefinition<string>,
  TStates extends string = Extract<keyof TStateMachine, string>,
>(
  startState: TStates,
  stateMachine: TStateMachine & StateMachineDefinition<TStates>,
  context: object
): Promise<TStates> => {
  let hasMoved = false;
  let currentState: TStates = startState;
  const previousStates: TStates[] = [currentState];

  do {
    hasMoved = false;

    const currentTransitions = stateMachine[currentState] as StateTransitions<TStates>;
    for (const candidateNextState in currentTransitions) {
      const typedCandidateNextState = candidateNextState as TStates;
      const evaluationFunction = currentTransitions[typedCandidateNextState];
      if (!evaluationFunction) {
        continue;
      }

      const canMove = await evaluationFunction(context);

      if (canMove) {
        if (previousStates.includes(typedCandidateNextState)) {
          return currentState;
        }

        previousStates.push(typedCandidateNextState);
        currentState = typedCandidateNextState;
        hasMoved = true;
        break;
      }
    }
  } while (hasMoved);

  return currentState;
};

export type { TransitionEvaluationFunction, StateTransitions, StateMachineDefinition, ExtractStates };

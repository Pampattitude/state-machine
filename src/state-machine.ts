type TransitionEvaluationFunction<TContext extends object> = (
  context: TContext
) => boolean | PromiseLike<boolean>;

type StateTransitions<TStates extends string, TContext extends object> = {
  [K in TStates]?: TransitionEvaluationFunction<TContext>;
};

type StateMachineDefinition<TStates extends string, TContext extends object> = {
  [K in TStates]: StateTransitions<TStates, TContext>;
};

type ExtractStates<T> = T extends StateMachineDefinition<infer S, object> ? S : never;

/**
 * Evaluates a state machine starting from the given state.
 * Follows transitions until no more transitions are possible or a cycle is detected.
 *
 * @param startState - The initial state to begin evaluation from
 * @param stateMachine - The state machine definition
 * @param context - Context object passed to transition evaluation functions
 * @returns The final state after evaluation completes
 */
export const evaluate = async <
  TContext extends object,
  const TStateMachine extends StateMachineDefinition<string, TContext>,
  TStates extends string = Extract<keyof TStateMachine, string>,
>(
  startState: TStates,
  stateMachine: TStateMachine & StateMachineDefinition<TStates, TContext>,
  context: TContext
): Promise<TStates> => {
  let hasMoved = false;
  let currentState: TStates = startState;
  const previousStates: TStates[] = [currentState];

  do {
    hasMoved = false;

    const currentTransitions = stateMachine[currentState] as StateTransitions<TStates, TContext>;
    for (const candidateNextState in currentTransitions) {
      const typedCandidateNextState = candidateNextState as TStates;
      const evaluationFunction = currentTransitions[typedCandidateNextState];
      if (!evaluationFunction) {
        continue;
      }

      const canMove = await evaluationFunction(context);

      if (canMove) {
        if (previousStates.includes(typedCandidateNextState)) {
          // Already went through this state, exiting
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

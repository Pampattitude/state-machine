/**
 * A function that evaluates whether a transition should occur.
 * Each transition can define its own context requirements.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type TransitionEvaluationFunction = (context: any) => boolean | PromiseLike<boolean>;

/**
 * Defines the transitions for a single state.
 * Keys are target state names, values are evaluation functions.
 */
type StateTransitions<TStates extends string> = {
  [K in TStates]?: TransitionEvaluationFunction;
};

/**
 * A complete state machine definition.
 * All possible states must be defined as top-level keys.
 * Each state can have transitions to any subset of other states.
 */
type StateMachineDefinition<TStates extends string> = {
  [K in TStates]: StateTransitions<TStates>;
};

/**
 * Extracts the state names from a state machine definition.
 */
type ExtractStates<T> = T extends StateMachineDefinition<infer S> ? S : never;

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

type TransitionEvaluationFunction<TContext extends object> = (
  context?: TContext
) => boolean | PromiseLike<(context?: TContext) => boolean>;

export const evaluate = async <
  TContext extends object,
  TStateMachine extends Record<string, Partial<Record<keyof TStateMachine, TransitionEvaluationFunction<TContext>>>>
>(
  startState: keyof TStateMachine,
  stateMachine: TStateMachine,
  context: TContext
): Promise<keyof TStateMachine> => {
  let hasMoved = false;
  let currentState = startState;
  let previousStates = [currentState];

  do {
    hasMoved = false;
    
    for (const candidateNextState in stateMachine[currentState]) {
        const typedCandidateNextState = candidateNextState as unknown as keyof TStateMachine;
      const evaluationFunction = stateMachine[currentState][typedCandidateNextState];
      if (!evaluationFunction) {
        continue ;
      }
      
      const canMove = await evaluationFunction(context);

      if (canMove) {
        if (previousStates.includes(typedCandidateNextState)) {
          // Already went through this state, exiting
          hasMoved = false;
          return currentState;
        }

        previousStates.push(typedCandidateNextState);
        currentState = typedCandidateNextState;
        hasMoved = true;
      }
    }
  } while (hasMoved);

  return currentState;
};

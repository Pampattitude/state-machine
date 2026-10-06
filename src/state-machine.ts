import * as z from "zod";

type Awaitable<T> = T | PromiseLike<T>;

type TransitionEvaluationFunction<TContext> = (
  context: TContext,
) => Awaitable<boolean>;

export const evaluate = async <
  TContext,
  TStateMachine extends Record<
    string,
    Partial<Record<keyof TStateMachine, TransitionEvaluationFunction<TContext>>>
  >,
>(
  startState: keyof TStateMachine,
  stateMachine: TStateMachine,
  context: TContext,
): Promise<keyof TStateMachine> => {
  let hasMoved = false;
  let currentState = startState;
  let previousStates = [currentState];

  do {
    const candidateNextState = await evaluateOnce(
      startState,
      stateMachine,
      context,
    );
    if (previousStates.includes(candidateNextState)) {
      // Already went through this state, exiting
      return currentState;
    }

    previousStates.push(candidateNextState);
    currentState = candidateNextState;
  } while (true);
  
  return currentState as never;
};

export const evaluateOnce = async <
  TContext,
  TStateMachine extends Record<
    string,
    Partial<Record<keyof TStateMachine, TransitionEvaluationFunction<TContext>>>
  >,
>(
  startState: keyof TStateMachine,
  stateMachine: TStateMachine,
  context: TContext,
): Promise<keyof TStateMachine> => {
  let currentState = startState;

  for (const candidateNextState in stateMachine[currentState]) {
    const evaluationFunction = stateMachine[currentState][candidateNextState];
    if (!evaluationFunction) {
      continue;
    }

    const result = await evaluationFunction(context);
    if (result === true) {
      return candidateNextState;
    }
  }
  return startState;
};

export const trans = <TSchema extends z.ZodObject, TContext extends object>(
  schema: TSchema,
  callback: TransitionEvaluationFunction<z.infer<TSchema>>,
): TransitionEvaluationFunction<TContext> => {
  return (context?: TContext): Awaitable<boolean> => {
    const schemaResult = schema.safeParse(context);
    if (!schemaResult.success) {
      // TODO(2026-10-05): warning output for caller
      return false;
    }
    if (!schemaResult.data) {
      return false;
    }

    return callback(schemaResult.data);
  };
};

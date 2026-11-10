import * as z from "zod";

type Awaitable<T> = T | PromiseLike<T>;

type Result = { result: true } | { result: false; reason: Error } | boolean;

type TransitionEvaluationFunction<TContext, TResult> = (
  context: TContext,
) => Awaitable<TResult>;

export const evaluate = async <
  TContext,
  TStateMachine extends Record<
    string,
    Partial<
      Record<
        keyof TStateMachine,
        TransitionEvaluationFunction<TContext, Result>
      >
    >
  >,
>(
  startState: keyof TStateMachine,
  stateMachine: TStateMachine,
  context: TContext,
): Promise<{
  state: keyof TStateMachine;
  history: Array<keyof TStateMachine>;
}> => {
  let hasMoved = false;
  let currentState = startState;
  let previousStates = [currentState];

  do {
    currentState = await evaluateOnce(currentState, stateMachine, context);

    if (previousStates.includes(currentState)) {
      // Already went through this state, exiting
      return { state: currentState, history: previousStates };
    }

    previousStates.push(currentState);
  } while (true);

  return null as never;
};

export const evaluateOnce = async <
  TContext,
  TStateMachine extends Record<
    string,
    Partial<
      Record<
        keyof TStateMachine,
        TransitionEvaluationFunction<TContext, Result>
      >
    >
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
    if (typeof result === "boolean") {
      if (result === true) {
        return candidateNextState;
      }
    } else if (result.result === true) {
      return candidateNextState;
    }
  }
  return startState;
};

export const trans = <TSchema extends z.ZodObject, TContext extends object>(
  schema: TSchema,
  callback: TransitionEvaluationFunction<z.infer<TSchema>, boolean>,
): TransitionEvaluationFunction<TContext, Result> => {
  return async (
    context?: TContext,
  ): Promise<{ result: true } | { result: false; reason: Error }> => {
    const schemaResult = schema.safeParse(context);
    if (!schemaResult.success) {
      // TODO(2026-10-05): warning output for caller
      return { result: false, reason: schemaResult.error };
    }
    if (!schemaResult.data) {
      return {
        result: false,
        reason: new Error(
          `\`${schemaResult.data}\` returned from schema parse`,
          {
            cause: {
              context,
            },
          },
        ),
      };
    }

    const result = await callback(schemaResult.data);
    if (result !== true) {
      return {
        result: false,
        reason: new Error(`Callback returned \`false\``),
      }; // TODO: not good
    }
    return { result: true };
  };
};

/* c8 ignore start */
export type TransitionEvaluationFunction<TContext> = (
  context: TContext,
) => boolean | PromiseLike<boolean>;

export type StateTransitions<TStates extends string, TContext> = {
  [K in TStates]?: TransitionEvaluationFunction<TContext>;
};

export type StateMachineDefinition<TStates extends string, TContext> = {
  [K in TStates]: StateTransitions<TStates, TContext>;
};

export type ExtractStates<T> =
  T extends StateMachineDefinition<infer S, unknown> ? S : never;

export type EvaluateOptions = {
  throwOnCycle?: boolean;
};
/* c8 ignore stop */

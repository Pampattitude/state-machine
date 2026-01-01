/* c8 ignore start */
import type { StateMachineDefinition } from "./types";
import { findNextTransition } from "./find-next-transition";
/* c8 ignore stop */

/* c8 ignore next 4 */
export const evaluateOnce = async <
  TContext,
  const TStateMachine extends StateMachineDefinition<string, TContext>,
  TStates extends string = Extract<keyof TStateMachine, string>,
>(
  currentState: TStates,
  stateMachine: TStateMachine & StateMachineDefinition<TStates, TContext>,
  context: TContext,
): Promise<TStates> => {
  const nextState = await findNextTransition(
    currentState,
    stateMachine,
    context,
  );
  return nextState ?? currentState;
};

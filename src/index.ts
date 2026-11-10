import * as z from "zod";

import { evaluate, trans } from "./state-machine";

const schemas = {
  start: z.object({
    skipToStep2: z.boolean(),
  }),
  step2: z.object({
    moveToStep2: z.boolean(),
  }),
  end: z.object({
    done: z.boolean().nonoptional(),
  }),
};

type Context = z.infer<typeof schemas.start> &
  z.infer<typeof schemas.step2> &
  z.infer<typeof schemas.end>;
const stateMachine = {
  start: {
    step2: trans(schemas.start, (obj) => obj.skipToStep2 === true),
    step1: trans(schemas.start, (_) => true),
  },
  step1: {
    step2: trans(schemas.step2, (obj) => obj.moveToStep2 === true),
  },
  step2: { end: trans(schemas.end, async (obj) => obj.done === true) },
  end: {},
};

const evaluateStateMachine = (
  currentState: keyof typeof stateMachine,
  context: Context,
): ReturnType<typeof evaluate<Context, typeof stateMachine>> => {
  return evaluate(currentState, stateMachine, context);
};

const main = async () => {
  const tests: Array<{ start: keyof typeof stateMachine; context: Context }> = [
    {
      start: "start",
      context: { skipToStep2: false, moveToStep2: false, done: true },
    },
    {
      start: "step1",
      context: { skipToStep2: true, moveToStep2: true, done: true },
    },
    {
      start: "step1",
      context: { skipToStep2: false, moveToStep2: true, done: false },
    },
    {
      start: "start",
      context: { skipToStep2: false, moveToStep2: true, done: true },
    },
    {
      start: "start",
      context: { skipToStep2: true, moveToStep2: false, done: false },
    },
  ];

  for (const test of tests) {
    console.log({
      start: test.start,
      context: test.context,
      next: await evaluateStateMachine(test.start, test.context),
    });
  }
};

main().catch(console.error);

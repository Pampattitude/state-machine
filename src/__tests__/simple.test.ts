import assert from "assert";
import { test } from "node:test";
import * as z from "zod";

import { evaluate, trans } from "../state-machine";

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
    step1: () => true,
  },
  step1: {
    step2: trans(schemas.step2, (obj) => obj.moveToStep2 === true),
  },
  step2: { end: trans(schemas.end, async (obj) => obj.done === true) },
  end: {},
};

test("should move to `step1` then stop", async () => {
  const test = {
    start: "start" as const,
    context: { skipToStep2: false, moveToStep2: false, done: false },
  };
  const expected = { state: "step1", history: ["start", "step1"] };

  const result = await evaluate(test.start, stateMachine, test.context);

  assert.deepEqual(result, expected);
});

test("should move to `step2` then stop", async () => {
  const test = {
    start: "start" as const,
    context: { skipToStep2: false, moveToStep2: true, done: false },
  };
  const expected = { state: "step2", history: ["start", "step1", "step2"] };

  const result = await evaluate(test.start, stateMachine, test.context);

  assert.deepEqual(result, expected);
});

test("should skip to `step2` then stop", async () => {
  const test = {
    start: "start" as const,
    context: { skipToStep2: true, moveToStep2: false, done: false },
  };
  const expected = { state: "step2", history: ["start", "step2"] };

  const result = await evaluate(test.start, stateMachine, test.context);

  assert.deepEqual(result, expected);
});

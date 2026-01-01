import { describe, it } from "node:test";
import assert from "node:assert";
import { evaluateOnce } from "../../state-machine";

describe("evaluateOnce - single transition evaluation", () => {
  it("should execute only one transition even when chain is possible", async () => {
    const context = {};
    const stateMachine = {
      start: { step1: () => true },
      step1: { step2: () => true },
      step2: { end: () => true },
      end: {},
    };

    const result = await evaluateOnce("start", stateMachine, context);

    assert.strictEqual(result, "step1");
  });

  it("should stay at current state if no transition matches", async () => {
    const context = {};
    const stateMachine = {
      start: { step1: () => false },
      step1: {},
    };

    const result = await evaluateOnce("start", stateMachine, context);

    assert.strictEqual(result, "start");
  });

  it("should stay at terminal state with no transitions", async () => {
    const context = {};
    const stateMachine = {
      start: { end: () => true },
      end: {},
    };

    const result = await evaluateOnce("end", stateMachine, context);

    assert.strictEqual(result, "end");
  });

  it("should use context in single transition", async () => {
    const context = { shouldMove: true };
    const stateMachine = {
      start: { step1: (ctx: { shouldMove: boolean }) => ctx.shouldMove },
      step1: {},
    };

    const result = await evaluateOnce("start", stateMachine, context);

    assert.strictEqual(result, "step1");
  });

  it("should handle async transition in single step", async () => {
    const context = {};
    const stateMachine = {
      start: { step1: async () => true },
      step1: {},
    };

    const result = await evaluateOnce("start", stateMachine, context);

    assert.strictEqual(result, "step1");
  });

  it("should take first matching transition when multiple exist", async () => {
    const context = {};
    const stateMachine = {
      start: {
        first: () => true,
        second: () => true,
      },
      first: {},
      second: {},
    };

    const result = await evaluateOnce("start", stateMachine, context);

    assert.strictEqual(result, "first");
  });

  it("should skip to second transition if first returns false", async () => {
    const context = {};
    const stateMachine = {
      start: {
        first: () => false,
        second: () => true,
      },
      first: {},
      second: {},
    };

    const result = await evaluateOnce("start", stateMachine, context);

    assert.strictEqual(result, "second");
  });

  it("should allow transitioning to previously visited state (no cycle tracking)", async () => {
    const context = {};
    const stateMachine = {
      stateA: { stateB: () => true },
      stateB: { stateA: () => true },
    };

    // First step: A -> B
    const step1 = await evaluateOnce("stateA", stateMachine, context);
    assert.strictEqual(step1, "stateB");

    // Second step: B -> A (would be a cycle in full evaluate, but allowed in evaluateOnce)
    const step2 = await evaluateOnce(step1, stateMachine, context);
    assert.strictEqual(step2, "stateA");
  });
});

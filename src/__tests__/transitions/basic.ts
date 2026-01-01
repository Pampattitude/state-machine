import { describe, it } from "node:test";
import assert from "node:assert";
import { evaluate } from "../../state-machine";

describe("Basic transitions", () => {
  it("should stay at start state when no transitions are defined", async () => {
    const context = {};
    const stateMachine = {
      start: {},
    };

    const result = await evaluate("start", stateMachine, context);

    assert.strictEqual(result, "start");
  });

  it("should transition to next state when condition returns true", async () => {
    const context = {};
    const stateMachine = {
      start: { end: () => true },
      end: {},
    };

    const result = await evaluate("start", stateMachine, context);

    assert.strictEqual(result, "end");
  });

  it("should not transition when condition returns false", async () => {
    const context = {};
    const stateMachine = {
      start: { end: () => false },
      end: {},
    };

    const result = await evaluate("start", stateMachine, context);

    assert.strictEqual(result, "start");
  });

  it("should follow a chain of transitions", async () => {
    const context = {};
    const stateMachine = {
      start: { step1: () => true },
      step1: { step2: () => true },
      step2: { end: () => true },
      end: {},
    };

    const result = await evaluate("start", stateMachine, context);

    assert.strictEqual(result, "end");
  });

  it("should stop at intermediate state when transition condition fails", async () => {
    const context = {};
    const stateMachine = {
      start: { step1: () => true },
      step1: { step2: () => false },
      step2: { end: () => true },
      end: {},
    };

    const result = await evaluate("start", stateMachine, context);

    assert.strictEqual(result, "step1");
  });
});

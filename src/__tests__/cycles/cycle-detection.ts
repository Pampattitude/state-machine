import { describe, it } from "node:test";
import assert from "node:assert";
import { evaluate } from "../../state-machine";

describe("Cycle detection", () => {
  it("should detect and stop at simple cycle (A -> B -> A)", async () => {
    const context = {};
    const stateMachine = {
      stateA: { stateB: () => true },
      stateB: { stateA: () => true },
    };

    const result = await evaluate("stateA", stateMachine, context);

    assert.strictEqual(result, "stateB");
  });

  it("should detect cycle returning to start state", async () => {
    const context = {};
    const stateMachine = {
      start: { middle: () => true },
      middle: { start: () => true },
    };

    const result = await evaluate("start", stateMachine, context);

    assert.strictEqual(result, "middle");
  });

  it("should detect longer cycle (A -> B -> C -> A)", async () => {
    const context = {};
    const stateMachine = {
      stateA: { stateB: () => true },
      stateB: { stateC: () => true },
      stateC: { stateA: () => true },
    };

    const result = await evaluate("stateA", stateMachine, context);

    assert.strictEqual(result, "stateC");
  });

  it("should handle cycle after linear progression", async () => {
    const context = {};
    const stateMachine = {
      start: { step1: () => true },
      step1: { step2: () => true },
      step2: { step1: () => true },
      end: {},
    };

    const result = await evaluate("start", stateMachine, context);

    assert.strictEqual(result, "step2");
  });

  it("should not falsely detect cycle when revisiting is blocked by condition", async () => {
    let visitCount = 0;
    const context = {};
    const stateMachine = {
      start: { middle: () => true },
      middle: {
        end: () => {
          visitCount++;
          return visitCount >= 1;
        },
      },
      end: {},
    };

    const result = await evaluate("start", stateMachine, context);

    assert.strictEqual(result, "end");
  });
});

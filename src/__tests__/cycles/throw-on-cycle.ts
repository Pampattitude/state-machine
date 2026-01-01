import { describe, it } from "node:test";
import assert from "node:assert";
import { evaluate, CycleDetectedError } from "../../state-machine";

describe("throwOnCycle option", () => {
  it("should throw CycleDetectedError when throwOnCycle is true and cycle is detected", async () => {
    const context = {};
    const stateMachine = {
      stateA: { stateB: () => true },
      stateB: { stateA: () => true },
    };

    await assert.rejects(
      async () =>
        evaluate("stateA", stateMachine, context, { throwOnCycle: true }),
      (error: CycleDetectedError) => {
        assert.strictEqual(error instanceof CycleDetectedError, true);
        assert.strictEqual(error.name, "CycleDetectedError");
        assert.strictEqual(error.fromState, "stateB");
        assert.strictEqual(error.toState, "stateA");
        assert.strictEqual(
          error.message,
          'Cycle detected: attempted transition from "stateB" to "stateA" which was already visited',
        );
        return true;
      },
    );
  });

  it("should not throw when throwOnCycle is false (default behavior)", async () => {
    const context = {};
    const stateMachine = {
      stateA: { stateB: () => true },
      stateB: { stateA: () => true },
    };

    const result = await evaluate("stateA", stateMachine, context, {
      throwOnCycle: false,
    });

    assert.strictEqual(result, "stateB");
  });

  it("should not throw when throwOnCycle is omitted (default behavior)", async () => {
    const context = {};
    const stateMachine = {
      stateA: { stateB: () => true },
      stateB: { stateA: () => true },
    };

    const result = await evaluate("stateA", stateMachine, context);

    assert.strictEqual(result, "stateB");
  });

  it("should throw on longer cycle when throwOnCycle is true", async () => {
    const context = {};
    const stateMachine = {
      stateA: { stateB: () => true },
      stateB: { stateC: () => true },
      stateC: { stateA: () => true },
    };

    await assert.rejects(
      async () =>
        evaluate("stateA", stateMachine, context, { throwOnCycle: true }),
      (error: CycleDetectedError) => {
        assert.strictEqual(error instanceof CycleDetectedError, true);
        assert.strictEqual(error.fromState, "stateC");
        assert.strictEqual(error.toState, "stateA");
        return true;
      },
    );
  });

  it("should throw when trying to return to start state", async () => {
    const context = {};
    const stateMachine = {
      start: { middle: () => true },
      middle: { start: () => true },
    };

    await assert.rejects(
      async () =>
        evaluate("start", stateMachine, context, { throwOnCycle: true }),
      (error: CycleDetectedError) => {
        assert.strictEqual(error.fromState, "middle");
        assert.strictEqual(error.toState, "start");
        return true;
      },
    );
  });

  it("should complete normally without throwing when no cycle exists", async () => {
    const context = {};
    const stateMachine = {
      start: { step1: () => true },
      step1: { step2: () => true },
      step2: { end: () => true },
      end: {},
    };

    const result = await evaluate("start", stateMachine, context, {
      throwOnCycle: true,
    });

    assert.strictEqual(result, "end");
  });

  it("should work with empty options object", async () => {
    const context = {};
    const stateMachine = {
      stateA: { stateB: () => true },
      stateB: { stateA: () => true },
    };

    const result = await evaluate("stateA", stateMachine, context, {});

    assert.strictEqual(result, "stateB");
  });
});

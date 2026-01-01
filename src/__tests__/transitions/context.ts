import { describe, it } from "node:test";
import assert from "node:assert";
import { evaluate } from "../../state-machine";

describe("Context-based transitions", () => {
  it("should use context to determine transition", async () => {
    const context = { shouldProceed: true };
    const stateMachine = {
      start: { end: (ctx: typeof context) => ctx.shouldProceed },
      end: {},
    };

    const result = await evaluate("start", stateMachine, context);

    assert.strictEqual(result, "end");
  });

  it("should not transition when context condition is false", async () => {
    const context = { shouldProceed: false };
    const stateMachine = {
      start: { end: (ctx: typeof context) => ctx.shouldProceed },
      end: {},
    };

    const result = await evaluate("start", stateMachine, context);

    assert.strictEqual(result, "start");
  });

  it("should handle complex context conditions", async () => {
    const context = { value: 10, threshold: 5 };
    const stateMachine = {
      start: { high: (ctx: typeof context) => ctx.value > ctx.threshold },
      high: { end: () => true },
      low: { end: () => true },
      end: {},
    };

    const result = await evaluate("start", stateMachine, context);

    assert.strictEqual(result, "end");
  });

  it("should handle nested context properties", async () => {
    const context = { user: { isAdmin: true, level: 5 } };
    const stateMachine = {
      start: {
        admin: (ctx: typeof context) => ctx.user.isAdmin && ctx.user.level >= 5,
      },
      admin: { end: () => true },
      end: {},
    };

    const result = await evaluate("start", stateMachine, context);

    assert.strictEqual(result, "end");
  });

  it("should support different context types per transition", async () => {
    const stateMachine = {
      start: { step1: async () => true },
      step1: {
        step2: (ctx: { moveToStep2: boolean }) => ctx.moveToStep2 === true,
      },
      step2: { end: (ctx: { done: boolean }) => ctx.done === true },
      end: {},
    };

    // First evaluation with empty context
    const result1 = await evaluate("start", stateMachine, {});
    assert.strictEqual(result1, "step1");

    // Second evaluation with moveToStep2 context
    const result2 = await evaluate("step1", stateMachine, {
      moveToStep2: true,
    });
    assert.strictEqual(result2, "step2");

    // Third evaluation with done context
    const result3 = await evaluate("step2", stateMachine, { done: true });
    assert.strictEqual(result3, "end");
  });

  it("should handle transitions that ignore context", async () => {
    const stateMachine = {
      start: { end: () => true },
      end: {},
    };

    const result = await evaluate("start", stateMachine, {
      anyData: "ignored",
    });

    assert.strictEqual(result, "end");
  });
});

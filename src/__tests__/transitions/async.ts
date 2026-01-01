import { describe, it } from "node:test";
import assert from "node:assert";
import { evaluate } from "../../state-machine";

describe("Async transitions", () => {
  it("should handle async transition functions", async () => {
    const context = {};
    const stateMachine = {
      start: { end: async () => true },
      end: {},
    };

    const result = await evaluate("start", stateMachine, context);

    assert.strictEqual(result, "end");
  });

  it("should handle async transition returning false", async () => {
    const context = {};
    const stateMachine = {
      start: { end: async () => false },
      end: {},
    };

    const result = await evaluate("start", stateMachine, context);

    assert.strictEqual(result, "start");
  });

  it("should handle delayed async transitions", async () => {
    const context = {};
    const stateMachine = {
      start: {
        end: async () => {
          await new Promise((resolve) => setTimeout(resolve, 10));
          return true;
        },
      },
      end: {},
    };

    const result = await evaluate("start", stateMachine, context);

    assert.strictEqual(result, "end");
  });

  it("should handle mixed sync and async transitions", async () => {
    const context = {};
    const stateMachine = {
      start: { step1: () => true },
      step1: { step2: async () => true },
      step2: { end: () => true },
      end: {},
    };

    const result = await evaluate("start", stateMachine, context);

    assert.strictEqual(result, "end");
  });
});

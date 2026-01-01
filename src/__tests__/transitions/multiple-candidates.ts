import { describe, it } from "node:test";
import assert from "node:assert";
import { evaluate } from "../../state-machine";

describe("Multiple transition candidates", () => {
  it("should take the first matching transition", async () => {
    const context = {};
    const stateMachine = {
      start: {
        first: () => true,
        second: () => true,
      },
      first: {},
      second: {},
    };

    const result = await evaluate("start", stateMachine, context);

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

    const result = await evaluate("start", stateMachine, context);

    assert.strictEqual(result, "second");
  });

  it("should stay if all transition conditions fail", async () => {
    const context = {};
    const stateMachine = {
      start: {
        first: () => false,
        second: () => false,
        third: () => false,
      },
      first: {},
      second: {},
      third: {},
    };

    const result = await evaluate("start", stateMachine, context);

    assert.strictEqual(result, "start");
  });

  it("should handle conditional branching based on context", async () => {
    const context = { path: "A" as "A" | "B" };
    const stateMachine = {
      start: {
        pathA: (ctx: typeof context) => ctx.path === "A",
        pathB: (ctx: typeof context) => ctx.path === "B",
      },
      pathA: { end: () => true },
      pathB: { end: () => true },
      end: {},
    };

    const result = await evaluate("start", stateMachine, context);

    assert.strictEqual(result, "end");
  });
});

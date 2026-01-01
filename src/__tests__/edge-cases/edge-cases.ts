import { describe, it } from "node:test";
import assert from "node:assert";
import { evaluate } from "../../state-machine";

describe("Starting from different states", () => {
  it("should start from a middle state", async () => {
    const context = {};
    const stateMachine = {
      start: { middle: () => true },
      middle: { end: () => true },
      end: {},
    };

    const result = await evaluate("middle", stateMachine, context);

    assert.strictEqual(result, "end");
  });

  it("should start from end state and stay there", async () => {
    const context = {};
    const stateMachine = {
      start: { middle: () => true },
      middle: { end: () => true },
      end: {},
    };

    const result = await evaluate("end", stateMachine, context);

    assert.strictEqual(result, "end");
  });
});

describe("Edge cases", () => {
  it("should handle empty context object", async () => {
    const context = {};
    const stateMachine = {
      start: { end: () => true },
      end: {},
    };

    const result = await evaluate("start", stateMachine, context);

    assert.strictEqual(result, "end");
  });

  it("should handle single state machine", async () => {
    const context = { value: 1 };
    const stateMachine = {
      only: {},
    };

    const result = await evaluate("only", stateMachine, context);

    assert.strictEqual(result, "only");
  });

  it("should handle state with undefined transition function gracefully", async () => {
    const context = {};
    const stateMachine = {
      start: { next: undefined as unknown as () => boolean, end: () => true },
      next: {},
      end: {},
    };

    const result = await evaluate("start", stateMachine, context);

    assert.strictEqual(result, "end");
  });

  it("should handle large state machine", async () => {
    const context = {};
    const stateMachine = {
      s1: { s2: () => true },
      s2: { s3: () => true },
      s3: { s4: () => true },
      s4: { s5: () => true },
      s5: { s6: () => true },
      s6: { s7: () => true },
      s7: { s8: () => true },
      s8: { s9: () => true },
      s9: { s10: () => true },
      s10: {},
    };

    const result = await evaluate("s1", stateMachine, context);

    assert.strictEqual(result, "s10");
  });

  it("should handle many transition candidates from single state", async () => {
    const context = { target: 5 };
    const stateMachine = {
      start: {
        t1: (ctx: typeof context) => ctx.target === 1,
        t2: (ctx: typeof context) => ctx.target === 2,
        t3: (ctx: typeof context) => ctx.target === 3,
        t4: (ctx: typeof context) => ctx.target === 4,
        t5: (ctx: typeof context) => ctx.target === 5,
        t6: (ctx: typeof context) => ctx.target === 6,
      },
      t1: {},
      t2: {},
      t3: {},
      t4: {},
      t5: {},
      t6: {},
    };

    const result = await evaluate("start", stateMachine, context);

    assert.strictEqual(result, "t5");
  });

  it("should handle state with all transitions returning false", async () => {
    const context = {};
    const stateMachine = {
      start: {
        a: () => false,
        b: () => false,
        c: () => false,
      },
      a: {},
      b: {},
      c: {},
    };

    const result = await evaluate("start", stateMachine, context);

    assert.strictEqual(result, "start");
  });

  it("should break out of transition loop after first match", async () => {
    let callCount = 0;
    const context = {};
    const stateMachine = {
      start: {
        first: () => {
          callCount++;
          return true;
        },
        second: () => {
          callCount++;
          return true;
        },
      },
      first: {},
      second: {},
    };

    await evaluate("start", stateMachine, context);

    assert.strictEqual(callCount, 1);
  });

  it("should handle Promise-based transitions", async () => {
    const context = {};
    const stateMachine = {
      start: {
        end: () => Promise.resolve(true),
      },
      end: {},
    };

    const result = await evaluate("start", stateMachine, context);

    assert.strictEqual(result, "end");
  });

  it("should handle null-ish transition values by skipping them", async () => {
    const context = {};
    const stateMachine = {
      start: {
        skipped: null as unknown as () => boolean,
        end: () => true,
      },
      skipped: {},
      end: {},
    };

    const result = await evaluate("start", stateMachine, context);

    assert.strictEqual(result, "end");
  });
});

import { describe, it } from "node:test";
import assert from "node:assert";
import { evaluate } from "../../state-machine";

describe("Real-world scenarios", () => {
  it("should handle order processing workflow", async () => {
    const context = {
      isPaid: true,
      hasStock: true,
      isShipped: false,
    };
    const stateMachine = {
      pending: {
        paid: (ctx: typeof context) => ctx.isPaid,
        cancelled: () => false,
      },
      paid: {
        processing: (ctx: typeof context) => ctx.hasStock,
        refunded: (ctx: typeof context) => !ctx.hasStock,
      },
      processing: {
        shipped: (ctx: typeof context) => ctx.isShipped,
      },
      shipped: {
        delivered: () => false,
      },
      delivered: {},
      cancelled: {},
      refunded: {},
    };

    const result = await evaluate("pending", stateMachine, context);

    assert.strictEqual(result, "processing");
  });

  it("should handle user authentication flow", async () => {
    const context = {
      hasCredentials: true,
      isValid: true,
      requires2FA: false,
    };
    const stateMachine = {
      anonymous: {
        authenticating: (ctx: typeof context) => ctx.hasCredentials,
      },
      authenticating: {
        twoFactor: (ctx: typeof context) => ctx.isValid && ctx.requires2FA,
        authenticated: (ctx: typeof context) => ctx.isValid && !ctx.requires2FA,
        failed: (ctx: typeof context) => !ctx.isValid,
      },
      twoFactor: {
        authenticated: () => false,
        failed: () => false,
      },
      authenticated: {},
      failed: {},
    };

    const result = await evaluate("anonymous", stateMachine, context);

    assert.strictEqual(result, "authenticated");
  });

  it("should handle document approval workflow", async () => {
    const context = {
      isReviewed: true,
      isApproved: true,
      needsRevision: false,
    };
    const stateMachine = {
      draft: { submitted: () => true },
      submitted: {
        underReview: (ctx: typeof context) => ctx.isReviewed,
      },
      underReview: {
        approved: (ctx: typeof context) => ctx.isApproved,
        rejected: (ctx: typeof context) =>
          !ctx.isApproved && !ctx.needsRevision,
        revision: (ctx: typeof context) => ctx.needsRevision,
      },
      revision: { submitted: () => true },
      approved: { published: () => true },
      published: {},
      rejected: {},
    };

    const result = await evaluate("draft", stateMachine, context);

    assert.strictEqual(result, "published");
  });

  it("should handle game character state machine", async () => {
    const context = {
      health: 50,
      isAttacked: false,
      hasTarget: true,
      isInRange: true,
    };
    const stateMachine = {
      idle: {
        dead: (ctx: typeof context) => ctx.health <= 0,
        hurt: (ctx: typeof context) => ctx.isAttacked,
        chasing: (ctx: typeof context) => ctx.hasTarget && !ctx.isInRange,
        attacking: (ctx: typeof context) => ctx.hasTarget && ctx.isInRange,
      },
      chasing: {
        attacking: (ctx: typeof context) => ctx.isInRange,
        idle: (ctx: typeof context) => !ctx.hasTarget,
      },
      attacking: {
        chasing: (ctx: typeof context) => !ctx.isInRange,
        idle: (ctx: typeof context) => !ctx.hasTarget,
      },
      hurt: {
        dead: (ctx: typeof context) => ctx.health <= 0,
        idle: () => true,
      },
      dead: {},
    };

    const result = await evaluate("idle", stateMachine, context);

    assert.strictEqual(result, "attacking");
  });
});

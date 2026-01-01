/* c8 ignore start */
/**
 * Error thrown when a cycle is detected during state machine evaluation
 * and the throwOnCycle option is enabled.
 */
export class CycleDetectedError extends Error {
  constructor(
    /** The state from which the cyclic transition was attempted */
    public readonly fromState: string,
    /** The state that would have caused the cycle (already visited) */
    public readonly toState: string
  ) {
    super(`Cycle detected: attempted transition from "${fromState}" to "${toState}" which was already visited`);
    this.name = "CycleDetectedError";
  }
}
/* c8 ignore stop */

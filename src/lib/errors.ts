/* c8 ignore start */
export class CycleDetectedError extends Error {
  constructor(
    public readonly fromState: string,
    public readonly toState: string,
  ) {
    super(
      `Cycle detected: attempted transition from "${fromState}" to "${toState}" which was already visited`,
    );
    this.name = "CycleDetectedError";
  }
}
/* c8 ignore stop */

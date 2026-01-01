# Decision: tsx over ts-node

**Date**: 2026-01-01  
**Status**: Accepted

## Context
We needed a way to run TypeScript files directly without a compilation step.

## Options Considered

### 1. ts-node
- **Pros**: Well-established, widely used
- **Cons**: 
  - Slower startup time
  - More complex configuration
  - Issues with ESM modules
  - Heavier dependency tree

### 2. tsx
- **Pros**:
  - Fast (uses esbuild under the hood)
  - Works out of the box with ESM and CommonJS
  - Simple CLI, minimal configuration
  - Supports Node.js test runner flags
- **Cons**:
  - Newer, less established

### 3. Direct compilation (tsc + node)
- **Pros**: Standard approach
- **Cons**: Requires build step, output directory management

## Decision
**Chosen: tsx**

tsx provides the fastest and simplest TypeScript execution for development. It just works without configuration headaches.

## Consequences
- Instant TypeScript execution
- No build step required for development
- Works seamlessly with `--test` flag for Node.js test runner

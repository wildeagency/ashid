import { describe, it, expect } from 'vitest';
import config from '../vitest.config';

// The vitest config states its worker width; a default run sizes from CPU count at ~1 GB a
// worker (shared box hit 17 GB swap 2026-11-16). Fails if the cap is dropped or set above 4.
describe('vitest worker width', () => {
  it('caps threads and forks at 4 or fewer', () => {
    const pool = (config as any).test?.poolOptions;
    expect(pool?.threads?.maxThreads).toBeGreaterThanOrEqual(1);
    expect(pool?.threads?.maxThreads).toBeLessThanOrEqual(4);
    expect(pool?.forks?.maxForks).toBeGreaterThanOrEqual(1);
    expect(pool?.forks?.maxForks).toBeLessThanOrEqual(4);
  });
});

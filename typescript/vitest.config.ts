import { defineConfig } from 'vitest/config';

export const WIDTH = Number(process.env.VITEST_MAX_WORKERS) || 2;

export default defineConfig({
  test: {
    // Width is stated, never inherited: the default sizes from CPU count at ~1 GB a worker, and
    // default width pushed the shared box to 17 GB swap 2026-11-16. Widen per run: VITEST_MAX_WORKERS=6.
    // vitest 1.x reads poolOptions (threads or forks pool); 3.x also reads maxWorkers.
    poolOptions: {
      threads: { maxThreads: WIDTH, minThreads: 1 },
      forks: { maxForks: WIDTH, minForks: 1 },
    },
    globals: true,
    environment: 'node',
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: [
        'node_modules/',
        'dist/',
        'test/',
        '**/*.test.ts',
        '**/*.config.ts',
      ],
    },
  },
});

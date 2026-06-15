import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // Exclude Playwright e2e specs — those are run via playwright, not vitest
    exclude: ['e2e/**', 'node_modules/**'],
    passWithNoTests: true,
  },
});

import {expect, it} from '@jest/globals';

// Passes ~50% of the time
it('flaky: randomly passes or fails', () => {
  const value = Math.random();
  expect(value).toBeGreaterThan(0.5);
});

// Always fails
it('always fails', () => {
  expect(true).toBe(false);
});

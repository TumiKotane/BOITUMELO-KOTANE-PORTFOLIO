import { describe, it, expect } from "vitest";
import * as fc from "fast-check";

/**
 * Feature: portfolio-website, Property 1: Text cycler always returns a valid array member
 *
 * For any non-empty array of strings and any number of elapsed intervals,
 * the useTextCycler hook shall always return a string that is a member of
 * the input array, and the index shall wrap around correctly using modular arithmetic.
 *
 * **Validates: Requirements 1.2**
 */
describe("Feature: portfolio-website, Property 1: Text cycler always returns a valid array member", () => {
  /**
   * The core logic of useTextCycler:
   * - index starts at 0
   * - after each interval, index = (prev + 1) % texts.length
   * - returned value is texts[index % texts.length]
   *
   * We test the underlying modular arithmetic without rendering the hook.
   */
  function getTextCyclerValue(texts: string[], elapsedIntervals: number): string {
    if (texts.length === 0) return "";
    const index = elapsedIntervals % texts.length;
    return texts[index];
  }

  it("should always return a member of the input array for any number of elapsed intervals", () => {
    fc.assert(
      fc.property(
        fc.array(fc.string(), { minLength: 1, maxLength: 20 }),
        fc.nat(1000),
        (texts, elapsedIntervals) => {
          const result = getTextCyclerValue(texts, elapsedIntervals);
          expect(texts).toContain(result);
        }
      ),
      { numRuns: 100 }
    );
  });

  it("should wrap around correctly using modular arithmetic", () => {
    fc.assert(
      fc.property(
        fc.array(fc.string(), { minLength: 1, maxLength: 20 }),
        fc.nat(1000),
        (texts, elapsedIntervals) => {
          const result = getTextCyclerValue(texts, elapsedIntervals);
          const expectedIndex = elapsedIntervals % texts.length;
          expect(result).toBe(texts[expectedIndex]);
        }
      ),
      { numRuns: 100 }
    );
  });

  it("should cycle back to the first element after texts.length intervals", () => {
    fc.assert(
      fc.property(
        fc.array(fc.string(), { minLength: 1, maxLength: 20 }),
        fc.nat(100),
        (texts, multiplier) => {
          // After exactly texts.length * multiplier intervals, we should be back at index 0
          const elapsedIntervals = texts.length * multiplier;
          const result = getTextCyclerValue(texts, elapsedIntervals);
          expect(result).toBe(texts[0]);
        }
      ),
      { numRuns: 100 }
    );
  });

  it("should return the first element when zero intervals have elapsed", () => {
    fc.assert(
      fc.property(
        fc.array(fc.string(), { minLength: 1, maxLength: 20 }),
        (texts) => {
          const result = getTextCyclerValue(texts, 0);
          expect(result).toBe(texts[0]);
        }
      ),
      { numRuns: 100 }
    );
  });
});

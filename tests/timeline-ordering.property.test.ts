import { describe, it, expect } from "vitest";
import * as fc from "fast-check";
import { sortTimelineEntries } from "@/utils/sortTimelineEntries";
import { TimelineItem } from "@/types";

/**
 * Feature: portfolio-website, Property 7: Timeline ordering invariant
 *
 * For any list of timeline items containing both work and education entries,
 * the rendered order shall place all work entries before all education entries,
 * and within each group entries shall appear in reverse chronological order
 * (i.e., the relative order from the input is preserved — stable sort).
 *
 * Validates: Requirements 6.1, 7.4
 */

const timelineItemArb: fc.Arbitrary<TimelineItem> = fc.record({
  type: fc.constantFrom("work" as const, "education" as const),
  title: fc.string({ minLength: 1, maxLength: 50 }),
  organization: fc.string({ minLength: 1, maxLength: 50 }),
  dateRange: fc.string({ minLength: 1, maxLength: 30 }),
  description: fc.string({ minLength: 1, maxLength: 150 }),
});

describe("Feature: portfolio-website, Property 7: Timeline ordering invariant", () => {
  it("all work entries appear before all education entries in sorted output", () => {
    fc.assert(
      fc.property(
        fc.array(timelineItemArb, { minLength: 1, maxLength: 20 }),
        (items) => {
          const sorted = sortTimelineEntries(items);

          // Find the index of the last work entry and the first education entry
          let lastWorkIndex = -1;
          let firstEducationIndex = sorted.length;

          sorted.forEach((item, index) => {
            if (item.type === "work") {
              lastWorkIndex = index;
            }
            if (item.type === "education" && index < firstEducationIndex) {
              firstEducationIndex = index;
            }
          });

          // If both types exist, all work entries must come before all education entries
          if (lastWorkIndex !== -1 && firstEducationIndex !== sorted.length) {
            expect(lastWorkIndex).toBeLessThan(firstEducationIndex);
          }
        }
      ),
      { numRuns: 100 }
    );
  });

  it("relative order of work entries is preserved (stable sort)", () => {
    fc.assert(
      fc.property(
        fc.array(timelineItemArb, { minLength: 1, maxLength: 20 }),
        (items) => {
          const sorted = sortTimelineEntries(items);

          // Extract work entries from original and sorted arrays
          const originalWorkEntries = items.filter((item) => item.type === "work");
          const sortedWorkEntries = sorted.filter((item) => item.type === "work");

          // The work entries should appear in the same relative order
          expect(sortedWorkEntries).toEqual(originalWorkEntries);
        }
      ),
      { numRuns: 100 }
    );
  });

  it("relative order of education entries is preserved (stable sort)", () => {
    fc.assert(
      fc.property(
        fc.array(timelineItemArb, { minLength: 1, maxLength: 20 }),
        (items) => {
          const sorted = sortTimelineEntries(items);

          // Extract education entries from original and sorted arrays
          const originalEducationEntries = items.filter(
            (item) => item.type === "education"
          );
          const sortedEducationEntries = sorted.filter(
            (item) => item.type === "education"
          );

          // The education entries should appear in the same relative order
          expect(sortedEducationEntries).toEqual(originalEducationEntries);
        }
      ),
      { numRuns: 100 }
    );
  });

  it("sorted output contains exactly the same items as input (no items lost or added)", () => {
    fc.assert(
      fc.property(
        fc.array(timelineItemArb, { minLength: 0, maxLength: 20 }),
        (items) => {
          const sorted = sortTimelineEntries(items);

          // Same length
          expect(sorted.length).toBe(items.length);

          // Same items (by reference)
          const sortedSet = new Set(sorted);
          const inputSet = new Set(items);
          expect(sortedSet.size).toBe(inputSet.size);

          items.forEach((item) => {
            expect(sorted).toContain(item);
          });
        }
      ),
      { numRuns: 100 }
    );
  });
});

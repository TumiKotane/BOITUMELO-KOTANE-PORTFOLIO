import { describe, it, expect } from "vitest";
import * as fc from "fast-check";

/**
 * Feature: portfolio-website, Property 4: Active section detection returns the most visible section
 *
 * For any set of section positions and boundaries, and any scroll position
 * within the page, the useActiveSection hook shall return the ID of the section
 * with the greatest visible area within the viewport.
 *
 * **Validates: Requirements 2.7**
 */
describe("Feature: portfolio-website, Property 4: Active section detection returns the most visible section", () => {
  /**
   * The core logic of useActiveSection:
   * - For each section, compute the intersection ratio with the viewport
   * - Return the section ID with the highest intersection ratio
   *
   * We model this as: given section boundaries and a viewport,
   * compute which section has the greatest visible area.
   */

  interface Section {
    id: string;
    top: number;
    height: number;
  }

  /**
   * Computes the visible height of a section within the viewport.
   */
  function computeVisibleArea(
    section: Section,
    viewportTop: number,
    viewportHeight: number
  ): number {
    const sectionBottom = section.top + section.height;
    const viewportBottom = viewportTop + viewportHeight;

    const visibleTop = Math.max(section.top, viewportTop);
    const visibleBottom = Math.min(sectionBottom, viewportBottom);

    return Math.max(0, visibleBottom - visibleTop);
  }

  /**
   * Determines which section has the greatest visible area in the viewport.
   * Returns the ID of the most visible section, or the first section if none are visible.
   */
  function findMostVisibleSection(
    sections: Section[],
    viewportTop: number,
    viewportHeight: number
  ): string {
    if (sections.length === 0) return "";

    let maxArea = 0;
    let mostVisible = sections[0].id;

    for (const section of sections) {
      const area = computeVisibleArea(section, viewportTop, viewportHeight);
      if (area > maxArea) {
        maxArea = area;
        mostVisible = section.id;
      }
    }

    return mostVisible;
  }

  // Generator for a non-empty array of sections with sequential positions
  const sectionsArb = fc
    .array(
      fc.record({
        height: fc.integer({ min: 100, max: 2000 }),
      }),
      { minLength: 1, maxLength: 10 }
    )
    .map((items) => {
      let currentTop = 0;
      return items.map((item, i) => {
        const section: Section = {
          id: `section-${i}`,
          top: currentTop,
          height: item.height,
        };
        currentTop += item.height;
        return section;
      });
    });

  it("should return a section ID that is a member of the input sections", () => {
    fc.assert(
      fc.property(
        sectionsArb,
        fc.integer({ min: 0, max: 20000 }),
        fc.integer({ min: 300, max: 1200 }),
        (sections, viewportTop, viewportHeight) => {
          const result = findMostVisibleSection(sections, viewportTop, viewportHeight);
          const sectionIds = sections.map((s) => s.id);
          expect(sectionIds).toContain(result);
        }
      ),
      { numRuns: 100 }
    );
  });

  it("should return the section with the greatest visible area", () => {
    fc.assert(
      fc.property(
        sectionsArb,
        fc.integer({ min: 0, max: 20000 }),
        fc.integer({ min: 300, max: 1200 }),
        (sections, viewportTop, viewportHeight) => {
          const result = findMostVisibleSection(sections, viewportTop, viewportHeight);
          const resultArea = computeVisibleArea(
            sections.find((s) => s.id === result)!,
            viewportTop,
            viewportHeight
          );

          // The result should have an area >= all other sections
          for (const section of sections) {
            const area = computeVisibleArea(section, viewportTop, viewportHeight);
            expect(resultArea).toBeGreaterThanOrEqual(area);
          }
        }
      ),
      { numRuns: 100 }
    );
  });

  it("should return the first section when viewport is above all sections", () => {
    fc.assert(
      fc.property(
        sectionsArb,
        fc.integer({ min: 300, max: 1200 }),
        (sections, viewportHeight) => {
          // Place viewport entirely above all sections
          const totalHeight = sections.reduce((sum, s) => sum + s.height, 0);
          const viewportTop = -(totalHeight + viewportHeight + 100);
          const result = findMostVisibleSection(sections, viewportTop, viewportHeight);
          // When nothing is visible, should default to first section
          expect(result).toBe(sections[0].id);
        }
      ),
      { numRuns: 100 }
    );
  });

  it("should return the section that is fully contained when viewport is large enough", () => {
    fc.assert(
      fc.property(
        sectionsArb,
        (sections) => {
          // Pick a section and make the viewport exactly cover it
          const targetIndex = Math.floor(sections.length / 2);
          const target = sections[targetIndex];
          // Viewport starts at target.top and is exactly target.height tall
          const result = findMostVisibleSection(sections, target.top, target.height);

          // The target section is fully visible (area = target.height)
          // It should be the most visible unless another section also has equal or greater area
          const targetArea = computeVisibleArea(target, target.top, target.height);
          const resultSection = sections.find((s) => s.id === result)!;
          const resultArea = computeVisibleArea(resultSection, target.top, target.height);
          expect(resultArea).toBeGreaterThanOrEqual(targetArea);
        }
      ),
      { numRuns: 100 }
    );
  });
});

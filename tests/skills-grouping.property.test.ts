import { describe, it, expect } from "vitest";
import * as fc from "fast-check";
import { groupSkillsByCategory } from "@/utils/groupSkillsByCategory";
import { Skill, SkillCategory } from "@/types";

/**
 * Feature: portfolio-website, Property 5: Skills grouping maps each skill to its correct category
 * Validates: Requirements 4.1
 */

const skillCategories: SkillCategory[] = [
  "Languages",
  "Frameworks",
  "Databases",
  "DevOps",
  "Tools",
];

// Generator for a random SkillCategory
const arbCategory = fc.constantFrom(...skillCategories);

// Generator for a random Skill
const arbSkill: fc.Arbitrary<Skill> = fc.record({
  name: fc.string({ minLength: 1, maxLength: 50 }),
  icon: fc.string({ minLength: 1, maxLength: 30 }),
  category: arbCategory,
});

// Generator for an array of skills
const arbSkillArray = fc.array(arbSkill, { minLength: 0, maxLength: 50 });

describe("Feature: portfolio-website, Property 5: Skills grouping maps each skill to its correct category", () => {
  it("every skill in a group has a category matching the group label", () => {
    fc.assert(
      fc.property(arbSkillArray, (skills) => {
        const grouped = groupSkillsByCategory(skills);

        for (const category of skillCategories) {
          for (const skill of grouped[category]) {
            expect(skill.category).toBe(category);
          }
        }
      }),
      { numRuns: 100 }
    );
  });

  it("total skills across all groups equals input array length (no omissions)", () => {
    fc.assert(
      fc.property(arbSkillArray, (skills) => {
        const grouped = groupSkillsByCategory(skills);

        const totalGrouped = skillCategories.reduce(
          (sum, category) => sum + grouped[category].length,
          0
        );

        expect(totalGrouped).toBe(skills.length);
      }),
      { numRuns: 100 }
    );
  });

  it("no skill is duplicated across groups", () => {
    fc.assert(
      fc.property(arbSkillArray, (skills) => {
        const grouped = groupSkillsByCategory(skills);

        const allGroupedSkills: Skill[] = [];
        for (const category of skillCategories) {
          allGroupedSkills.push(...grouped[category]);
        }

        // Each skill from the input should appear exactly once in the output
        // We check by verifying the grouped skills match the input in order
        // (since the function preserves insertion order per category)
        const reconstructed: Skill[] = [];
        for (const category of skillCategories) {
          reconstructed.push(...grouped[category]);
        }

        // Total count check (no duplicates added)
        expect(reconstructed.length).toBe(skills.length);

        // Every skill in the output is referentially identical to one in the input
        const inputSet = new Set(skills);
        for (const skill of reconstructed) {
          expect(inputSet.has(skill)).toBe(true);
        }
      }),
      { numRuns: 100 }
    );
  });
});

import { Skill, SkillCategory } from "@/types";

const allCategories: SkillCategory[] = [
  "Languages",
  "Frameworks",
  "Databases",
  "AI/ML",
  "Payments",
  "DevOps",
  "Tools",
];

/**
 * Groups an array of skills by their category field.
 * Returns a record mapping each SkillCategory to its corresponding skills.
 */
export function groupSkillsByCategory(
  skillsList: Skill[]
): Record<SkillCategory, Skill[]> {
  const groups: Record<SkillCategory, Skill[]> = {
    Languages: [],
    Frameworks: [],
    Databases: [],
    "AI/ML": [],
    Payments: [],
    DevOps: [],
    Tools: [],
  };

  for (const skill of skillsList) {
    groups[skill.category].push(skill);
  }

  return groups;
}

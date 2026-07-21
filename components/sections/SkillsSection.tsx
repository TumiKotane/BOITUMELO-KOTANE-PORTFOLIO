"use client";

import { skills } from "@/data/skills";
import { TechBadge } from "@/components/TechBadge";
import AnimationWrapper from "@/components/AnimationWrapper";
import SectionContainer from "@/components/SectionContainer";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SkillCategory } from "@/types";
import { groupSkillsByCategory } from "@/utils/groupSkillsByCategory";

const categoryOrder: SkillCategory[] = [
  "Languages",
  "Frameworks",
  "Databases",
  "AI/ML",
  "Payments",
  "DevOps",
  "Tools",
];

export default function SkillsSection() {
  const prefersReducedMotion = useReducedMotion();
  const groupedSkills = groupSkillsByCategory(skills);

  return (
    <SectionContainer id="skills">
      <AnimationWrapper variant="fade-up">
        <h2 className="text-heading text-text-primary font-bold mb-8">
          Skills &amp; Technologies
        </h2>
      </AnimationWrapper>

      {/* Tech Stack Marquee */}
      {prefersReducedMotion ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 mb-12">
          {skills.map((skill) => (
            <TechBadge key={skill.name} skill={skill} />
          ))}
        </div>
      ) : (
        <div className="overflow-hidden mb-12" aria-label="Tech stack marquee">
          <div className="flex animate-marquee w-max gap-4">
            {/* Duplicate skills array for seamless loop */}
            {[...skills, ...skills].map((skill, index) => (
              <div key={`${skill.name}-${index}`} className="shrink-0">
                <TechBadge skill={skill} />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills grouped by category */}
      {categoryOrder.map((category) => {
        const categorySkills = groupedSkills[category];
        if (categorySkills.length === 0) return null;

        return (
          <div key={category} className="mb-8">
            <AnimationWrapper variant="fade-in">
              <h3 className="text-subheading text-text-primary font-semibold mb-4">
                {category}
              </h3>
            </AnimationWrapper>

            {prefersReducedMotion ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {categorySkills.map((skill) => (
                  <TechBadge key={skill.name} skill={skill} />
                ))}
              </div>
            ) : (
              <AnimationWrapper variant="stagger" staggerDelay={75}>
                {categorySkills.map((skill) => (
                  <div key={skill.name} className="inline-block mr-3 mb-3">
                    <TechBadge skill={skill} />
                  </div>
                ))}
              </AnimationWrapper>
            )}
          </div>
        );
      })}
    </SectionContainer>
  );
}

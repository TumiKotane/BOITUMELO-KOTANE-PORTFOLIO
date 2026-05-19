import { experience } from "@/data/experience";
import TimelineEntry from "@/components/TimelineEntry";
import AnimationWrapper from "@/components/AnimationWrapper";
import SectionContainer from "@/components/SectionContainer";
import { sortTimelineEntries } from "@/utils/sortTimelineEntries";

export default function ExperienceSection() {
  // Sort: work entries first, then education entries
  // Within each group, maintain the existing reverse chronological order from data
  const sortedEntries = sortTimelineEntries(experience);

  return (
    <SectionContainer id="experience">
      <h2 className="text-heading font-bold text-text-primary mb-8">
        Experience
      </h2>

      <AnimationWrapper variant="stagger" staggerDelay={150}>
        {sortedEntries.map((item, index) => (
          <TimelineEntry
            key={`${item.type}-${item.organization}-${item.title}`}
            item={item}
            isLast={index === sortedEntries.length - 1}
          />
        ))}
      </AnimationWrapper>
    </SectionContainer>
  );
}

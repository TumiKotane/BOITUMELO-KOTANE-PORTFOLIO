import { projects } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";
import AnimationWrapper from "@/components/AnimationWrapper";
import SectionContainer from "@/components/SectionContainer";

export default function ProjectsSection() {
  return (
    <SectionContainer id="projects">
      <AnimationWrapper variant="fade-up">
        <h2 className="text-heading text-text-primary font-bold mb-8">
          Projects
        </h2>
      </AnimationWrapper>

      <AnimationWrapper
        variant="stagger"
        staggerDelay={150}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
      </AnimationWrapper>
    </SectionContainer>
  );
}

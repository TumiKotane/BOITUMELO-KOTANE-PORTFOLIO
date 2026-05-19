import SectionContainer from "@/components/SectionContainer";
import { AnimationWrapper } from "@/components/AnimationWrapper";

export default function AboutSection() {
  return (
    <SectionContainer id="about">
      <AnimationWrapper variant="fade-up">
        <h2 className="text-heading font-bold text-text-primary mb-6">
          About Me
        </h2>

        <p className="text-body text-text-primary mb-4 max-w-3xl">
          I&apos;m a Software Engineer at Edhost, where I build and maintain
          full-stack web applications and collaborate with cross-functional teams
          to deliver scalable solutions. My passion lies in creating clean,
          performant code that solves real-world problems.
        </p>

        <p className="text-body text-text-secondary mb-4 max-w-3xl">
          Based in Gauteng, South Africa, I bring experience across the full
          development stack — from React and React Native on the frontend to
          Node.js and cloud infrastructure on the backend.
        </p>

        <p className="text-body text-text-secondary max-w-3xl">
          Beyond building software, I&apos;m committed to growing the developer
          community. As a Student Technical Mentor at ALX, I mentored 20+
          students through software engineering fundamentals, conducting code
          reviews and providing technical guidance on their projects.
        </p>
      </AnimationWrapper>
    </SectionContainer>
  );
}

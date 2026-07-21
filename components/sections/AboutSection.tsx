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
          I&apos;m a Software Engineer with 4 years of experience building and
          deploying full-stack web and mobile applications. I specialise in
          backend API development, payment system integration, real-time
          multi-service architecture, and AI-augmented systems (RAG, vector
          search).
        </p>

        <p className="text-body text-text-secondary mb-4 max-w-3xl">
          At Edhost, I&apos;ve delivered production-grade systems handling live
          Paystack and Stripe transactions, escrow flows for marketplace
          platforms, GraphQL APIs powering video streaming with real-time
          WebSocket subscriptions, and RAG-powered AI assistants for event
          validation and curriculum-grounded tutoring.
        </p>

        <p className="text-body text-text-secondary mb-4 max-w-3xl">
          Based in Gauteng, South Africa, I bring experience across the full
          development stack — from React and React Native on the frontend to
          Node.js, GraphQL, and cloud infrastructure on the backend, with a
          growing focus on AI/ML integration in production systems.
        </p>

        <p className="text-body text-text-secondary max-w-3xl">
          Beyond building software, I&apos;m committed to growing the developer
          community. As a Student Technical Mentor at ALX, I mentored 20+
          students through software engineering fundamentals, conducting code
          reviews and facilitating pair programming sessions.
        </p>
      </AnimationWrapper>
    </SectionContainer>
  );
}

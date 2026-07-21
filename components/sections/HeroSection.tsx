"use client";

import { useTextCycler } from "@/hooks/useTextCycler";
import { scrollToSection } from "@/utils/scrollToSection";
import { AnimationWrapper } from "@/components/AnimationWrapper";

const titles = [
  "Software Engineer",
  "Full-Stack Developer",
  "Backend & API Specialist",
  "AI Systems Engineer",
];

const tagline =
  "Building scalable backends, payment systems, real-time architecture & AI-augmented applications";

export default function HeroSection() {
  const currentTitle = useTextCycler(titles, 3000);

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center px-4"
    >
      <AnimationWrapper variant="fade-in">
        <div className="text-center max-w-content mx-auto">
          <h1 className="text-display md:text-hero font-bold text-text-primary mb-4">
            Boitumelo Kotane
          </h1>

          <p
            className="text-subheading md:text-heading text-accent font-semibold mb-6 min-h-[2.5rem]"
            aria-live="polite"
            aria-atomic="true"
          >
            {currentTitle}
          </p>

          <p className="text-body md:text-subheading text-text-secondary mb-10 max-w-2xl mx-auto">
            {tagline}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => scrollToSection("projects", 64)}
              className="min-h-[44px] min-w-[44px] px-8 py-3 bg-accent hover:bg-accent-hover text-white font-medium rounded-full transition-colors duration-300"
            >
              Projects
            </button>
            <button
              onClick={() => scrollToSection("contact", 64)}
              className="min-h-[44px] min-w-[44px] px-8 py-3 border border-accent text-accent hover:bg-accent hover:text-white font-medium rounded-full transition-colors duration-300"
            >
              Contact
            </button>
          </div>
        </div>
      </AnimationWrapper>
    </section>
  );
}

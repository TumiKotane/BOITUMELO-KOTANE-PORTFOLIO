"use client";

import React, { useRef, Component, ReactNode } from "react";
import { motion, useInView } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface AnimationWrapperProps {
  children: React.ReactNode;
  variant: "fade-up" | "fade-in" | "stagger";
  delay?: number; // milliseconds
  duration?: number; // milliseconds, max 800
  staggerDelay?: number; // milliseconds between children
  className?: string; // optional CSS classes for the wrapper element
}

// Error boundary to catch Framer Motion failures and render children directly
interface ErrorBoundaryState {
  hasError: boolean;
}

class AnimationErrorBoundary extends Component<
  { children: ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.children;
    }
    return this.props.children;
  }
}

// Variant definitions for Framer Motion
const variants = {
  "fade-up": {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0 },
  },
  "fade-in": {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
  stagger: {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0 },
  },
};

function AnimatedContent({
  children,
  variant,
  delay = 0,
  duration = 500,
  staggerDelay = 100,
  className,
}: AnimationWrapperProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const prefersReducedMotion = useReducedMotion();

  // Clamp duration to max 800ms
  const clampedDuration = Math.min(duration, 800);

  // If user prefers reduced motion, render children without animation
  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  // Convert ms to seconds for Framer Motion
  const durationSec = clampedDuration / 1000;
  const delaySec = delay / 1000;

  if (variant === "stagger") {
    const staggerDelaySec = staggerDelay / 1000;

    return (
      <motion.div
        ref={ref}
        className={className}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: staggerDelaySec,
              delayChildren: delaySec,
            },
          },
        }}
      >
        {React.Children.map(children, (child) => (
          <motion.div
            variants={variants.stagger}
            transition={{
              duration: durationSec,
              ease: "easeOut",
            }}
          >
            {child}
          </motion.div>
        ))}
      </motion.div>
    );
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={variants[variant]}
      transition={{
        duration: durationSec,
        delay: delaySec,
        ease: "easeOut",
      }}
    >
      {children}
    </motion.div>
  );
}

export function AnimationWrapper(props: AnimationWrapperProps) {
  return (
    <AnimationErrorBoundary>
      <AnimatedContent {...props} />
    </AnimationErrorBoundary>
  );
}

export default AnimationWrapper;

import { describe, it, expect, vi } from "vitest";
import * as fc from "fast-check";
import { render } from "@testing-library/react";
import React from "react";

/**
 * Feature: portfolio-website, Property 6: Project link renders if and only if a URL exists
 *
 * **Validates: Requirements 5.3, 5.4**
 *
 * For any project data object, a clickable external link shall be rendered
 * if and only if the project has at least one non-empty `liveUrl` or `githubUrl` value.
 * Projects with neither shall render no link element.
 */

// Mock next/image to render a simple <img> tag
vi.mock("next/image", () => ({
  __esModule: true,
  default: (props: React.ImgHTMLAttributes<HTMLImageElement>) => {
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    return <img {...props} />;
  },
}));

// Import ProjectCard after mocking
import { ProjectCard } from "@/components/ProjectCard";
import type { Project } from "@/types";

// --- Generators ---

/** Generate a non-empty URL string */
const urlArb = fc.webUrl();

/** Generate an optional URL that is either undefined or a non-empty string */
const optionalUrlArb = fc.oneof(
  fc.constant(undefined),
  fc.constant(""),
  urlArb
);

/** Generate a valid Project object with configurable URL fields */
function projectArb(
  liveUrlArb: fc.Arbitrary<string | undefined> = optionalUrlArb,
  githubUrlArb: fc.Arbitrary<string | undefined> = optionalUrlArb
): fc.Arbitrary<Project> {
  return fc.record({
    title: fc.string({ minLength: 1, maxLength: 50 }),
    description: fc.string({ minLength: 1, maxLength: 150 }),
    techTags: fc.array(fc.string({ minLength: 1, maxLength: 20 }), {
      minLength: 1,
      maxLength: 5,
    }),
    imageUrl: fc.constant("/images/test-project.webp"),
    imageAlt: fc.string({ minLength: 1, maxLength: 100 }),
    liveUrl: liveUrlArb,
    githubUrl: githubUrlArb,
  });
}

// --- Helper ---

function hasUrl(project: Project): boolean {
  return !!(project.liveUrl || project.githubUrl);
}

// --- Property Tests ---

describe("Feature: portfolio-website, Property 6: Project link renders if and only if a URL exists", () => {
  it("renders a link element when project has at least one non-empty URL", () => {
    fc.assert(
      fc.property(
        projectArb(
          fc.oneof(urlArb, fc.constant(undefined)),
          fc.oneof(urlArb, fc.constant(undefined))
        ).filter((p) => hasUrl(p)),
        (project) => {
          const { container } = render(
            <ProjectCard project={project} index={0} />
          );
          const links = container.querySelectorAll("a");
          expect(links.length).toBeGreaterThanOrEqual(1);
        }
      ),
      { numRuns: 100 }
    );
  });

  it("renders no link element when project has neither liveUrl nor githubUrl", () => {
    fc.assert(
      fc.property(
        projectArb(fc.constant(undefined), fc.constant(undefined)),
        (project) => {
          const { container } = render(
            <ProjectCard project={project} index={0} />
          );
          const links = container.querySelectorAll("a");
          expect(links.length).toBe(0);
        }
      ),
      { numRuns: 100 }
    );
  });

  it("renders no link element when both URLs are empty strings", () => {
    fc.assert(
      fc.property(
        projectArb(fc.constant(""), fc.constant("")),
        (project) => {
          const { container } = render(
            <ProjectCard project={project} index={0} />
          );
          const links = container.querySelectorAll("a");
          expect(links.length).toBe(0);
        }
      ),
      { numRuns: 100 }
    );
  });

  it("link presence is equivalent to having a truthy liveUrl or githubUrl (biconditional)", () => {
    fc.assert(
      fc.property(projectArb(), (project) => {
        const { container } = render(
          <ProjectCard project={project} index={0} />
        );
        const links = container.querySelectorAll("a");
        const shouldHaveLink = hasUrl(project);

        if (shouldHaveLink) {
          expect(links.length).toBeGreaterThanOrEqual(1);
        } else {
          expect(links.length).toBe(0);
        }
      }),
      { numRuns: 100 }
    );
  });
});

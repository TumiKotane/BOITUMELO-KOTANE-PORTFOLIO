import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import React from "react";

/**
 * Unit tests for page assembly and responsive behavior.
 *
 * **Validates: Requirements 12.5, 12.6**
 *
 * - All sections render on main page
 * - Semantic HTML structure (main, nav, section elements)
 * - Image placeholder appears on load error
 */

// --- Mocks ---

// Mock framer-motion to render children directly
vi.mock("framer-motion", () => ({
  motion: {
    div: ({
      children,
      className,
      ...rest
    }: React.HTMLAttributes<HTMLDivElement>) => (
      <div className={className} {...rest}>
        {children}
      </div>
    ),
  },
  useInView: () => true,
  AnimatePresence: ({ children }: { children: React.ReactNode }) => (
    <>{children}</>
  ),
}));

// Mock useActiveSection hook
vi.mock("@/hooks/useActiveSection", () => ({
  useActiveSection: () => "hero",
}));

// Mock useTextCycler hook
vi.mock("@/hooks/useTextCycler", () => ({
  useTextCycler: (texts: string[]) => texts[0] || "",
}));

// Mock useReducedMotion hook
vi.mock("@/hooks/useReducedMotion", () => ({
  useReducedMotion: () => true,
}));

// Mock scrollToSection utility
vi.mock("@/utils/scrollToSection", () => ({
  scrollToSection: vi.fn(),
}));

// Mock next/image to render a simple img tag
vi.mock("next/image", () => ({
  __esModule: true,
  default: (props: React.ImgHTMLAttributes<HTMLImageElement> & { fill?: boolean }) => {
    const { fill, ...imgProps } = props;
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    return <img data-fill={fill ? "true" : undefined} {...imgProps} />;
  },
}));

// Mock react-icons — explicitly list all used exports
vi.mock("react-icons/hi2", () => ({
  HiBars3: () => React.createElement("span", null, "bars"),
  HiXMark: () => React.createElement("span", null, "x"),
  HiEnvelope: () => React.createElement("span", null, "envelope"),
  HiPhone: () => React.createElement("span", null, "phone"),
  HiBriefcase: () => React.createElement("span", null, "briefcase"),
  HiAcademicCap: () => React.createElement("span", null, "academic"),
}));

vi.mock("react-icons/si", () => ({
  SiJavascript: () => React.createElement("span", null, "js"),
  SiTypescript: () => React.createElement("span", null, "ts"),
  SiPython: () => React.createElement("span", null, "py"),
  SiC: () => React.createElement("span", null, "c"),
  SiPhp: () => React.createElement("span", null, "php"),
  SiReact: () => React.createElement("span", null, "react"),
  SiVuedotjs: () => React.createElement("span", null, "vue"),
  SiNodedotjs: () => React.createElement("span", null, "node"),
  SiExpress: () => React.createElement("span", null, "express"),
  SiNextdotjs: () => React.createElement("span", null, "next"),
  SiMysql: () => React.createElement("span", null, "mysql"),
  SiPostgresql: () => React.createElement("span", null, "pg"),
  SiMongodb: () => React.createElement("span", null, "mongo"),
  SiRedis: () => React.createElement("span", null, "redis"),
  SiDocker: () => React.createElement("span", null, "docker"),
  SiGithub: () => React.createElement("span", null, "github"),
  SiPostman: () => React.createElement("span", null, "postman"),
  SiFigma: () => React.createElement("span", null, "figma"),
}));

vi.mock("react-icons/fa", () => ({
  FaAws: () => React.createElement("span", null, "aws"),
  FaLinkedinIn: () => React.createElement("span", null, "linkedin"),
}));

vi.mock("react-icons/vsc", () => ({
  VscVscode: () => React.createElement("span", null, "vscode"),
}));

vi.mock("react-icons/bs", () => ({
  BsDatabase: () => React.createElement("span", null, "db"),
}));

// Import components after mocks
import Home from "@/app/page";
import { ProjectCard } from "@/components/ProjectCard";
import type { Project } from "@/types";

describe("Page Assembly (Requirement 12.5, 12.6)", () => {
  describe("All sections render on main page", () => {
    it("renders all 6 section IDs: hero, about, skills, projects, experience, contact", () => {
      const { container } = render(<Home />);

      const expectedIds = [
        "hero",
        "about",
        "skills",
        "projects",
        "experience",
        "contact",
      ];

      expectedIds.forEach((id) => {
        const section = container.querySelector(`#${id}`);
        expect(section).toBeInTheDocument();
      });
    });

    it("renders sections in correct order", () => {
      const { container } = render(<Home />);

      const sections = container.querySelectorAll("section[id]");
      const sectionIds = Array.from(sections).map((s) => s.id);

      expect(sectionIds).toEqual([
        "hero",
        "about",
        "skills",
        "projects",
        "experience",
        "contact",
      ]);
    });
  });

  describe("Semantic HTML structure (Requirement 12.5)", () => {
    it("renders a <nav> element", () => {
      render(<Home />);
      const nav = screen.getByRole("navigation");
      expect(nav).toBeInTheDocument();
    });

    it("renders multiple <section> elements", () => {
      const { container } = render(<Home />);
      const sections = container.querySelectorAll("section");
      // At least 6 sections (hero, about, skills, projects, experience, contact)
      expect(sections.length).toBeGreaterThanOrEqual(6);
    });

    it("each major section uses the <section> HTML element", () => {
      const { container } = render(<Home />);

      const expectedIds = [
        "hero",
        "about",
        "skills",
        "projects",
        "experience",
        "contact",
      ];

      expectedIds.forEach((id) => {
        const element = container.querySelector(`#${id}`);
        expect(element?.tagName.toLowerCase()).toBe("section");
      });
    });

    it("renders an h1 heading for the hero section", () => {
      render(<Home />);
      const h1 = screen.getByRole("heading", { level: 1 });
      expect(h1).toBeInTheDocument();
      expect(h1).toHaveTextContent("Boitumelo Kotane");
    });
  });

  describe("Image placeholder on load error (Requirement 12.6)", () => {
    const testProject: Project = {
      title: "Test Project",
      description: "A test project description",
      techTags: ["React", "Node.js"],
      imageUrl: "/images/projects/test.webp",
      imageAlt: "Test project screenshot",
      liveUrl: "https://example.com",
      githubUrl: undefined,
    };

    it("renders the image initially", () => {
      const { container } = render(
        <ProjectCard project={testProject} index={0} />
      );
      const img = container.querySelector("img");
      expect(img).toBeInTheDocument();
    });

    it("shows placeholder text when image fails to load", () => {
      const { container } = render(
        <ProjectCard project={testProject} index={0} />
      );

      const img = container.querySelector("img");
      expect(img).toBeInTheDocument();

      // Simulate image load error
      fireEvent.error(img!);

      // After error, the image should be replaced with placeholder showing alt text
      expect(screen.getByText(testProject.imageAlt)).toBeInTheDocument();

      // The img element should no longer be present
      const imgAfterError = container.querySelector("img");
      expect(imgAfterError).not.toBeInTheDocument();
    });

    it("placeholder has the expected dimensions container", () => {
      const { container } = render(
        <ProjectCard project={testProject} index={0} />
      );

      const img = container.querySelector("img");
      fireEvent.error(img!);

      // The placeholder should be inside the aspect-video container
      const aspectContainer = container.querySelector(".aspect-video");
      expect(aspectContainer).toBeInTheDocument();

      // Placeholder text should be inside it
      const placeholder = screen.getByText(testProject.imageAlt);
      expect(aspectContainer!.contains(placeholder)).toBe(true);
    });
  });
});

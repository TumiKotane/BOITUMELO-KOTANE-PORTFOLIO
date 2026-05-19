import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import React from "react";

/**
 * Unit tests for the Navigation component.
 *
 * **Validates: Requirements 2.1, 2.4, 2.7**
 *
 * - All 6 section links render (Home, About, Skills, Projects, Experience, Contact)
 * - Hamburger menu toggle on mobile viewport
 * - Active section highlighting
 */

// Mock useActiveSection to return a controlled section ID
const mockActiveSection = vi.fn(() => "hero");
vi.mock("@/hooks/useActiveSection", () => ({
  useActiveSection: (...args: unknown[]) => mockActiveSection(...args),
}));

// Mock scrollToSection to verify it's called
const mockScrollToSection = vi.fn();
vi.mock("@/utils/scrollToSection", () => ({
  scrollToSection: (...args: unknown[]) => mockScrollToSection(...args),
}));

import Navigation from "@/components/Navigation";

describe("Navigation Component", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockActiveSection.mockReturnValue("hero");
  });

  describe("Section links rendering (Requirement 2.1)", () => {
    it("renders all 6 navigation links", () => {
      render(<Navigation />);

      const expectedLinks = [
        "Home",
        "About",
        "Skills",
        "Projects",
        "Experience",
        "Contact",
      ];

      expectedLinks.forEach((label) => {
        // Desktop nav links (hidden on mobile via CSS, but still in DOM)
        expect(screen.getByRole("button", { name: label })).toBeInTheDocument();
      });
    });

    it("renders the brand/logo button", () => {
      render(<Navigation />);
      expect(
        screen.getByRole("button", { name: "Go to top" })
      ).toBeInTheDocument();
    });

    it("renders a nav element with accessible label", () => {
      render(<Navigation />);
      expect(
        screen.getByRole("navigation", { name: "Main navigation" })
      ).toBeInTheDocument();
    });
  });

  describe("Hamburger menu toggle (Requirement 2.4)", () => {
    it("renders the hamburger button", () => {
      render(<Navigation />);
      expect(
        screen.getByRole("button", { name: "Open navigation menu" })
      ).toBeInTheDocument();
    });

    it("opens the mobile overlay when hamburger is clicked", () => {
      render(<Navigation />);

      const hamburger = screen.getByRole("button", {
        name: "Open navigation menu",
      });
      fireEvent.click(hamburger);

      // The overlay should now be visible as a dialog
      expect(
        screen.getByRole("dialog", { name: "Navigation menu" })
      ).toBeInTheDocument();
    });

    it("closes the mobile overlay when close button is clicked", () => {
      render(<Navigation />);

      // Open the menu
      const hamburger = screen.getByRole("button", {
        name: "Open navigation menu",
      });
      fireEvent.click(hamburger);

      // Verify overlay is open
      expect(
        screen.getByRole("dialog", { name: "Navigation menu" })
      ).toBeInTheDocument();

      // Close the menu
      const closeButton = screen.getByRole("button", {
        name: "Close navigation menu",
      });
      fireEvent.click(closeButton);

      // Overlay should be gone
      expect(
        screen.queryByRole("dialog", { name: "Navigation menu" })
      ).not.toBeInTheDocument();
    });

    it("closes the mobile overlay when a nav link is clicked", () => {
      render(<Navigation />);

      // Open the menu
      const hamburger = screen.getByRole("button", {
        name: "Open navigation menu",
      });
      fireEvent.click(hamburger);

      // Click a link inside the overlay — there will be duplicates (desktop + mobile)
      // The overlay links are inside the dialog
      const dialog = screen.getByRole("dialog", { name: "Navigation menu" });
      const aboutButton = dialog.querySelector("button");
      expect(aboutButton).not.toBeNull();
      fireEvent.click(aboutButton!);

      // Overlay should close
      expect(
        screen.queryByRole("dialog", { name: "Navigation menu" })
      ).not.toBeInTheDocument();
    });

    it("closes the mobile overlay on Escape key press", () => {
      render(<Navigation />);

      // Open the menu
      const hamburger = screen.getByRole("button", {
        name: "Open navigation menu",
      });
      fireEvent.click(hamburger);

      // Verify overlay is open
      expect(
        screen.getByRole("dialog", { name: "Navigation menu" })
      ).toBeInTheDocument();

      // Press Escape
      fireEvent.keyDown(document, { key: "Escape" });

      // Overlay should be gone
      expect(
        screen.queryByRole("dialog", { name: "Navigation menu" })
      ).not.toBeInTheDocument();
    });

    it("sets aria-expanded on hamburger button", () => {
      render(<Navigation />);

      const hamburger = screen.getByRole("button", {
        name: "Open navigation menu",
      });

      // Initially not expanded
      expect(hamburger).toHaveAttribute("aria-expanded", "false");

      // After clicking, it should be expanded
      fireEvent.click(hamburger);
      expect(hamburger).toHaveAttribute("aria-expanded", "true");
    });
  });

  describe("Active section highlighting (Requirement 2.7)", () => {
    it("applies accent styling to the active section link", () => {
      mockActiveSection.mockReturnValue("about");
      render(<Navigation />);

      // The About button should have aria-current="true"
      const aboutButtons = screen.getAllByRole("button", { name: "About" });
      // Desktop link (first one in the DOM)
      const desktopAbout = aboutButtons[0];
      expect(desktopAbout).toHaveAttribute("aria-current", "true");
    });

    it("does not apply aria-current to non-active section links", () => {
      mockActiveSection.mockReturnValue("about");
      render(<Navigation />);

      // Home should not have aria-current
      const homeButtons = screen.getAllByRole("button", { name: "Home" });
      const desktopHome = homeButtons[0];
      expect(desktopHome).not.toHaveAttribute("aria-current");
    });

    it("applies accent class to the active link", () => {
      mockActiveSection.mockReturnValue("skills");
      render(<Navigation />);

      const skillsButtons = screen.getAllByRole("button", { name: "Skills" });
      const desktopSkills = skillsButtons[0];
      expect(desktopSkills.className).toContain("text-accent");
    });

    it("does not apply accent class to inactive links", () => {
      mockActiveSection.mockReturnValue("skills");
      render(<Navigation />);

      const homeButtons = screen.getAllByRole("button", { name: "Home" });
      const desktopHome = homeButtons[0];
      expect(desktopHome.className).not.toContain("text-accent");
    });

    it("calls scrollToSection when a link is clicked", () => {
      render(<Navigation />);

      const aboutButtons = screen.getAllByRole("button", { name: "About" });
      fireEvent.click(aboutButtons[0]);

      expect(mockScrollToSection).toHaveBeenCalledWith("about", 64);
    });
  });
});

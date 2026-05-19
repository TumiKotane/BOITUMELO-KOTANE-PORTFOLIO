"use client";

import { useState, useEffect, useCallback } from "react";
import { HiBars3, HiXMark } from "react-icons/hi2";
import { useActiveSection } from "@/hooks/useActiveSection";
import { scrollToSection } from "@/utils/scrollToSection";
import type { NavLink } from "@/types";

const NAV_HEIGHT = 64;

const navLinks: NavLink[] = [
  { label: "Home", sectionId: "hero" },
  { label: "About", sectionId: "about" },
  { label: "Skills", sectionId: "skills" },
  { label: "Projects", sectionId: "projects" },
  { label: "Experience", sectionId: "experience" },
  { label: "Contact", sectionId: "contact" },
];

const sectionIds = navLinks.map((link) => link.sectionId);

export default function Navigation() {
  const [isFixed, setIsFixed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const activeSection = useActiveSection(sectionIds, NAV_HEIGHT);

  // Fixed positioning after scrolling past hero
  useEffect(() => {
    const handleScroll = () => {
      const heroSection = document.getElementById("hero");
      if (!heroSection) return;
      const heroBottom = heroSection.offsetTop + heroSection.offsetHeight;
      setIsFixed(window.scrollY >= heroBottom);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Check initial position
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close overlay on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isMobileMenuOpen]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const handleLinkClick = useCallback((sectionId: string) => {
    scrollToSection(sectionId, NAV_HEIGHT);
    setIsMobileMenuOpen(false);
  }, []);

  return (
    <nav
      className={`w-full z-50 transition-all duration-300 ${
        isFixed
          ? "fixed top-0 left-0 bg-background/95 backdrop-blur-sm border-b border-border shadow-lg"
          : "absolute top-0 left-0 bg-transparent"
      }`}
      aria-label="Main navigation"
    >
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        {/* Logo / Brand */}
        <button
          onClick={() => handleLinkClick("hero")}
          className="text-text-primary font-bold text-lg hover:text-accent transition-colors duration-200"
          aria-label="Go to top"
        >
          BK
        </button>

        {/* Desktop Navigation Links */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.sectionId}>
              <button
                onClick={() => handleLinkClick(link.sectionId)}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  activeSection === link.sectionId
                    ? "text-accent bg-accent/10"
                    : "text-text-secondary hover:text-text-primary hover:bg-surface"
                }`}
                aria-current={activeSection === link.sectionId ? "true" : undefined}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setIsMobileMenuOpen(true)}
          className="md:hidden flex items-center justify-center min-h-[44px] min-w-[44px] text-text-primary hover:text-accent transition-colors duration-200"
          aria-label="Open navigation menu"
          aria-expanded={isMobileMenuOpen}
        >
          <HiBars3 className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 bg-background/98 backdrop-blur-md flex flex-col md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          {/* Close Button */}
          <div className="flex justify-end p-4">
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center justify-center min-h-[44px] min-w-[44px] text-text-primary hover:text-accent transition-colors duration-200"
              aria-label="Close navigation menu"
            >
              <HiXMark className="w-6 h-6" />
            </button>
          </div>

          {/* Mobile Navigation Links */}
          <ul className="flex flex-col items-center justify-center flex-1 gap-2">
            {navLinks.map((link) => (
              <li key={link.sectionId}>
                <button
                  onClick={() => handleLinkClick(link.sectionId)}
                  className={`min-h-[44px] min-w-[44px] px-6 py-3 rounded-md text-lg font-medium transition-colors duration-200 ${
                    activeSection === link.sectionId
                      ? "text-accent bg-accent/10"
                      : "text-text-secondary hover:text-text-primary hover:bg-surface"
                  }`}
                  aria-current={activeSection === link.sectionId ? "true" : undefined}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}

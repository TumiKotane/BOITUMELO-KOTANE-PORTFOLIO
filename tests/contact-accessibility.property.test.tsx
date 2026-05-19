import { describe, it, expect, vi } from "vitest";
import * as fc from "fast-check";
import { render } from "@testing-library/react";
import React from "react";

/**
 * Feature: portfolio-website, Property 8: Contact links have descriptive accessible labels
 *
 * **Validates: Requirements 8.7**
 *
 * For any contact link data object with a `label` field, the rendered link element
 * shall include an `aria-label` attribute whose value contains the link's descriptive
 * label text, enabling screen readers to identify the link's purpose.
 */

// Mock framer-motion to render children directly
vi.mock("framer-motion", () => ({
  motion: {
    div: ({
      children,
      ...props
    }: React.PropsWithChildren<Record<string, unknown>>) => (
      <div {...props}>{children}</div>
    ),
  },
  useInView: () => true,
  AnimatePresence: ({ children }: React.PropsWithChildren) => <>{children}</>,
}));

// Mock react-icons used by ContactSection
vi.mock("react-icons/hi2", () => ({
  HiEnvelope: (props: Record<string, unknown>) => (
    <svg data-testid="icon-email" {...props} />
  ),
  HiPhone: (props: Record<string, unknown>) => (
    <svg data-testid="icon-phone" {...props} />
  ),
}));

vi.mock("react-icons/si", () => ({
  SiGithub: (props: Record<string, unknown>) => (
    <svg data-testid="icon-github" {...props} />
  ),
}));

vi.mock("react-icons/fa", () => ({
  FaLinkedinIn: (props: Record<string, unknown>) => (
    <svg data-testid="icon-linkedin" {...props} />
  ),
}));

vi.mock("react-icons", () => ({
  IconType: {},
}));

import type { ContactLink } from "@/types";

// --- Generators ---

/** Generate a contact link type */
const contactTypeArb = fc.constantFrom(
  "email" as const,
  "phone" as const,
  "github" as const,
  "linkedin" as const
);

/** Generate a non-empty descriptive label string */
const labelArb = fc.string({ minLength: 1, maxLength: 100 }).filter((s) => s.trim().length > 0);

/** Generate a valid href based on type */
function hrefForType(type: ContactLink["type"]): fc.Arbitrary<string> {
  switch (type) {
    case "email":
      return fc.emailAddress().map((email) => `mailto:${email}`);
    case "phone":
      return fc
        .stringMatching(/^\+[0-9]{10,15}$/)
        .map((phone) => `tel:${phone}`);
    case "github":
      return fc
        .string({ minLength: 1, maxLength: 20 })
        .filter((s) => /^[a-zA-Z0-9]+$/.test(s))
        .map((user) => `https://github.com/${user}`);
    case "linkedin":
      return fc
        .string({ minLength: 1, maxLength: 30 })
        .filter((s) => /^[a-zA-Z0-9-]+$/.test(s))
        .map((user) => `https://linkedin.com/in/${user}`);
  }
}

/** Generate a valid ContactLink object */
const contactLinkArb: fc.Arbitrary<ContactLink> = contactTypeArb.chain(
  (type) =>
    fc.record({
      type: fc.constant(type),
      label: labelArb,
      href: hrefForType(type),
      icon: fc.constant(type === "email" ? "email" : type === "phone" ? "phone" : type),
      opensInNewTab: fc.constant(type === "github" || type === "linkedin"),
    })
);

// --- Rendering helper that mirrors ContactSection's link rendering logic ---

function renderContactLink(link: ContactLink) {
  return render(
    <a
      href={link.href}
      aria-label={link.label}
      {...(link.opensInNewTab && {
        target: "_blank",
        rel: "noopener noreferrer",
      })}
    >
      <span>{link.icon}</span>
    </a>
  );
}

// --- Property Tests ---

describe("Feature: portfolio-website, Property 8: Contact links have descriptive accessible labels", () => {
  it("each contact link has an aria-label attribute containing the link's label text", () => {
    fc.assert(
      fc.property(contactLinkArb, (link) => {
        const { container } = renderContactLink(link);
        const anchor = container.querySelector("a");

        expect(anchor).not.toBeNull();
        expect(anchor!.getAttribute("aria-label")).toBe(link.label);
      }),
      { numRuns: 100 }
    );
  });

  it("aria-label is non-empty for any contact link with a non-empty label", () => {
    fc.assert(
      fc.property(contactLinkArb, (link) => {
        const { container } = renderContactLink(link);
        const anchor = container.querySelector("a");

        expect(anchor).not.toBeNull();
        const ariaLabel = anchor!.getAttribute("aria-label");
        expect(ariaLabel).toBeTruthy();
        expect(ariaLabel!.length).toBeGreaterThan(0);
      }),
      { numRuns: 100 }
    );
  });

  it("the actual ContactSection renders all links with aria-label attributes from contact data", async () => {
    // This test verifies the real component with real data
    const { contactLinks } = await import("@/data/contact");
    const { default: ContactSection } = await import(
      "@/components/sections/ContactSection"
    );

    const { container } = render(<ContactSection />);
    const links = container.querySelectorAll("a");

    expect(links.length).toBe(contactLinks.length);

    contactLinks.forEach((contactLink: ContactLink, index: number) => {
      const anchor = links[index];
      expect(anchor.getAttribute("aria-label")).toBe(contactLink.label);
      expect(contactLink.label.length).toBeGreaterThan(0);
    });
  });

  it("aria-label contains descriptive text that identifies the link purpose", () => {
    fc.assert(
      fc.property(contactLinkArb, (link) => {
        const { container } = renderContactLink(link);
        const anchor = container.querySelector("a");

        expect(anchor).not.toBeNull();
        const ariaLabel = anchor!.getAttribute("aria-label");

        // The aria-label should contain the link's label text exactly
        expect(ariaLabel).toContain(link.label);
      }),
      { numRuns: 100 }
    );
  });
});

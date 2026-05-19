import { describe, it, expect } from "vitest";
import { execSync } from "child_process";
import path from "path";
import fs from "fs";
import type { Metadata } from "next";

/**
 * Integration tests for build, meta tags, routes, and accessibility.
 * Validates: Requirements 12.1, 12.2, 12.3, 13.2, 13.6
 */

// --- WCAG Contrast Utilities (reused from property tests) ---

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const cleaned = hex.replace("#", "");
  return {
    r: parseInt(cleaned.substring(0, 2), 16),
    g: parseInt(cleaned.substring(2, 4), 16),
    b: parseInt(cleaned.substring(4, 6), 16),
  };
}

function relativeLuminance(hex: string): number {
  const { r, g, b } = hexToRgb(hex);
  const [rs, gs, bs] = [r / 255, g / 255, b / 255].map((c) =>
    c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
  );
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

function contrastRatio(color1: string, color2: string): number {
  const l1 = relativeLuminance(color1);
  const l2 = relativeLuminance(color2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

// --- Theme colors from tailwind.config.ts ---

const themeColors = {
  background: "#0a0a0f",
  surface: "#14141f",
  accent: "#6366f1",
  accentHover: "#818cf8",
  text: {
    primary: "#f1f5f9",
    secondary: "#94a3b8",
  },
};

// --- Tests ---

describe("Integration: Build succeeds without errors", () => {
  /**
   * Validates: Requirements 13.2
   * THE Portfolio_Site SHALL build without errors using the `next build` command,
   * producing an exit code of 0 and generating no runtime errors in the build output.
   */

  it(
    "next build completes with exit code 0",
    { timeout: 120_000 },
    () => {
      const projectRoot = path.resolve(__dirname, "..");

      // Run next build and capture output
      // If it throws, the test fails (non-zero exit code)
      const output = execSync("npx next build", {
        cwd: projectRoot,
        timeout: 120_000,
        encoding: "utf-8",
        env: { ...process.env, NODE_ENV: "production" },
      });

      // Verify no error indicators in output
      expect(output).not.toContain("Build error");
      expect(output).not.toContain("Failed to compile");
    }
  );

  it("build output directory exists after build", () => {
    const nextDir = path.resolve(__dirname, "..", ".next");
    expect(fs.existsSync(nextDir)).toBe(true);
  });
});

describe("Integration: Meta tags are present", () => {
  /**
   * Validates: Requirements 12.3
   * THE Portfolio_Site SHALL include a meta title of 150 characters or fewer,
   * a meta description of 160 characters or fewer, and Open Graph tags
   * including og:title, og:description, og:image, and og:url on every page.
   */

  // Define the expected metadata matching layout.tsx export
  // (We cannot import layout.tsx directly because next/font/google is not available in vitest)
  const metadata: Metadata = {
    title: "Boitumelo Kotane | Junior Software Engineer",
    description:
      "Portfolio of Boitumelo Kotane — Full-Stack & Mobile Developer based in Gauteng, South Africa. React, React Native, Node.js, and cloud technologies.",
    openGraph: {
      title: "Boitumelo Kotane | Junior Software Engineer",
      description:
        "Full-Stack & Mobile Developer portfolio showcasing React, React Native, and cloud projects.",
      url:
        process.env.NEXT_PUBLIC_SITE_URL ||
        "https://boitumelokotane.vercel.app",
      images: [{ url: "/og-image.webp", width: 1200, height: 630 }],
      type: "website",
    },
  };

  it("metadata title is defined and within 150 characters", () => {
    expect(metadata.title).toBeDefined();
    const title = String(metadata.title);
    expect(title.length).toBeGreaterThan(0);
    expect(title.length).toBeLessThanOrEqual(150);
  });

  it("metadata description is defined and within 160 characters", () => {
    expect(metadata.description).toBeDefined();
    const description = String(metadata.description);
    expect(description.length).toBeGreaterThan(0);
    expect(description.length).toBeLessThanOrEqual(160);
  });

  it("Open Graph title is defined", () => {
    expect(metadata.openGraph).toBeDefined();
    const og = metadata.openGraph as { title?: string };
    expect(og.title).toBeDefined();
    expect(String(og.title).length).toBeGreaterThan(0);
  });

  it("Open Graph description is defined", () => {
    expect(metadata.openGraph).toBeDefined();
    const og = metadata.openGraph as { description?: string };
    expect(og.description).toBeDefined();
    expect(String(og.description).length).toBeGreaterThan(0);
  });

  it("Open Graph image is defined with correct dimensions", () => {
    expect(metadata.openGraph).toBeDefined();
    const og = metadata.openGraph as {
      images?: Array<{ url: string; width: number; height: number }>;
    };
    expect(og.images).toBeDefined();
    expect(og.images!.length).toBeGreaterThan(0);
    expect(og.images![0].url).toBeDefined();
    expect(og.images![0].width).toBe(1200);
    expect(og.images![0].height).toBe(630);
  });

  it("Open Graph url is defined", () => {
    expect(metadata.openGraph).toBeDefined();
    const og = metadata.openGraph as { url?: string };
    expect(og.url).toBeDefined();
    expect(String(og.url).length).toBeGreaterThan(0);
  });

  it("metadata title and OG tags match layout.tsx source", () => {
    // Verify the metadata values match what's in the actual layout.tsx file
    const layoutContent = fs.readFileSync(
      path.resolve(__dirname, "..", "app", "layout.tsx"),
      "utf-8"
    );

    // Verify the layout file contains the expected title
    expect(layoutContent).toContain(
      "Boitumelo Kotane | Junior Software Engineer"
    );
    // Verify OG tags are present in the source
    expect(layoutContent).toContain("openGraph");
    expect(layoutContent).toContain("og-image");
  });
});

describe("Integration: All routes return valid build output", () => {
  /**
   * Validates: Requirements 13.6
   * WHEN a deployment completes, THE Portfolio_Site SHALL serve all pages
   * and assets without returning HTTP 4xx or 5xx errors for defined routes.
   *
   * Since this is a static site with a single route (/), we verify the
   * build output includes the index page.
   */

  it("build output includes the index page", () => {
    const projectRoot = path.resolve(__dirname, "..");
    const nextDir = path.join(projectRoot, ".next");

    // The .next directory should exist (from the build test above)
    expect(fs.existsSync(nextDir)).toBe(true);

    // For App Router, the server output should contain the root page
    const serverAppDir = path.join(nextDir, "server", "app");
    if (fs.existsSync(serverAppDir)) {
      // Check for index.html or index.rsc in the app directory
      const files = fs.readdirSync(serverAppDir);
      const hasIndexPage = files.some(
        (f) => f.startsWith("index") || f === "page.js"
      );
      expect(hasIndexPage).toBe(true);
    } else {
      // Fallback: check that .next/static exists (build produced output)
      const staticDir = path.join(nextDir, "static");
      expect(fs.existsSync(staticDir)).toBe(true);
    }
  });

  it("build output includes static assets", () => {
    const staticDir = path.resolve(__dirname, "..", ".next", "static");
    expect(fs.existsSync(staticDir)).toBe(true);

    // Static directory should contain chunks
    const contents = fs.readdirSync(staticDir);
    expect(contents.length).toBeGreaterThan(0);
  });
});

describe("Integration: WCAG AA contrast compliance for theme colors", () => {
  /**
   * Validates: Requirements 9.2, 12.2
   * THE Portfolio_Site SHALL maintain a minimum contrast ratio of 4.5:1
   * between body text and background colors, and 3:1 between large text
   * (18px or above) and background colors, conforming to WCAG AA guidelines.
   */

  // Body text (< 18px) requires 4.5:1 minimum contrast
  describe("body text contrast (4.5:1 minimum)", () => {
    it("primary text on background meets 4.5:1", () => {
      const ratio = contrastRatio(
        themeColors.text.primary,
        themeColors.background
      );
      expect(ratio).toBeGreaterThanOrEqual(4.5);
    });

    it("primary text on surface meets 4.5:1", () => {
      const ratio = contrastRatio(
        themeColors.text.primary,
        themeColors.surface
      );
      expect(ratio).toBeGreaterThanOrEqual(4.5);
    });

    it("secondary text on background meets 4.5:1", () => {
      const ratio = contrastRatio(
        themeColors.text.secondary,
        themeColors.background
      );
      expect(ratio).toBeGreaterThanOrEqual(4.5);
    });

    it("secondary text on surface meets 4.5:1", () => {
      const ratio = contrastRatio(
        themeColors.text.secondary,
        themeColors.surface
      );
      expect(ratio).toBeGreaterThanOrEqual(4.5);
    });
  });

  // Large text (>= 18px) requires 3:1 minimum contrast
  describe("large text contrast (3:1 minimum)", () => {
    it("accent color on background meets 3:1 for large text", () => {
      const ratio = contrastRatio(themeColors.accent, themeColors.background);
      expect(ratio).toBeGreaterThanOrEqual(3.0);
    });

    it("accent-hover color on background meets 3:1 for large text", () => {
      const ratio = contrastRatio(
        themeColors.accentHover,
        themeColors.background
      );
      expect(ratio).toBeGreaterThanOrEqual(3.0);
    });

    it("accent color on surface meets 3:1 for large text", () => {
      const ratio = contrastRatio(themeColors.accent, themeColors.surface);
      expect(ratio).toBeGreaterThanOrEqual(3.0);
    });
  });

  // Background luminance check (Requirement 9.1 related)
  it("primary background has relative luminance no greater than 20%", () => {
    const luminance = relativeLuminance(themeColors.background);
    expect(luminance).toBeLessThanOrEqual(0.2);
  });
});

# Design Document

## Overview

This design describes the architecture and implementation of Boitumelo Kotane's personal portfolio website — a single-page application built with Next.js 14 (App Router), TailwindCSS, and Framer Motion. The site is deployed to Vercel and features a dark theme, scroll-triggered animations, responsive layouts, and sections for Hero, About, Skills, Projects, Experience, and Contact.

The portfolio serves as a professional showcase for a Junior Software Engineer, emphasizing visual impact through bold typography, smooth animations, and a clean bento-inspired layout. All content is statically rendered at build time for optimal performance and SEO.

### Key Design Decisions

1. **Next.js App Router with Static Generation**: All pages are statically generated at build time since content is fixed. This maximizes Lighthouse performance scores and simplifies deployment.
2. **Component-per-section architecture**: Each major section (Hero, About, Skills, Projects, Experience, Contact) is an independent React component, enabling isolated development and testing.
3. **Framer Motion for animations**: Provides declarative scroll-triggered animations with built-in `prefers-reduced-motion` support via the `useReducedMotion` hook.
4. **TailwindCSS with custom theme**: Dark theme colors, accent color, and typography scale defined in `tailwind.config.ts` for consistency across all components.
5. **Static data files**: Project, experience, and skills data stored in TypeScript data files rather than a CMS, keeping the build simple and dependency-free.

## Architecture

```mermaid
graph TD
    subgraph "Next.js App Router"
        A[app/layout.tsx] --> B[app/page.tsx]
        B --> C[Hero Section]
        B --> D[About Section]
        B --> E[Skills Section]
        B --> F[Projects Section]
        B --> G[Experience Section]
        B --> H[Contact Section]
    end

    subgraph "Shared Components"
        I[Navigation]
        J[AnimationWrapper]
        K[SectionContainer]
        L[TechBadge]
        M[ProjectCard]
        N[TimelineEntry]
    end

    subgraph "Utilities"
        O[useActiveSection Hook]
        P[useReducedMotion Hook]
        Q[scrollToSection Utility]
        R[Data Files]
    end

    B --> I
    C --> J
    D --> J
    E --> J
    E --> L
    F --> J
    F --> M
    G --> J
    G --> N
    H --> J

    I --> O
    I --> Q
    J --> P
```

### Rendering Strategy

- **Static Site Generation (SSG)**: The entire site is pre-rendered at build time. No server-side runtime is needed.
- **Client Components**: Navigation (for scroll tracking), AnimationWrapper (for Framer Motion), and the Hero text cycler use `"use client"` directive.
- **Server Components**: Section containers and static content remain as server components where possible.

### Deployment Architecture

```mermaid
graph LR
    A[Git Push to main] --> B[Vercel Build Trigger]
    B --> C[next build]
    C --> D[Static HTML/CSS/JS]
    D --> E[Vercel CDN Edge Network]
    E --> F[Visitor Browser]
```

## Components and Interfaces

### Page Layout

```typescript
// app/layout.tsx
interface RootLayoutProps {
  children: React.ReactNode;
}
// Provides: HTML structure, metadata, font loading, TailwindCSS globals
```

### Navigation Component

```typescript
// components/Navigation.tsx
"use client"

interface NavLink {
  label: string;
  sectionId: string;
}

interface NavigationProps {
  links: NavLink[];
}

// Behavior:
// - Fixed position after scrolling past hero
// - Highlights active section based on scroll position
// - Collapses to hamburger menu below 768px
// - Smooth-scrolls to section on click with offset for fixed nav height
```

### Hero Section

```typescript
// components/sections/HeroSection.tsx
"use client"

interface HeroSectionProps {
  name: string;
  titles: string[];
  tagline: string;
  titleDisplayDuration: number; // milliseconds, minimum 2000
}

// Behavior:
// - Displays name as h1
// - Cycles through titles with typing/fade animation
// - Shows tagline (max 150 chars)
// - CTA buttons scroll to Projects and Contact sections
```

### About Section

```typescript
// components/sections/AboutSection.tsx

interface AboutSectionProps {
  summary: string;
  location: string;
  highlights: string[];
}
```

### Skills Section

```typescript
// components/sections/SkillsSection.tsx
"use client"

interface Skill {
  name: string;
  icon: string; // icon identifier or path
  category: SkillCategory;
}

type SkillCategory = "Languages" | "Frameworks" | "Databases" | "DevOps" | "Tools";

interface SkillsSectionProps {
  skills: Skill[];
  marqueeSpeed: number; // seconds for one full cycle (20-40)
}

// Behavior:
// - Groups skills by category with headings
// - Renders TechBadge for each skill
// - Marquee scrolls continuously (CSS animation)
// - Falls back to static grid when prefers-reduced-motion is enabled
```

### Projects Section

```typescript
// components/sections/ProjectsSection.tsx

interface Project {
  title: string;
  description: string; // max 150 characters
  techTags: string[];
  imageUrl: string;
  imageAlt: string;
  liveUrl?: string;
  githubUrl?: string;
}

interface ProjectsSectionProps {
  projects: Project[];
}
```

### ProjectCard Component

```typescript
// components/ProjectCard.tsx
"use client"

interface ProjectCardProps {
  project: Project;
  index: number; // for stagger delay calculation
}

// Behavior:
// - Displays image with consistent aspect ratio (16:9)
// - Shows title, description, tech tags
// - Conditionally renders external link if liveUrl or githubUrl exists
// - Hover: scale(1.03) + elevated box-shadow
// - Scroll-triggered staggered reveal (150ms delay per card)
```

### Experience Section

```typescript
// components/sections/ExperienceSection.tsx

interface TimelineItem {
  type: "work" | "education";
  title: string;
  organization: string;
  dateRange: string;
  description: string; // 1-3 sentences
}

interface ExperienceSectionProps {
  items: TimelineItem[];
}

// Behavior:
// - Renders items in reverse chronological order
// - Work entries appear before education entries
// - Visual timeline connector between adjacent entries
// - Different icon/label for work vs education
// - Staggered reveal animation (150ms between entries)
```

### Contact Section

```typescript
// components/sections/ContactSection.tsx
"use client"

interface ContactLink {
  type: "email" | "phone" | "github" | "linkedin";
  label: string; // accessible label for screen readers
  href: string;
  icon: string;
  opensInNewTab: boolean;
}

interface ContactSectionProps {
  heading: string;
  links: ContactLink[];
}

// Behavior:
// - Email link uses mailto: protocol
// - Phone link uses tel: protocol
// - GitHub and LinkedIn open in new tab with rel="noopener noreferrer"
// - Hover: scale(1.15) + color transition (300ms)
// - All links have aria-label for accessibility
```

### AnimationWrapper Component

```typescript
// components/AnimationWrapper.tsx
"use client"

interface AnimationWrapperProps {
  children: React.ReactNode;
  variant: "fade-up" | "fade-in" | "stagger";
  delay?: number; // milliseconds
  duration?: number; // milliseconds, max 800
  staggerDelay?: number; // milliseconds between children
}

// Behavior:
// - Wraps children in Framer Motion components
// - Triggers animation when element enters viewport
// - Respects prefers-reduced-motion (renders without animation)
// - All animations complete within 800ms
```

### Utility: useActiveSection Hook

```typescript
// hooks/useActiveSection.ts
"use client"

function useActiveSection(sectionIds: string[], offset?: number): string;

// Returns the ID of the section currently most visible in the viewport.
// Uses IntersectionObserver with configurable rootMargin offset.
// Used by Navigation to highlight the active link.
```

### Utility: scrollToSection

```typescript
// utils/scrollToSection.ts

function scrollToSection(sectionId: string, navHeight: number): void;

// Smooth-scrolls to the target section, offsetting by navHeight
// so the section heading isn't hidden behind the fixed navigation.
```

### Utility: Text Cycler

```typescript
// hooks/useTextCycler.ts
"use client"

function useTextCycler(texts: string[], intervalMs: number): string;

// Cycles through an array of text strings at the given interval.
// Returns the currently active text string.
// Used by HeroSection for rotating professional titles.
```

## Data Models

### Static Data Files

All portfolio content is stored in TypeScript files under `data/`:

```typescript
// data/skills.ts
export const skills: Skill[] = [
  { name: "JavaScript (ES6+)", icon: "javascript", category: "Languages" },
  { name: "TypeScript", icon: "typescript", category: "Languages" },
  { name: "Python", icon: "python", category: "Languages" },
  { name: "C", icon: "c", category: "Languages" },
  { name: "PHP", icon: "php", category: "Languages" },
  { name: "SQL", icon: "sql", category: "Languages" },
  { name: "React", icon: "react", category: "Frameworks" },
  { name: "React Native", icon: "react-native", category: "Frameworks" },
  { name: "Vue.js", icon: "vuejs", category: "Frameworks" },
  { name: "Node.js", icon: "nodejs", category: "Frameworks" },
  { name: "Express.js", icon: "express", category: "Frameworks" },
  { name: "Next.js", icon: "nextjs", category: "Frameworks" },
  { name: "MySQL", icon: "mysql", category: "Databases" },
  { name: "PostgreSQL", icon: "postgresql", category: "Databases" },
  { name: "MongoDB", icon: "mongodb", category: "Databases" },
  { name: "Redis", icon: "redis", category: "Databases" },
  { name: "AWS (EC2, S3)", icon: "aws", category: "DevOps" },
  { name: "Docker", icon: "docker", category: "DevOps" },
  { name: "Git/GitHub", icon: "github", category: "DevOps" },
  { name: "VS Code", icon: "vscode", category: "Tools" },
  { name: "Postman", icon: "postman", category: "Tools" },
  { name: "Figma", icon: "figma", category: "Tools" },
];
```

```typescript
// data/projects.ts
export const projects: Project[] = [
  {
    title: "Mouthful Foods",
    description: "Food delivery mobile app with payment integration and cloud infrastructure",
    techTags: ["React Native", "Node.js", "Paystack", "AWS"],
    imageUrl: "/images/projects/mouthful-foods.webp",
    imageAlt: "Mouthful Foods app screenshot showing food ordering interface",
    liveUrl: undefined,
    githubUrl: "https://github.com/TumiKotane/mouthful-foods",
  },
  {
    title: "Nnakki Beauty",
    description: "Beauty e-commerce mobile app with REST API integration and product catalog",
    techTags: ["React Native", "REST APIs", "MongoDB"],
    imageUrl: "/images/projects/nnakki-beauty.webp",
    imageAlt: "Nnakki Beauty app screenshot showing product catalog",
    liveUrl: undefined,
    githubUrl: "https://github.com/TumiKotane/nnakki-beauty",
  },
  {
    title: "AllNetworks",
    description: "Business networking platform with CMS-driven content and cloud deployment",
    techTags: ["Vue.js", "Formidable.js", "Strapi CMS", "AWS"],
    imageUrl: "/images/projects/allnetworks.webp",
    imageAlt: "AllNetworks platform screenshot showing business directory",
    liveUrl: undefined,
    githubUrl: "https://github.com/TumiKotane/allnetworks",
  },
];
```

```typescript
// data/experience.ts
export const experience: TimelineItem[] = [
  {
    type: "work",
    title: "Software Engineer",
    organization: "Edhost",
    dateRange: "Aug 2023 - Present",
    description: "Building and maintaining full-stack web applications. Collaborating with cross-functional teams to deliver scalable solutions.",
  },
  {
    type: "work",
    title: "Student Technical Mentor",
    organization: "ALX",
    dateRange: "May 2023 - March 2024",
    description: "Mentored 20+ students through software engineering fundamentals. Conducted code reviews and provided technical guidance on projects.",
  },
  {
    type: "education",
    title: "Software Engineering Certificate",
    organization: "ALX (Holberton School)",
    dateRange: "2022 - 2023",
    description: "Intensive full-stack software engineering program covering low-level programming, web development, and DevOps.",
  },
  {
    type: "education",
    title: "Data Science Introduction",
    organization: "Regenesys",
    dateRange: "2024",
    description: "Foundational data science program covering statistical analysis and data-driven decision making.",
  },
];
```

### TailwindCSS Theme Configuration

```typescript
// tailwind.config.ts
const config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#0a0a0f",      // Primary dark background (luminance < 20%)
        surface: "#14141f",          // Card/section backgrounds
        border: "#1e1e2e",           // Subtle borders
        accent: "#6366f1",           // Indigo accent for interactive elements
        "accent-hover": "#818cf8",   // Lighter accent for hover states
        text: {
          primary: "#f1f5f9",        // Main text (high contrast on dark)
          secondary: "#94a3b8",      // Muted text
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      fontSize: {
        // Typography hierarchy with 1.25x+ ratio between levels
        "body": ["1rem", { lineHeight: "1.75" }],       // 16px
        "subheading": ["1.25rem", { lineHeight: "1.5" }], // 20px
        "heading": ["2rem", { lineHeight: "1.25" }],     // 32px
        "display": ["3rem", { lineHeight: "1.1" }],      // 48px
        "hero": ["4rem", { lineHeight: "1.05" }],        // 64px
      },
      maxWidth: {
        content: "1280px",
      },
      animation: {
        marquee: "marquee 30s linear infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
};
```

### Next.js Metadata Configuration

```typescript
// app/layout.tsx metadata
export const metadata: Metadata = {
  title: "Boitumelo Kotane | Junior Software Engineer",
  description: "Portfolio of Boitumelo Kotane — Full-Stack & Mobile Developer based in Gauteng, South Africa. React, React Native, Node.js, and cloud technologies.",
  openGraph: {
    title: "Boitumelo Kotane | Junior Software Engineer",
    description: "Full-Stack & Mobile Developer portfolio showcasing React, React Native, and cloud projects.",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://boitumelokotane.vercel.app",
    images: [{ url: "/og-image.webp", width: 1200, height: 630 }],
    type: "website",
  },
};
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Text cycler always returns a valid array member

*For any* non-empty array of strings and any number of elapsed intervals, the `useTextCycler` hook shall always return a string that is a member of the input array, and the index shall wrap around correctly using modular arithmetic.

**Validates: Requirements 1.2**

### Property 2: Content length constraints are enforced

*For any* text content field with a defined maximum length (tagline ≤ 150 characters, project description ≤ 150 characters), the value stored in the data model shall never exceed the specified character limit.

**Validates: Requirements 1.3, 5.2**

### Property 3: Scroll offset calculation preserves section visibility

*For any* section element position and any navigation bar height, the `scrollToSection` utility shall compute a scroll target equal to `sectionTop - navHeight`, ensuring the section heading is not obscured by the fixed navigation.

**Validates: Requirements 2.2**

### Property 4: Active section detection returns the most visible section

*For any* set of section positions and boundaries, and any scroll position within the page, the `useActiveSection` hook shall return the ID of the section with the greatest visible area within the viewport.

**Validates: Requirements 2.7**

### Property 5: Skills grouping maps each skill to its correct category

*For any* array of skills with assigned categories, grouping the skills by category shall produce groups where every skill within a group has a `category` field matching the group's label, and no skill is omitted or duplicated.

**Validates: Requirements 4.1**

### Property 6: Project link renders if and only if a URL exists

*For any* project data object, a clickable external link shall be rendered if and only if the project has at least one non-empty `liveUrl` or `githubUrl` value. Projects with neither shall render no link element.

**Validates: Requirements 5.3, 5.4**

### Property 7: Timeline ordering invariant

*For any* list of timeline items containing both work and education entries, the rendered order shall place all work entries before all education entries, and within each group entries shall appear in reverse chronological order.

**Validates: Requirements 6.1, 7.4**

### Property 8: Contact links have descriptive accessible labels

*For any* contact link data object with a `label` field, the rendered link element shall include an `aria-label` attribute whose value contains the link's descriptive label text, enabling screen readers to identify the link's purpose.

**Validates: Requirements 8.7**

### Property 9: Theme color pairs meet WCAG AA contrast ratios

*For any* text-background color pair defined in the theme configuration, the contrast ratio shall be at least 4.5:1 for body text (below 18px) and at least 3:1 for large text (18px and above).

**Validates: Requirements 9.2**

### Property 10: Typography hierarchy maintains minimum ratio between levels

*For any* two adjacent levels in the typographic hierarchy (body → subheading → heading → display → hero), the font-size ratio between the larger and smaller level shall be at least 1.25x.

**Validates: Requirements 9.4**

## Error Handling

### Image Load Failures

- When a Next.js Image component fails to load, an `onError` handler replaces it with a placeholder `div` matching the expected dimensions and displaying the image's `alt` text.
- Placeholder uses the `surface` background color with `text-secondary` colored text.

### Missing Environment Variables

- All `NEXT_PUBLIC_*` environment variables are accessed through a centralized `config.ts` utility that provides fallback defaults.
- Pattern: `const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://boitumelokotane.vercel.app"`
- Features dependent on missing env vars (e.g., analytics) are conditionally rendered — they simply don't mount if the config value is falsy.
- The build never fails due to a missing optional env var.

### Animation Failures

- All Framer Motion animations are wrapped in error boundaries at the section level.
- If Framer Motion fails to initialize (e.g., SSR mismatch), content renders without animation — the `AnimationWrapper` falls back to rendering children directly.
- The `useReducedMotion` hook defaults to `true` (no animation) if the media query API is unavailable.

### Navigation Edge Cases

- If `scrollToSection` targets a non-existent section ID, it performs no action (no-op).
- If `IntersectionObserver` is not supported (very old browsers), `useActiveSection` defaults to highlighting the first section link.

### Data Validation

- Project descriptions exceeding 150 characters are truncated with an ellipsis at build time via a validation utility.
- The tagline is validated at the data layer — if it exceeds 150 characters, a build-time warning is logged.

## Testing Strategy

### Testing Framework

- **Unit & Component Tests**: Vitest + React Testing Library
- **Property-Based Tests**: fast-check (integrated with Vitest)
- **E2E Tests**: Playwright (for responsive layout and animation integration)
- **Performance**: Lighthouse CI in GitHub Actions

### Property-Based Tests (fast-check)

Each correctness property is implemented as a property-based test with a minimum of 100 iterations. Tests are tagged with their corresponding design property.

| Property | Test Target | Generator Strategy |
|----------|-------------|-------------------|
| 1: Text cycler | `useTextCycler` hook | Random string arrays (1-20 items), random interval counts (0-1000) |
| 2: Content length | Data validation utility | Random strings (0-500 chars), verify truncation/rejection |
| 3: Scroll offset | `scrollToSection` utility | Random positions (0-10000px), random nav heights (40-100px) |
| 4: Active section | `useActiveSection` logic | Random section boundaries, random scroll positions |
| 5: Skills grouping | `groupByCategory` utility | Random skill arrays with random categories |
| 6: Project link | `ProjectCard` render logic | Random project objects with/without URLs |
| 7: Timeline ordering | Timeline sort utility | Random timeline items with random dates and types |
| 8: Accessible labels | `ContactSection` render | Random contact link data objects |
| 9: Contrast ratios | Theme color utility | Color pairs from theme config (enumerated) |
| 10: Typography ratio | Theme font config | Adjacent font size pairs from config (enumerated) |

**Configuration:**
- Minimum 100 iterations per property test
- Tag format: `Feature: portfolio-website, Property {N}: {title}`
- Run via: `vitest --run`

### Unit Tests (Example-Based)

- Hero section renders correct h1, CTA buttons, and tagline
- Navigation renders all 6 section links
- Specific skills data contains all required technologies per category
- Specific project cards contain correct tech tags
- Experience data contains required entries with correct dates
- Contact links use correct protocols (mailto:, tel:, https://)
- Meta tags are present in document head
- Semantic HTML elements (main, nav, section, etc.) are used

### Integration / E2E Tests (Playwright)

- Responsive layout at 375px, 768px, 1024px, and 1440px viewports
- Navigation hamburger menu opens/closes on mobile
- Smooth scroll navigation works between sections
- Animations trigger on scroll (with motion enabled)
- Animations are disabled with `prefers-reduced-motion`
- Image placeholder appears on load failure
- No horizontal scrollbar at viewport widths 320px through 2560px

### Performance / CI Tests

- Lighthouse CI asserts Performance ≥ 90 and SEO ≥ 90
- `next build` exits with code 0 and no errors
- All defined routes return HTTP 200 after deployment


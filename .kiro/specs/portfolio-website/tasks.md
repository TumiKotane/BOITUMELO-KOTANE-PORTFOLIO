# Implementation Plan: Portfolio Website

## Overview

Build Boitumelo Kotane's personal portfolio website as a Next.js 14 App Router application with TailwindCSS and Framer Motion. The implementation follows a bottom-up approach: project scaffolding and configuration first, then shared utilities and components, then individual sections, and finally integration and wiring.

## Tasks

- [x] 1. Set up project structure, configuration, and core utilities
  - [x] 1.1 Initialize Next.js 14 project with TailwindCSS and configure theme
    - Initialize Next.js 14 with App Router and TypeScript
    - Install dependencies: tailwindcss, framer-motion, react-icons (or similar icon library)
    - Configure `tailwind.config.ts` with the dark theme colors (background, surface, border, accent, text), font families (Inter, JetBrains Mono), font size hierarchy (body, subheading, heading, display, hero), max-width, and marquee keyframes as specified in the design
    - Create `app/globals.css` with Tailwind directives and base dark theme styles
    - Set up `app/layout.tsx` with metadata (title, description, Open Graph tags), font loading, and HTML structure using semantic elements
    - _Requirements: 9.1, 9.2, 9.3, 9.4, 12.3, 12.5_

  - [x] 1.2 Create static data files and TypeScript interfaces
    - Create `types/index.ts` with all interfaces: `NavLink`, `Skill`, `SkillCategory`, `Project`, `TimelineItem`, `ContactLink`
    - Create `data/skills.ts` with all 22 skills organized by category (Languages, Frameworks, Databases, DevOps, Tools)
    - Create `data/projects.ts` with Mouthful Foods, Nnakki Beauty, and AllNetworks project data
    - Create `data/experience.ts` with work entries (Edhost, ALX) and education entries (ALX/Holberton, Regenesys)
    - Create `data/contact.ts` with email, phone, GitHub, and LinkedIn links including accessible labels
    - _Requirements: 4.4, 4.5, 4.6, 4.7, 4.8, 5.1, 5.5, 5.6, 5.7, 6.2, 6.3, 7.1, 8.2, 8.3, 8.4, 8.5_

  - [x] 1.3 Create shared utility hooks and functions
    - Create `utils/scrollToSection.ts` that smooth-scrolls to a section offset by nav height
    - Create `hooks/useActiveSection.ts` using IntersectionObserver to return the most visible section ID
    - Create `hooks/useTextCycler.ts` that cycles through an array of strings at a given interval
    - Create `hooks/useReducedMotion.ts` wrapping Framer Motion's `useReducedMotion` with a safe fallback
    - Create `utils/config.ts` for centralized environment variable access with fallback defaults
    - _Requirements: 2.2, 2.7, 1.2, 10.4, 13.3, 13.4_

  - [x] 1.4 Write property tests for utility hooks and functions
    - **Property 1: Text cycler always returns a valid array member**
    - **Property 3: Scroll offset calculation preserves section visibility**
    - **Property 4: Active section detection returns the most visible section**
    - **Validates: Requirements 1.2, 2.2, 2.7**

  - [x] 1.5 Write property tests for data validation and theme configuration
    - **Property 2: Content length constraints are enforced**
    - **Property 9: Theme color pairs meet WCAG AA contrast ratios**
    - **Property 10: Typography hierarchy maintains minimum ratio between levels**
    - **Validates: Requirements 1.3, 5.2, 9.2, 9.4**

- [x] 2. Implement shared components
  - [x] 2.1 Create AnimationWrapper component
    - Create `components/AnimationWrapper.tsx` as a client component
    - Implement variants: `fade-up`, `fade-in`, `stagger` using Framer Motion's `motion` and `useInView`
    - Accept `delay`, `duration` (max 800ms), and `staggerDelay` props
    - Respect `prefers-reduced-motion` by rendering children without animation when enabled
    - Implement error boundary fallback that renders children directly if Framer Motion fails
    - _Requirements: 10.1, 10.4, 10.5_

  - [x] 2.2 Create SectionContainer component
    - Create `components/SectionContainer.tsx` with semantic `<section>` element
    - Accept `id`, `className`, and `children` props
    - Apply max-width (1280px), centered layout, and consistent padding
    - _Requirements: 11.4, 12.5_

  - [x] 2.3 Create TechBadge component
    - Create `components/TechBadge.tsx` displaying a skill icon and name
    - Style with dark surface background, border, and accent highlights
    - Support staggered animation via AnimationWrapper
    - _Requirements: 4.2, 4.9_

  - [x] 2.4 Create ProjectCard component
    - Create `components/ProjectCard.tsx` as a client component
    - Display project image (16:9 aspect ratio) using Next.js Image with error placeholder
    - Show title, description, tech tags, and conditional external link
    - Implement hover effect: scale(1.03) + elevated box-shadow
    - Conditionally render link only if `liveUrl` or `githubUrl` exists
    - _Requirements: 5.2, 5.3, 5.4, 5.8, 12.4, 12.6_

  - [x] 2.5 Write property test for ProjectCard link rendering
    - **Property 6: Project link renders if and only if a URL exists**
    - **Validates: Requirements 5.3, 5.4**

  - [x] 2.6 Create TimelineEntry component
    - Create `components/TimelineEntry.tsx` displaying role, organization, date range, and description
    - Differentiate work vs education entries with distinct icons/labels
    - Render visual timeline connector between adjacent entries
    - Support staggered reveal animation
    - _Requirements: 6.4, 6.5, 6.6, 7.2, 7.3_

- [x] 3. Implement Navigation component
  - [x] 3.1 Create Navigation component with desktop and mobile views
    - Create `components/Navigation.tsx` as a client component
    - Render links to all 6 sections (Hero, About, Skills, Projects, Experience, Contact)
    - Implement fixed positioning after scrolling past hero
    - Highlight active section link using `useActiveSection` hook
    - Implement smooth-scroll on click using `scrollToSection` utility
    - Collapse to hamburger menu below 768px with full-viewport overlay
    - Ensure mobile menu links have minimum 44x44px tap targets
    - Close overlay on link click or close button press
    - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7_

  - [x] 3.2 Write unit tests for Navigation component
    - Test all 6 section links render
    - Test hamburger menu toggle on mobile viewport
    - Test active section highlighting
    - _Requirements: 2.1, 2.4, 2.7_

- [x] 4. Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [x] 5. Implement page sections
  - [x] 5.1 Implement Hero Section
    - Create `components/sections/HeroSection.tsx` as a client component
    - Display "Boitumelo Kotane" as h1 (largest text element using `hero` font size)
    - Implement text cycler for titles: "Junior Software Engineer", "Full-Stack Developer", "Mobile App Developer" with 2+ second display duration
    - Display tagline (≤150 chars) summarizing expertise
    - Add CTA buttons: "Projects" scrolling to Projects section, "Contact" scrolling to Contact section
    - Ensure section is fully visible within initial viewport (100vh)
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 1.6_

  - [x] 5.2 Implement About Section
    - Create `components/sections/AboutSection.tsx`
    - Display professional summary mentioning Software Engineer role at Edhost
    - Mention location: Gauteng, South Africa
    - Highlight mentoring 20+ students at ALX
    - Wrap content in AnimationWrapper with `fade-up` variant
    - _Requirements: 3.1, 3.2, 3.3, 3.4_

  - [x] 5.3 Implement Skills Section
    - Create `components/sections/SkillsSection.tsx` as a client component
    - Group skills by category with labeled headings (Languages, Frameworks, Databases, DevOps, Tools)
    - Render TechBadge for each skill with staggered fade-in (50-100ms delay between badges)
    - Implement Tech_Stack_Marquee with continuous horizontal scroll (CSS animation, 30s cycle)
    - Fall back to static grid layout when `prefers-reduced-motion` is enabled
    - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 4.7, 4.8, 4.9, 4.10_

  - [x] 5.4 Write property test for skills grouping
    - **Property 5: Skills grouping maps each skill to its correct category**
    - **Validates: Requirements 4.1**

  - [x] 5.5 Implement Projects Section
    - Create `components/sections/ProjectsSection.tsx`
    - Render ProjectCard for each project with staggered reveal (150ms delay between cards)
    - Wrap in AnimationWrapper for scroll-triggered entrance
    - _Requirements: 5.1, 5.9_

  - [x] 5.6 Implement Experience Section
    - Create `components/sections/ExperienceSection.tsx`
    - Render work entries in reverse chronological order before education entries
    - Use TimelineEntry component for each item
    - Apply staggered reveal animation (150ms between entries)
    - _Requirements: 6.1, 6.2, 6.3, 6.4, 6.5, 6.6, 7.1, 7.2, 7.3, 7.4_

  - [x] 5.7 Write property test for timeline ordering
    - **Property 7: Timeline ordering invariant**
    - **Validates: Requirements 6.1, 7.4**

  - [x] 5.8 Implement Contact Section
    - Create `components/sections/ContactSection.tsx` as a client component
    - Display heading inviting visitors to get in touch
    - Render email link (mailto:bkotane@icloud.com), phone link (tel:+27815280418)
    - Render GitHub and LinkedIn links opening in new tabs with `rel="noopener noreferrer"`
    - Add `aria-label` to each link for screen reader accessibility
    - Implement hover effect: scale(1.15) + color transition (300ms)
    - Wrap in AnimationWrapper for fade-in entrance
    - _Requirements: 8.1, 8.2, 8.3, 8.4, 8.5, 8.6, 8.7, 8.8_

  - [x] 5.9 Write property test for contact link accessibility
    - **Property 8: Contact links have descriptive accessible labels**
    - **Validates: Requirements 8.7**

- [x] 6. Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [x] 7. Wire together main page and responsive layout
  - [x] 7.1 Assemble main page with all sections
    - Create `app/page.tsx` composing all section components in order: Hero, About, Skills, Projects, Experience, Contact
    - Include Navigation component
    - Use semantic HTML: `<main>` wrapping sections, `<nav>` for navigation
    - Ensure proper section IDs for scroll navigation
    - _Requirements: 12.5_

  - [x] 7.2 Implement responsive layout with TailwindCSS
    - Apply mobile-first single-column layout (base styles for <768px)
    - Add tablet breakpoint (768px-1024px): two-column grid for Skills, Projects, Experience
    - Add desktop breakpoint (>1024px): full multi-column layout, max-width 1280px centered
    - Ensure minimum touch targets of 44x44px on mobile
    - Ensure minimum body font 16px, heading font 20px across all viewports
    - Prevent horizontal overflow at all viewport widths (320px-2560px)
    - _Requirements: 11.1, 11.2, 11.3, 11.4, 11.5, 11.6, 11.7_

  - [x] 7.3 Add image optimization and error handling
    - Use Next.js Image component for all project images with lazy loading
    - Implement `onError` handler showing placeholder with alt text on image load failure
    - Add placeholder images to `public/images/projects/` directory
    - _Requirements: 12.4, 12.6_

  - [x] 7.4 Write unit tests for page assembly and responsive behavior
    - Test all sections render on main page
    - Test semantic HTML structure (main, nav, section elements)
    - Test image placeholder appears on load error
    - _Requirements: 12.5, 12.6_

- [x] 8. Deployment configuration and final validation
  - [x] 8.1 Configure for Vercel deployment
    - Verify `next.config.js` uses default Next.js settings (no custom server)
    - Ensure `NEXT_PUBLIC_` env vars are used for client-side config with graceful fallbacks
    - Verify `next build` completes with exit code 0 and no errors
    - Add `.env.example` documenting available environment variables
    - _Requirements: 13.1, 13.2, 13.3, 13.4_

  - [x] 8.2 Write integration tests for build and accessibility
    - Test `next build` succeeds without errors
    - Test meta tags (title, description, OG tags) are present in rendered HTML
    - Test all routes return HTTP 200
    - Test WCAG AA contrast compliance for theme colors
    - _Requirements: 12.1, 12.2, 12.3, 13.2, 13.6_

- [x] 9. Final checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation
- Property tests validate universal correctness properties from the design document
- Unit tests validate specific examples and edge cases
- The project uses TypeScript throughout as specified in the design
- All animations respect `prefers-reduced-motion` for accessibility
- Static data files keep the build simple with no external CMS dependencies

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1.1"] },
    { "id": 1, "tasks": ["1.2", "1.3"] },
    { "id": 2, "tasks": ["1.4", "1.5", "2.1", "2.2"] },
    { "id": 3, "tasks": ["2.3", "2.4", "2.6"] },
    { "id": 4, "tasks": ["2.5", "3.1"] },
    { "id": 5, "tasks": ["3.2", "5.1", "5.2", "5.3", "5.8"] },
    { "id": 6, "tasks": ["5.4", "5.5", "5.6", "5.9"] },
    { "id": 7, "tasks": ["5.7", "7.1"] },
    { "id": 8, "tasks": ["7.2", "7.3"] },
    { "id": 9, "tasks": ["7.4", "8.1"] },
    { "id": 10, "tasks": ["8.2"] }
  ]
}
```

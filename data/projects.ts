import { Project } from "@/types";

export interface ProjectDetailed extends Project {
  role?: string;
  contributions?: string[];
  skills?: string[];
  playStoreUrl?: string;
  websiteUrl?: string;
}

export const projects: ProjectDetailed[] = [
  {
    title: "Mouthful Foods",
    description:
      "Payment infrastructure and API layer for a multi-vendor food delivery platform — transactions, payouts, webhooks, and third-party integrations.",
    techTags: ["Laravel", "AdonisJS", "React Native", "Paystack", "Stripe", "AWS EC2", "Firebase", "TypeScript"],
    imageUrl: "/images/projects/mouthful-foods.svg",
    imageAlt: "Mouthful Foods app",
    liveUrl: "https://mouthfulfoods.com/",
    githubUrl: undefined,
    playStoreUrl: "https://play.google.com/store/apps/details?id=io.instamobile.mouthfulfoodsconsumerapp&pcampaignid=web_share",
    websiteUrl: "https://mouthfulfoods.com/",
    role: "Payments & Integration Engineer",
    contributions: [
      "RESTful payments API (Laravel) — Paystack payment links, webhooks, tokenized card charges, multi-party payouts",
      "Wallet & earnings service (AdonisJS/TypeScript) — split payment logic for marketplace model",
      "Stripe + Paystack integration in React Native checkout — saved cards, vouchers, in-app wallet",
      "Webhook-driven order state management across mobile, Cloud Functions, and backend APIs",
      "AWS EC2 deployment — Nginx, MySQL, SSL, automated deploy scripts",
    ],
    skills: [
      "Payment systems — Tokenization, webhooks, idempotency, refunds, split payouts",
      "Multi-service architecture — Firebase ↔ Laravel ↔ AdonisJS ↔ Mobile",
      "DevOps — Linux server management, Nginx, deploy automation",
    ],
  },
  {
    title: "Palettes",
    description:
      "Beauty marketplace for locating professionals and booking house calls or in-store appointments — escrow payments and distance-based pricing.",
    techTags: ["React Native", "Express.js", "Node.js", "Paystack", "AWS EC2", "MongoDB"],
    imageUrl: "/images/projects/nnakki-beauty.svg",
    imageAlt: "Palettes beauty booking app",
    liveUrl: "https://palettes.co.za/",
    githubUrl: undefined,
    websiteUrl: "https://palettes.co.za/",
    role: "Payments & Backend Engineer",
    contributions: [
      "Escrow payment system (Express/Node.js + Paystack) — funds held until service completion",
      "Distance-based pricing engine — per-km charge calculation for house call bookings",
      "Booking flow for house calls and in-store with real-time availability",
      "Paystack webhooks for payment confirmation, refunds, and professional payouts",
      "AWS EC2 deployment — Node.js, Nginx, SSL",
    ],
    skills: [
      "Escrow payments — Hold, release, refund logic for marketplace trust",
      "Geolocation pricing — Distance calculation and per-km charges",
      "Marketplace architecture — Two-sided platform connecting customers with professionals",
    ],
  },
  {
    title: "Lefase",
    description:
      "Complete backend API for a video streaming platform — video management, live streaming, social features, auth, and creator analytics.",
    techTags: ["Node.js", "TypeScript", "GraphQL", "Prisma", "PostgreSQL", "Redis", "Docker", "WebSocket"],
    imageUrl: "/images/projects/allnetworks.svg",
    imageAlt: "Lefase video streaming platform",
    liveUrl: undefined,
    githubUrl: undefined,
    role: "Backend Developer",
    contributions: [
      "Complete GraphQL API (20+ queries/mutations, real-time subscriptions via WebSocket)",
      "Auth system — JWT with refresh token rotation, account lockout after 5 failed attempts",
      "Video module — CRUD, trending, search, recommendations, shorts, category filtering",
      "Live streaming — stream lifecycle, real-time chat with throttling (5 msg/10s)",
      "Creator dashboard — analytics queries (views, subscribers, revenue, engagement)",
      "Redis-backed rate limiting, input sanitization (XSS prevention), query depth limiting",
      "Frontend integration — connected React app to GraphQL API, auth flows, real-time features",
    ],
    skills: [
      "GraphQL — Schema design, subscriptions, query depth limiting",
      "Security — Helmet, CORS, Zod validation, HTML sanitization, token rotation",
      "Infrastructure — Docker Compose (PostgreSQL + Redis + API), PM2 cluster mode",
    ],
  },
  {
    title: "AllNetworks",
    description:
      "REST API aggregating fibre and LTE coverage data from multiple South African ISPs — address autocomplete, coverage checking, and order processing.",
    techTags: ["TypeScript", "Formidable.js", "Axios", "Jest", "Strapi CMS", "GitHub Actions"],
    imageUrl: "/images/projects/allnetworks.svg",
    imageAlt: "AllNetworks coverage API",
    liveUrl: "https://www.allnetwork.co.za/",
    githubUrl: undefined,
    websiteUrl: "https://www.allnetwork.co.za/",
    role: "Backend Developer",
    contributions: [
      "Third-party API integration — Vodacom Feasibility, Telkom Geocode, Strapi CMS with error handling",
      "Concurrent coverage checks — parallel feasibility requests (Promise.all) with deduplication",
      "Request validation layer — dedicated validation classes for all inputs",
      "Fixed flaky tests — Jest module-level mocking, full suite runs in <5s with zero external deps",
      "CI/CD pipeline — GitHub Actions for automated testing and deployment",
    ],
    skills: [
      "API integration — Orchestrating multiple third-party services",
      "Testing — Jest mocking, deterministic test suites, CI reliability",
      "Service architecture — Controllers, validation, service classes separation",
    ],
  },
];

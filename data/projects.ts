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
    title: "Lefase + Sport Africa + LSA Dashboard",
    description:
      "Multi-service live sports streaming and scoring ecosystem — centralized match control, real-time event broadcasting, RAG-powered AI validation, and a sport-agnostic engine serving football, cricket, boxing, and motorsport.",
    techTags: ["Node.js", "TypeScript", "GraphQL Yoga", "Express", "Prisma", "PostgreSQL", "Redis", "WebSocket", "Docker", "PGVector", "OpenAI API"],
    imageUrl: "/images/projects/edhost.svg",
    imageAlt: "Lefase Sport Africa LSA Dashboard ecosystem",
    liveUrl: undefined,
    githubUrl: undefined,
    role: "Backend Architect & AI Engineer",
    contributions: [
      "Multi-service platform: Lefase (streaming + overlays), Sport Africa (consumer scores/content), LSA Dashboard (centralized match control) — connected via Redis pub/sub and shared APIs",
      "Real-time event pipeline: reporter submits goal/card/sub → event processor validates → Redis broadcasts → both consumer apps update within sub-second latency",
      "RAG-powered AI assistant using PGVector for semantic search over league rules, rosters, and match history — validates events and answers natural language queries about live matches",
      "Sport-agnostic engine: configurable scoring types, time structures, discipline rules, and formations per sport — single codebase serving football, cricket, boxing, motorsport",
      "Complete GraphQL API (Lefase) with 20+ queries/mutations, real-time subscriptions, Redis-backed rate limiting, and Dockerised deployment with PM2 cluster mode",
      "AI-assisted event validation layer using RAG with PGVector embeddings — indexing league rules and roster data to flag invalid submissions before broadcast",
      "Reporter authentication (phone + PIN), staff JWT auth, rate limiting, and Row Level Security across the multi-tenant scoring pipeline",
    ],
    skills: [
      "Real-time architecture — WebSocket + Redis pub/sub for sub-second event broadcasting",
      "RAG & AI — PGVector embeddings, semantic search, event validation via retrieval-augmented generation",
      "GraphQL — Schema design, subscriptions, query depth limiting, 20+ queries/mutations",
      "Multi-service design — Shared APIs, Redis messaging, sport-agnostic configuration engine",
    ],
  },
  {
    title: "Smart Class SA",
    description:
      "Multi-tenant AI-powered ed-tech platform serving schools with live video classrooms, educational games, ebook libraries, and a RAG-powered AI tutoring assistant grounded in CAPS curriculum content.",
    techTags: ["Node.js", "Express", "MongoDB", "Atlas Vector Search", "OpenAI API", "Agora", "Multer", "JWT"],
    imageUrl: "/images/projects/edhost.svg",
    imageAlt: "Smart Class SA ed-tech platform",
    liveUrl: undefined,
    githubUrl: undefined,
    role: "Full-Stack & AI Engineer",
    contributions: [
      "Multi-tenant platform with live video classrooms (Agora signaling, attendance tracking, hand-raising, chat), educational games, and ebook libraries — all tenant-scoped with role-based access control",
      "RAG-powered AI tutoring assistant that ingests CAPS curriculum PDFs, chunks text with recursive splitting (500 tokens, 50 overlap), embeds via OpenAI, and retrieves grounded answers filtered by grade and subject metadata",
      "Hybrid search (BM25 + vector similarity fused with Reciprocal Rank Fusion) to handle both semantic curriculum questions and exact-match CAPS policy codes/learning outcomes",
      "Response caching with SHA-256 key normalization and TTL expiry — achieving 30-40% cache hit rates on repeated student queries, cutting API costs proportionally",
      "Token budgeting per tenant to prevent cost overruns, rejecting over-budget requests before the LLM call",
      "Multi-tenant content isolation: games, ebooks, recordings, and AI context all scoped by tenantId with fallback to shared/global resources",
    ],
    skills: [
      "RAG pipelines — PDF ingestion, recursive text splitting, embedding, metadata-filtered retrieval",
      "Hybrid search — BM25 + vector similarity with Reciprocal Rank Fusion",
      "Cost optimization — Response caching (SHA-256), token budgeting per tenant, prompt engineering to eliminate hallucination",
      "Multi-tenant architecture — Content isolation, role-based access, tenant-scoped AI context",
    ],
  },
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
      "RESTful payments API (Laravel) — Paystack payment links, webhooks, tokenized card charges, refund automation, multi-party split payouts",
      "Wallet & earnings microservice (AdonisJS/TypeScript) — split payment logic, top-up flows, driver withdrawal functionality",
      "Stripe + Paystack integration in React Native checkout — saved cards, voucher redemption, in-app wallet payments",
      "Webhook-driven order state management across mobile, Cloud Functions, and backend APIs",
      "AWS EC2 deployment — Nginx, MySQL, SSL, automated deploy scripts — 99.9% uptime",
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
      "Escrow payment system (Express/Node.js + Paystack) — funds held until service completion, then released to professionals",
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
    role: "Backend Architect",
    contributions: [
      "Complete GraphQL API (20+ queries/mutations, real-time subscriptions via WebSocket)",
      "Auth system — JWT with 15-minute access tokens, refresh token rotation, account lockout after 5 failed attempts",
      "Video module — CRUD, trending, search, recommendations, shorts, category filtering",
      "Live streaming — stream lifecycle, real-time chat with throttling (5 msg/10s)",
      "Creator dashboard — analytics queries (views, subscribers, revenue, engagement)",
      "Redis-backed rate limiting, input sanitization (XSS prevention), query depth limiting",
      "Dockerised deployment with Docker Compose (PostgreSQL + Redis + API) and PM2 cluster mode",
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
    techTags: ["TypeScript", "Formidable.js", "Axios", "Jest", "Supertest", "Strapi CMS", "GitHub Actions"],
    imageUrl: "/images/projects/allnetworks.svg",
    imageAlt: "AllNetworks coverage API",
    liveUrl: "https://www.allnetwork.co.za/",
    githubUrl: undefined,
    websiteUrl: "https://www.allnetwork.co.za/",
    role: "Backend Developer",
    contributions: [
      "Third-party API integration — Vodacom, Telkom, and Strapi CMS with concurrent parallel requests and result deduplication",
      "Request validation layer — dedicated validation classes for all inputs",
      "Full Jest test suite with mocked dependencies — deterministic runs under 5 seconds",
      "CI/CD pipeline — GitHub Actions for automated testing and deployment",
    ],
    skills: [
      "API integration — Orchestrating multiple third-party services with parallel requests",
      "Testing — Jest mocking, deterministic test suites, CI reliability",
      "Service architecture — Controllers, validation, service classes separation",
    ],
  },
];

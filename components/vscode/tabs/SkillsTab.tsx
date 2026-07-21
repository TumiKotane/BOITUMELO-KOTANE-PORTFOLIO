"use client";

import { useState } from "react";

interface SkillNode {
  name: string;
  icon: string;
  color: string;
  projects: string[];
  description: string;
}

const skillCategories: { title: string; color: string; skills: SkillNode[] }[] = [
  {
    title: "Languages",
    color: "#f7df1e",
    skills: [
      { name: "TypeScript", icon: "TS", color: "#3178c6", projects: ["Mouthful Foods", "Palettes", "Lefase", "AllNetworks", "LSA Dashboard", "Smart Class SA"], description: "Primary language for all backend services and type-safe frontend work" },
      { name: "JavaScript", icon: "JS", color: "#f7df1e", projects: ["Mouthful Foods", "Palettes", "AllNetworks", "Smart Class SA"], description: "ES6+ for React Native mobile apps and Node.js services" },
      { name: "PHP", icon: "PHP", color: "#777bb4", projects: ["Mouthful Foods"], description: "Laravel payments API — Paystack integration, webhooks, split payouts" },
      { name: "Python", icon: "PY", color: "#3776ab", projects: [], description: "Scripting, automation, and ALX mentorship curriculum" },
      { name: "SQL", icon: "SQL", color: "#e48e00", projects: ["Mouthful Foods", "Lefase", "LSA Dashboard"], description: "PostgreSQL and MySQL schema design, queries, migrations" },
      { name: "GraphQL", icon: "GQL", color: "#e535ab", projects: ["Lefase", "LSA Dashboard"], description: "20+ queries/mutations, real-time subscriptions via WebSocket" },
    ],
  },
  {
    title: "Backend",
    color: "#68a063",
    skills: [
      { name: "Node.js", icon: "N", color: "#68a063", projects: ["Mouthful Foods", "Palettes", "Lefase", "AllNetworks", "LSA Dashboard", "Smart Class SA"], description: "Runtime for all backend services — Express, AdonisJS, GraphQL Yoga" },
      { name: "Express.js", icon: "Ex", color: "#ffffff", projects: ["Palettes", "LSA Dashboard", "Smart Class SA"], description: "Escrow payments API, live scoring API, AI tutoring platform" },
      { name: "Laravel", icon: "L", color: "#ff2d20", projects: ["Mouthful Foods"], description: "Payments API — Sanctum auth, Paystack webhooks, split payouts" },
      { name: "AdonisJS", icon: "A", color: "#5a45ff", projects: ["Mouthful Foods"], description: "Wallet & earnings service with split payment logic" },
      { name: "GraphQL Yoga", icon: "Y", color: "#e535ab", projects: ["Lefase", "LSA Dashboard"], description: "Schema-first API with subscriptions and query depth limiting" },
      { name: "Prisma", icon: "P", color: "#2d3748", projects: ["Lefase", "LSA Dashboard"], description: "ORM for PostgreSQL — migrations, relations, type-safe queries" },
      { name: "Formidable.js", icon: "F", color: "#4fc08d", projects: ["AllNetworks"], description: "Node.js framework for the fibre/LTE coverage aggregator API" },
    ],
  },
  {
    title: "Frontend & Mobile",
    color: "#61dafb",
    skills: [
      { name: "React Native", icon: "RN", color: "#61dafb", projects: ["Mouthful Foods", "Palettes"], description: "Cross-platform mobile apps with payment checkout flows" },
      { name: "React", icon: "Re", color: "#61dafb", projects: ["Lefase"], description: "Connected existing frontend to GraphQL API, auth flows, real-time" },
      { name: "Vue.js", icon: "V", color: "#4fc08d", projects: ["AllNetworks"], description: "Frontend for the fibre/LTE coverage checker application" },
      { name: "Next.js", icon: "N", color: "#ffffff", projects: [], description: "This portfolio site — App Router, TailwindCSS, static generation" },
    ],
  },
  {
    title: "Databases",
    color: "#336791",
    skills: [
      { name: "PostgreSQL", icon: "PG", color: "#336791", projects: ["Lefase", "LSA Dashboard"], description: "Primary DB — users, videos, matches, subscriptions, live streams" },
      { name: "MySQL", icon: "My", color: "#4479a1", projects: ["Mouthful Foods"], description: "Payments API database — transactions, vendors, payouts" },
      { name: "MongoDB", icon: "M", color: "#47a248", projects: ["Palettes", "Smart Class SA"], description: "Document store with Atlas Vector Search for RAG retrieval" },
      { name: "Redis", icon: "R", color: "#dc382d", projects: ["Lefase", "LSA Dashboard"], description: "Caching, pub/sub for real-time events, rate limiting per IP" },
      { name: "PGVector", icon: "PV", color: "#336791", projects: ["LSA Dashboard"], description: "Vector embeddings for semantic search over league rules and rosters" },
      { name: "Firebase", icon: "FB", color: "#ffca28", projects: ["Mouthful Foods"], description: "Cloud Functions, order syncing, push notifications" },
    ],
  },
  {
    title: "AI/ML",
    color: "#10b981",
    skills: [
      { name: "RAG Pipelines", icon: "RAG", color: "#10b981", projects: ["LSA Dashboard", "Smart Class SA"], description: "Retrieval-Augmented Generation — PDF ingestion, chunking, embedding, metadata-filtered retrieval for grounded answers" },
      { name: "OpenAI API", icon: "AI", color: "#74aa9c", projects: ["LSA Dashboard", "Smart Class SA"], description: "GPT integration for AI tutoring, event validation, and natural language queries over live match data" },
      { name: "Vector Search", icon: "VS", color: "#8b5cf6", projects: ["LSA Dashboard", "Smart Class SA"], description: "PGVector & MongoDB Atlas Vector Search for semantic retrieval over documents, rules, and curriculum content" },
      { name: "Hybrid Search", icon: "HS", color: "#6366f1", projects: ["Smart Class SA"], description: "BM25 + vector similarity fused with Reciprocal Rank Fusion — handles both semantic and exact-match queries" },
      { name: "Prompt Engineering", icon: "PE", color: "#f59e0b", projects: ["LSA Dashboard", "Smart Class SA"], description: "Strict context-grounded prompts eliminating hallucination — 'answer only from context' pattern" },
      { name: "Token Budgeting", icon: "TB", color: "#ef4444", projects: ["Smart Class SA"], description: "Per-tenant token limits to prevent cost overruns, rejecting over-budget requests before LLM call" },
    ],
  },
  {
    title: "DevOps & Infra",
    color: "#2496ed",
    skills: [
      { name: "AWS EC2", icon: "AWS", color: "#ff9900", projects: ["Mouthful Foods", "Palettes"], description: "Production deployment — Nginx, PHP-FPM/Node, SSL, monitoring — 99.9% uptime" },
      { name: "Docker", icon: "DK", color: "#2496ed", projects: ["Lefase", "LSA Dashboard"], description: "Docker Compose — PostgreSQL + Redis + API containerized stack" },
      { name: "Nginx", icon: "N", color: "#009639", projects: ["Mouthful Foods", "Palettes"], description: "Reverse proxy, SSL termination, static file serving" },
      { name: "PM2", icon: "PM", color: "#2b037a", projects: ["Lefase", "LSA Dashboard"], description: "Cluster mode for production scaling across CPU cores" },
      { name: "GitHub Actions", icon: "CI", color: "#2088ff", projects: ["AllNetworks"], description: "Automated testing and deployment pipeline" },
    ],
  },
  {
    title: "Payments",
    color: "#00c3f7",
    skills: [
      { name: "Paystack", icon: "PS", color: "#00c3f7", projects: ["Mouthful Foods", "Palettes"], description: "Payment links, webhooks, tokenized charges, escrow, split payouts" },
      { name: "Stripe", icon: "S", color: "#635bff", projects: ["Mouthful Foods"], description: "Native SDK integration in React Native checkout" },
      { name: "Webhooks", icon: "WH", color: "#ff6b6b", projects: ["Mouthful Foods", "Palettes", "Lefase"], description: "Event-driven payment/order state management" },
      { name: "Escrow", icon: "ES", color: "#4fc08d", projects: ["Palettes"], description: "Hold funds until service completion, then release to professional" },
    ],
  },
];

export default function SkillsTab() {
  const [selectedSkill, setSelectedSkill] = useState<SkillNode | null>(null);

  return (
    <div className="flex flex-col h-full">
      {/* Top: Constellation grid */}
      <div className="flex-1 overflow-y-auto p-10 min-h-0">
        <div className="max-w-5xl">
          <div className="flex items-center gap-2 text-[13px] text-[#6a6a6a] mb-6 font-mono">
            <span>boitumelo-kotane</span>
            <span className="text-[#4a4a6a]">/</span>
            <span className="text-[#858585]">skills.json</span>
          </div>

          <h1 className="text-[2rem] font-bold text-[#d4d4d4] font-sans mb-2">
            Tech Stack
          </h1>
          <p className="text-[14px] text-[#858585] font-mono mb-8">
            Click any skill to see details in the terminal below ↓
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {skillCategories.map((cat) => (
              <div key={cat.title} className="bg-[#0d0d1a]/60 border border-[#2a2a4a] rounded-lg p-5">
                <h3 className="text-[13px] font-sans font-semibold uppercase tracking-wider mb-4" style={{ color: cat.color }}>
                  {cat.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <button
                      key={skill.name}
                      onClick={() => setSelectedSkill(skill)}
                      className={`flex items-center gap-2 px-3 py-2 rounded-md border transition-all cursor-pointer ${
                        selectedSkill?.name === skill.name
                          ? "bg-[#007acc]/20 border-[#007acc] scale-105"
                          : "bg-[#2a2a4a]/50 border-[#3a3a5a] hover:border-[#5a5a7a] hover:bg-[#2a2a4a]"
                      }`}
                    >
                      <span className="text-[12px] font-bold" style={{ color: skill.color }}>
                        {skill.icon}
                      </span>
                      <span className="text-[12px] text-[#d4d4d4] font-mono">
                        {skill.name}
                      </span>
                      {skill.projects.length > 0 && (
                        <span className="text-[10px] text-[#6a6a6a]">
                          ({skill.projects.length})
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom: Terminal panel (PowerShell style) */}
      <div className="h-56 shrink-0 border-t border-[#2a2a4a] bg-[#0d0d1a] flex flex-col">
        {/* Terminal tabs bar */}
        <div className="h-8 flex items-center px-4 bg-[#1a1a2e] border-b border-[#2a2a4a] gap-4">
          <span className="text-[12px] text-[#858585] uppercase tracking-wider">Problems</span>
          <span className="text-[12px] text-[#858585] uppercase tracking-wider">Output</span>
          <span className="text-[12px] text-[#858585] uppercase tracking-wider">Debug Console</span>
          <span className="text-[12px] text-[#d4d4d4] uppercase tracking-wider border-b-2 border-b-[#007acc] pb-1">Terminal</span>
        </div>

        {/* Terminal type indicator */}
        <div className="flex items-center px-4 py-1 bg-[#0d0d1a] border-b border-[#2a2a4a]">
          <span className="text-[11px] text-[#858585] font-mono">powershell</span>
          <span className="text-[11px] text-[#4a4a6a] mx-2">|</span>
          <span className="text-[11px] text-[#4a4a6a] font-mono">boitumelo-kotane-portfolio</span>
        </div>

        {/* Terminal content */}
        <div className="flex-1 overflow-y-auto px-4 py-3 font-mono text-[13px] leading-relaxed">
          {selectedSkill ? (
            <>
              <p className="text-[#6a6a6a]">
                <span className="text-[#569cd6]">PS C:\Users\Boitumelo\portfolio&gt;</span>{" "}
                <span className="text-[#d4d4d4]">Get-Skill -Name</span>{" "}
                <span className="text-[#ce9178]">&quot;{selectedSkill.name}&quot;</span>
              </p>
              <p className="text-[#d4d4d4] mt-2">{selectedSkill.description}</p>

              {selectedSkill.projects.length > 0 && (
                <>
                  <p className="text-[#6a9955] mt-3">
                    # Projects using {selectedSkill.name}:
                  </p>
                  {selectedSkill.projects.map((proj) => (
                    <p key={proj} className="text-[#4ec9b0] pl-2">  → {proj}</p>
                  ))}
                </>
              )}

              <p className="text-[#6a6a6a] mt-3">
                <span className="text-[#569cd6]">PS C:\Users\Boitumelo\portfolio&gt;</span>{" "}
                <span className="animate-pulse text-[#d4d4d4]">▊</span>
              </p>
            </>
          ) : (
            <>
              <p className="text-[#6a6a6a]">
                <span className="text-[#569cd6]">PS C:\Users\Boitumelo\portfolio&gt;</span>{" "}
                <span className="text-[#d4d4d4]">Get-Skill -List</span>
              </p>
              <p className="text-[#6a9955] mt-2"># Click a skill from the grid above to inspect it</p>
              <p className="text-[#6a9955]"># Shows description + projects where it was used</p>
              <p className="text-[#6a6a6a] mt-3">
                <span className="text-[#569cd6]">PS C:\Users\Boitumelo\portfolio&gt;</span>{" "}
                <span className="animate-pulse text-[#d4d4d4]">▊</span>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

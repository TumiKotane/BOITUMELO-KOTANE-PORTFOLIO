"use client";

import { useState } from "react";
import { BsStars, BsSend } from "react-icons/bs";
import { VscClose, VscEdit, VscThumbsup, VscThumbsdown, VscCopy } from "react-icons/vsc";

interface CopilotPanelProps {
  onClose: () => void;
}

const responses: Record<string, { title: string; content: string }> = {
  about: {
    title: "About Boitumelo",
    content: `Boitumelo Kotane is a Software Engineer at Edhost Pty Ltd, based in Gauteng, South Africa. She specializes in backend API development, payment integrations, and full-stack applications.

Her focus areas:
→ Payment systems (Paystack, Stripe, escrow)
→ API design (REST, GraphQL, WebSocket)
→ Multi-service architecture
→ Cloud infrastructure (AWS, Docker)

She previously mentored 20+ students at ALX through software engineering fundamentals.`,
  },
  projects: {
    title: "Boitumelo's Projects",
    content: `4 key projects:

[1] Mouthful Foods — Payment infrastructure for multi-vendor food delivery. Laravel + AdonisJS + React Native + Paystack/Stripe.

[2] Palettes — Beauty marketplace with escrow payments and per-km pricing. Express + Node.js + Paystack.

[3] Lefase — Video streaming backend. GraphQL + PostgreSQL + Redis + Docker + WebSocket subscriptions.

[4] AllNetworks — Fibre/LTE coverage aggregator API. TypeScript + Formidable.js + Jest + GitHub Actions CI/CD.`,
  },
  skills: {
    title: "Tech Stack",
    content: `Core strengths:

Backend: Node.js, TypeScript, Laravel, AdonisJS, Express, GraphQL Yoga, Prisma
Frontend: React, React Native, Vue.js, Next.js
Databases: PostgreSQL, MySQL, MongoDB, Redis, Firebase
Payments: Paystack, Stripe, escrow systems, webhooks, split payouts
DevOps: AWS EC2, Docker, Nginx, PM2, GitHub Actions
Testing: Jest, Supertest, Zod validation

Specialization: Payment systems & API integration`,
  },
  experience: {
    title: "Work Experience",
    content: `> Software Engineer @ Edhost Pty Ltd
Aug 2023 - Present
Building backend APIs and full-stack apps. Key projects: Lefase (video streaming) and AllNetworks (coverage aggregator).

> Student Technical Mentor @ ALX
May 2023 - March 2024
Mentored 20+ students through software engineering fundamentals.

> ALX (Holberton School) — Software Engineering Certificate (2022-2023)
> Regenesys — Data Science Introduction (2024)`,
  },
  contact: {
    title: "Get in Touch",
    content: `Email: bkotane@icloud.com
Phone: +27 81 528 0418
GitHub: github.com/TumiKotane
LinkedIn: linkedin.com/in/boitumelo-kotane

Based in Gauteng, South Africa.
Response time: Usually within 24 hours.`,
  },
};

const quickFilters = [
  { id: "about", label: "Tell me about Boitumelo?" },
  { id: "projects", label: "What projects has she built?" },
  { id: "experience", label: "Tell me about her work experience" },
  { id: "skills", label: "What's her tech stack?" },
  { id: "contact", label: "How can I reach her?" },
];

export default function CopilotPanel({ onClose }: CopilotPanelProps) {
  const [activeResponse, setActiveResponse] = useState<string>("about");
  const [input, setInput] = useState("");

  const currentResponse = responses[activeResponse] || responses.about;

  const handleSubmit = () => {
    if (!input.trim()) return;
    const lower = input.toLowerCase();
    if (lower.includes("project")) setActiveResponse("projects");
    else if (lower.includes("skill") || lower.includes("tech") || lower.includes("stack")) setActiveResponse("skills");
    else if (lower.includes("experience") || lower.includes("work")) setActiveResponse("experience");
    else if (lower.includes("contact") || lower.includes("email") || lower.includes("reach")) setActiveResponse("contact");
    else setActiveResponse("about");
    setInput("");
  };

  return (
    <div className="w-80 bg-[#1a1a2e] border-l border-[#2a2a4a] flex flex-col shrink-0 overflow-hidden">
      {/* Panel header */}
      <div className="h-9 flex items-center justify-between px-3 border-b border-[#2a2a4a] shrink-0">
        <div className="flex items-center gap-2">
          <BsStars className="w-3.5 h-3.5 text-accent" />
          <span className="text-[12px] text-text-primary font-medium">Boitumelo&apos;s AI Assistant</span>
        </div>
        <div className="flex items-center gap-1">
          <button className="w-6 h-6 flex items-center justify-center text-text-secondary hover:text-text-primary hover:bg-white/10 rounded transition-colors">
            <VscEdit className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={onClose}
            className="w-6 h-6 flex items-center justify-center text-text-secondary hover:text-text-primary hover:bg-white/10 rounded transition-colors"
            aria-label="Close panel"
          >
            <VscClose className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Workspace badge */}
      <div className="px-3 py-2 border-b border-[#2a2a4a]">
        <span className="inline-flex items-center gap-1.5 px-2 py-1 bg-accent/10 border border-accent/30 rounded text-[11px] text-accent">
          WORKSPACE
          <span className="text-text-primary">✦ portfolio-boitumelo-kotane</span>
        </span>
      </div>

      {/* Response content */}
      <div className="flex-1 overflow-y-auto px-3 py-3">
        {/* Bot message */}
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-2">
            <BsStars className="w-3.5 h-3.5 text-accent shrink-0" />
            <span className="text-[11px] text-text-muted">{currentResponse.title}</span>
          </div>
          <p className="text-[12px] text-text-secondary leading-relaxed whitespace-pre-wrap font-mono">
            {currentResponse.content}
          </p>

          {/* Reaction buttons */}
          <div className="flex items-center gap-2 mt-3">
            <button className="text-text-muted hover:text-text-secondary transition-colors">
              <VscThumbsup className="w-3.5 h-3.5" />
            </button>
            <button className="text-text-muted hover:text-text-secondary transition-colors">
              <VscThumbsdown className="w-3.5 h-3.5" />
            </button>
            <button className="text-text-muted hover:text-text-secondary transition-colors">
              <VscCopy className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Quick filter buttons */}
        <div className="space-y-1.5 mt-4">
          {quickFilters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveResponse(filter.id)}
              className={`w-full text-left px-3 py-2 text-[11px] font-mono rounded-md border transition-colors ${
                activeResponse === filter.id
                  ? "bg-accent/10 border-accent/30 text-accent"
                  : "bg-[#2a2a4a]/30 border-[#2a2a4a] text-text-secondary hover:bg-[#2a2a4a] hover:text-text-primary"
              }`}
            >
              ✦ {filter.label}
            </button>
          ))}
        </div>
      </div>

      {/* Input area */}
      <div className="p-3 border-t border-[#2a2a4a]">
        <div className="flex items-center gap-2 bg-[#2a2a4a] rounded-lg px-3 py-2.5">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            placeholder="Ask about projects, skills..."
            className="flex-1 bg-transparent text-[12px] text-text-primary placeholder:text-text-muted outline-none font-mono"
          />
          <button
            onClick={handleSubmit}
            className="w-8 h-8 bg-pink-500 hover:bg-pink-400 text-white rounded-md flex items-center justify-center transition-colors shrink-0"
          >
            <BsSend className="w-4 h-4" />
          </button>
        </div>
        <p className="text-[9px] text-text-muted mt-2 text-center">
          AI can make mistakes · Contact Boitumelo directly for important info
        </p>
      </div>
    </div>
  );
}

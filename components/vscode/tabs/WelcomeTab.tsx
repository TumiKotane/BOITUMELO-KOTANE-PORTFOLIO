"use client";

import { useTextCycler } from "@/hooks/useTextCycler";

const titles = [
  "Software Engineer",
  "Full-Stack Developer",
  "Backend & API Specialist",
];

const techBadges = [
  { name: "TypeScript", color: "bg-[#3178c6]" },
  { name: "Node.js", color: "bg-[#68a063]" },
  { name: "React Native", color: "bg-[#61dafb] text-black" },
  { name: "Laravel", color: "bg-[#ff2d20]" },
  { name: "GraphQL", color: "bg-[#e535ab]" },
  { name: "Paystack", color: "bg-[#00c3f7]" },
];

export default function WelcomeTab() {
  const currentTitle = useTextCycler(titles, 3000);

  return (
    <div className="p-10 overflow-y-auto h-full">
      <div className="max-w-4xl">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-[13px] text-[#6a6a6a] mb-8 font-mono">
          <span>boitumelo-kotane</span>
          <span className="text-[#4a4a6a]">/</span>
          <span className="text-[#858585]">README.md</span>
        </div>

        {/* Name */}
        <h1 className="text-[3.5rem] font-bold text-[#d4d4d4] font-sans leading-tight mb-4">
          Boitumelo Kotane
        </h1>

        {/* Title with location */}
        <p className="text-[1.2rem] text-[#858585] font-mono mb-8">
          {currentTitle} @ Edhost · South Africa
        </p>

        {/* Tech badges */}
        <div className="flex flex-wrap gap-3 mb-12">
          {techBadges.map((badge) => (
            <span
              key={badge.name}
              className={`${badge.color} px-4 py-1.5 rounded-md text-[13px] font-medium text-white`}
            >
              {badge.name}
            </span>
          ))}
        </div>

        {/* About section */}
        <div className="mb-10">
          <h2 className="text-[1.5rem] font-bold text-[#d4d4d4] font-sans mb-5 flex items-center gap-3">
            About
          </h2>
          <p className="text-[15px] text-[#a0a0a0] leading-relaxed font-mono max-w-3xl">
            Hi, Boitumelo on this side! I am a Software Engineer at Edhost and
            I am passionate about building scalable web and mobile applications.
            Clean code and solving real-world problems is what drives me every day.
            I believe in continuous learning and sharing knowledge with others.
          </p>
        </div>

        {/* Highlights */}
        <div className="space-y-3 mb-12 text-[15px] font-mono">
          <p className="flex items-center gap-3 text-[#a0a0a0]">
            <span className="text-[#007acc] text-lg">&gt;</span>
            Building <span className="font-semibold text-[#d4d4d4]">scalable applications</span> at Edhost
          </p>
          <p className="flex items-center gap-3 text-[#a0a0a0]">
            <span className="text-green-400 text-lg">&gt;</span>
            React, React Native, Node.js, Cloud Infrastructure
          </p>
          <p className="flex items-center gap-3 text-[#a0a0a0]">
            <span className="text-yellow-400 text-lg">&gt;</span>
            Mentored <span className="font-semibold text-[#d4d4d4]">20+ students</span> at ALX
          </p>
          <p className="flex items-center gap-3 text-[#a0a0a0]">
            <span className="text-purple-400 text-lg">&gt;</span>
            Always learning, always shipping
          </p>
        </div>

        {/* Stack section */}
        <h2 className="text-[1.5rem] font-bold text-[#d4d4d4] font-sans mb-5">
          Stack
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 text-[14px] font-mono">
          {[
            { cat: "Languages", items: "JavaScript, TypeScript, Python, PHP, SQL, GraphQL" },
            { cat: "Frontend", items: "React, React Native, Vue.js, Next.js" },
            { cat: "Backend", items: "Node.js, Express, Laravel, AdonisJS, GraphQL Yoga" },
            { cat: "Databases", items: "PostgreSQL, MySQL, MongoDB, Redis, Firebase" },
            { cat: "DevOps", items: "AWS EC2, Docker, Nginx, PM2, GitHub Actions" },
            { cat: "Payments", items: "Paystack, Stripe, Escrow, Webhooks" },
          ].map((group) => (
            <div key={group.cat} className="bg-[#0d0d1a]/60 border border-[#2a2a4a] rounded-lg p-4">
              <p className="text-[#007acc] text-[12px] uppercase tracking-wider mb-2 font-semibold">{group.cat}</p>
              <p className="text-[#a0a0a0] text-[13px] leading-relaxed">{group.items}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

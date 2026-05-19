"use client";

import { VscDesktopDownload } from "react-icons/vsc";

export default function ResumeTab() {
  return (
    <div className="p-10 overflow-y-auto h-full">
      <div className="max-w-4xl">
        {/* Breadcrumb + Download */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2 text-[13px] text-[#6a6a6a] font-mono">
            <span>boitumelo-kotane</span>
            <span className="text-[#4a4a6a]">/</span>
            <span className="text-[#858585]">README.md</span>
          </div>
          <a
            href="/images/projects/Boitumelo_Kotane_Resume.pdf"
            download
            className="flex items-center gap-2 px-4 py-2 bg-[#007acc] hover:bg-[#1a8fd1] text-white text-[13px] font-medium rounded-md transition-colors"
          >
            <VscDesktopDownload className="w-4 h-4" />
            Download Resume (PDF)
          </a>
        </div>

        {/* Resume content rendered as markdown */}
        <div className="prose prose-invert max-w-none">
          {/* Header */}
          <h1 className="text-[2.5rem] font-bold text-[#d4d4d4] font-sans mb-1">
            BOITUMELO KOTANE
          </h1>
          <p className="text-[1.1rem] text-[#007acc] font-semibold font-sans mb-4">
            Software Engineer
          </p>
          <p className="text-[14px] text-[#a0a0a0] font-mono mb-2">
            Gauteng, South Africa | +27 81 528 0418 | bkotane@icloud.com
          </p>
          <p className="text-[14px] text-[#a0a0a0] font-mono mb-8">
            GitHub: <a href="https://github.com/TumiKotane" target="_blank" rel="noopener noreferrer" className="text-[#007acc] hover:underline">github.com/TumiKotane</a> | LinkedIn: <a href="https://linkedin.com/in/boitumelo-kotane" target="_blank" rel="noopener noreferrer" className="text-[#007acc] hover:underline">linkedin.com/in/boitumelo-kotane</a>
          </p>

          <hr className="border-[#2a2a4a] mb-8" />

          {/* Professional Summary */}
          <h2 className="text-[1.3rem] font-bold text-[#d4d4d4] font-sans mb-4">
            PROFESSIONAL SUMMARY
          </h2>
          <p className="text-[14px] text-[#a0a0a0] font-mono leading-relaxed mb-8">
            Results-driven Software Engineer with 1+ year of hands-on experience in full-stack mobile and web development, with a preference for backend and API work. Proven track record of building and deploying production-ready applications using React, React Native, Node.js, Vue.js, and AWS. Skilled in integrating third-party APIs, implementing payment systems, and delivering scalable solutions in agile environments. Strong problem-solving abilities with experience in technical mentorship, client consultations, and cross-functional team collaboration.
          </p>

          <hr className="border-[#2a2a4a] mb-8" />

          {/* Technical Skills */}
          <h2 className="text-[1.3rem] font-bold text-[#d4d4d4] font-sans mb-4">
            TECHNICAL SKILLS
          </h2>
          <div className="space-y-3 mb-8 text-[14px] font-mono">
            <SkillLine label="Programming Languages" value="JavaScript (ES6+), TypeScript, Python, C, PHP, SQL" />
            <SkillLine label="Frontend Development" value="React, React Native, Vue.js, HTML5, CSS3, Cross-platform Mobile Apps" />
            <SkillLine label="Backend Development" value="Node.js, RESTful APIs, Formidable.js, Strapi CMS, Express.js, Laravel, AdonisJS, GraphQL Yoga" />
            <SkillLine label="Databases" value="MySQL, PostgreSQL, MongoDB, Redis, Firebase" />
            <SkillLine label="Cloud & DevOps" value="AWS (EC2, S3), Docker, CI/CD Pipelines, Git/GitHub, Linux/Shell Scripting" />
            <SkillLine label="Payment & API Integration" value="Paystack, Stripe, Escrow, Webhooks, GraphQL" />
            <SkillLine label="Tools & Platforms" value="VS Code, Postman, Figma, Nginx, PM2, Docker Compose" />
          </div>

          <hr className="border-[#2a2a4a] mb-8" />

          {/* Experience */}
          <h2 className="text-[1.3rem] font-bold text-[#d4d4d4] font-sans mb-6">
            PROFESSIONAL EXPERIENCE
          </h2>

          {/* Edhost */}
          <div className="mb-8">
            <h3 className="text-[1.1rem] font-bold text-[#d4d4d4] font-sans">Software Engineer</h3>
            <p className="text-[14px] text-[#858585] font-mono mb-3">Edhost, Midrand, Gauteng — August 2023 - Present</p>
            <ul className="space-y-2 text-[14px] text-[#a0a0a0] font-mono">
              <li className="flex gap-2"><span className="text-[#007acc] shrink-0">●</span> Developed cross-platform mobile applications (Mouthful Foods, Palettes, Interstate Bus Lines) using React Native with Paystack payment integration</li>
              <li className="flex gap-2"><span className="text-[#007acc] shrink-0">●</span> Built responsive admin and vendor management dashboards using React</li>
              <li className="flex gap-2"><span className="text-[#007acc] shrink-0">●</span> Contributed to AllNetworks web application — Formidable.js backend, Vue.js frontend, Strapi CMS</li>
              <li className="flex gap-2"><span className="text-[#007acc] shrink-0">●</span> Built Lefase video streaming backend — GraphQL, PostgreSQL, Redis, Docker, WebSocket</li>
              <li className="flex gap-2"><span className="text-[#007acc] shrink-0">●</span> Managed AWS cloud infrastructure (EC2, S3) ensuring 99.9% uptime</li>
              <li className="flex gap-2"><span className="text-[#007acc] shrink-0">●</span> Integrated RESTful APIs, payment gateways, and third-party services</li>
              <li className="flex gap-2"><span className="text-[#007acc] shrink-0">●</span> Collaborated in agile sprints, daily stand-ups, code reviews, and retrospectives</li>
            </ul>
          </div>

          {/* ALX */}
          <div className="mb-8">
            <h3 className="text-[1.1rem] font-bold text-[#d4d4d4] font-sans">Student Technical Mentor</h3>
            <p className="text-[14px] text-[#858585] font-mono mb-3">ALX (Holberton School) — May 2023 - March 2024</p>
            <ul className="space-y-2 text-[14px] text-[#a0a0a0] font-mono">
              <li className="flex gap-2"><span className="text-[#007acc] shrink-0">●</span> Mentored 20+ students in software engineering fundamentals, data structures, and algorithms</li>
              <li className="flex gap-2"><span className="text-[#007acc] shrink-0">●</span> Conducted code reviews and debugging sessions, teaching best practices</li>
              <li className="flex gap-2"><span className="text-[#007acc] shrink-0">●</span> Facilitated collaborative learning through hands-on coding and pair programming</li>
            </ul>
          </div>

          <hr className="border-[#2a2a4a] mb-8" />

          {/* Education */}
          <h2 className="text-[1.3rem] font-bold text-[#d4d4d4] font-sans mb-6">
            EDUCATION
          </h2>
          <div className="space-y-4 mb-8 text-[14px] font-mono">
            <div>
              <p className="text-[#d4d4d4] font-semibold">Software Engineering Certificate</p>
              <p className="text-[#858585]">ALX (Holberton School) — January 2023 - June 2024</p>
            </div>
            <div>
              <p className="text-[#d4d4d4] font-semibold">Data Science Introduction Certificate</p>
              <p className="text-[#858585]">Regenesys Business Institute — January 2021 - June 2021</p>
            </div>
            <div>
              <p className="text-[#d4d4d4] font-semibold">Matric (Grade 12)</p>
              <p className="text-[#858585]">Leondale High School — 2016</p>
            </div>
          </div>

          <hr className="border-[#2a2a4a] mb-8" />

          {/* Footer */}
          <p className="text-[14px] text-[#007acc] font-mono italic">
            Available for immediate start | Open to remote, hybrid, or on-site opportunities
          </p>
        </div>
      </div>
    </div>
  );
}

function SkillLine({ label, value }: { label: string; value: string }) {
  return (
    <p className="text-[#a0a0a0]">
      <span className="text-[#d4d4d4] font-semibold">{label}:</span> {value}
    </p>
  );
}
